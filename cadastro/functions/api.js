const fs = require('fs');
const path = require('path');

function getHeaders() {
    return {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS'
    };
}

function normalizeRoute(event) {
    const rawPath = event.path || event.rawPath || '/';
    const withoutFunctionPrefix = rawPath.replace('/.netlify/functions/api', '');
    return withoutFunctionPrefix.startsWith('/api') ? withoutFunctionPrefix : `/api${withoutFunctionPrefix}`;
}

function getDataFilePath() {
    return process.env.CADASTROS_DATA_FILE || '/tmp/ajov_cadastro.json';
}

function ensureStore() {
    const filePath = getDataFilePath();
    const dir = path.dirname(filePath);
    fs.mkdirSync(dir, { recursive: true });

    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, JSON.stringify([], null, 2), 'utf8');
    }

    return filePath;
}

function loadCadastros() {
    const filePath = ensureStore();
    try {
        const raw = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(raw);
    } catch (error) {
        return [];
    }
}

function saveCadastros(cadastros) {
    const filePath = ensureStore();
    fs.writeFileSync(filePath, JSON.stringify(cadastros, null, 2), 'utf8');
}

async function validarCadastro(dados) {
    const erros = [];

    if (!dados.nomeCompleto?.trim()) erros.push('nomeCompleto');
    if (!dados.nomeMae?.trim()) erros.push('nomeMae');
    if (!dados.dataNascimento?.trim()) erros.push('dataNascimento');
    if (!dados.sexo?.trim()) erros.push('sexo');
    if (!dados.estadoCivil?.trim()) erros.push('estadoCivil');
    if (!dados.nacionalidade?.trim()) erros.push('nacionalidade');
    if (!dados.naturalidade?.trim()) erros.push('naturalidade');
    if (!dados.numeroIdentificacao?.trim()) erros.push('numeroIdentificacao');
    if (!dados.celular?.trim()) erros.push('celular');
    if (!dados.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) {
        erros.push('email');
    }
    if (dados.aceiteDeclaracao !== true) erros.push('aceiteDeclaracao');

    return { valido: erros.length === 0, erros };
}

exports.handler = async (event) => {
    try {
        const { httpMethod, body, headers } = event;
        const method = (httpMethod || 'GET').toUpperCase();
        const route = normalizeRoute(event);

        if (method === 'OPTIONS') {
            return {
                statusCode: 200,
                headers: getHeaders(),
                body: JSON.stringify({ ok: true })
            };
        }

        if (route === '/api/health' && method === 'GET') {
            return {
                statusCode: 200,
                headers: getHeaders(),
                body: JSON.stringify({
                    status: 'API funcionando',
                    timestamp: new Date().toISOString()
                })
            };
        }

        if (route === '/api/cadastro/criar' && method === 'POST') {
            let dados = {};
            if (body) {
                try {
                    dados = typeof body === 'string' ? JSON.parse(body) : body;
                } catch (erro) {
                    return {
                        statusCode: 400,
                        headers: getHeaders(),
                        body: JSON.stringify({ sucesso: false, mensagem: 'Body inválido' })
                    };
                }
            }

            const validacao = await validarCadastro(dados);
            if (!validacao.valido) {
                return {
                    statusCode: 400,
                    headers: getHeaders(),
                    body: JSON.stringify({
                        sucesso: false,
                        mensagem: 'Validação falhou',
                        camposErro: validacao.erros
                    })
                };
            }

            const cadastros = loadCadastros();
            const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
            const registro = {
                id,
                ...dados,
                ipOrigem: headers?.['x-forwarded-for'] || headers?.['client-ip'] || 'unknown',
                userAgent: headers?.['user-agent'] || 'unknown',
                dataCriacao: new Date().toISOString()
            };

            cadastros.push(registro);
            saveCadastros(cadastros);

            return {
                statusCode: 201,
                headers: getHeaders(),
                body: JSON.stringify({
                    sucesso: true,
                    mensagem: 'Cadastro criado com sucesso',
                    id
                })
            };
        }

        return {
            statusCode: 404,
            headers: getHeaders(),
            body: JSON.stringify({ erro: 'Endpoint não encontrado', route })
        };
    } catch (erro) {
        return {
            statusCode: 500,
            headers: getHeaders(),
            body: JSON.stringify({
                sucesso: false,
                mensagem: 'Erro interno do servidor',
                erro: erro.message
            })
        };
    }
};
