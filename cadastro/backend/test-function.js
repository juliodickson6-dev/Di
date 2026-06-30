#!/usr/bin/env node

/**
 * Script de Teste da API de Cadastro
 * Testa o envio de cadastro e validação de email
 */

const http = require('http');

const API_URL = 'http://localhost:3000/api/cadastro/criar';

// Dados de teste
const dadosTeste = {
    nomeCompleto: 'João Silva Teste',
    nomePai: 'José Silva',
    nomeMae: 'Maria Silva',
    dataNascimento: '1990-05-15',
    sexo: 'M',
    estadoCivil: 'Solteiro',
    nacionalidade: 'Angolano',
    naturalidade: 'Luanda',
    formacao: 'Ensino Superior',
    profissao: 'Engenheiro',
    documentos: [],
    numeroIdentificacao: '987654321' + Date.now().toString().slice(-3),
    validadeAte: '2030-12-31',
    ruaAvenida: 'Avenida Primeiro de Maio',
    quarteirao: '123',
    bairro: 'Maculusso',
    celular: '+244923456789',
    email: 'teste.voluntario@example.com',
    localServico: 'Luanda',
    grauParentesco: 'Próprio',
    motivacao: 'Ajudar a comunidade',
    aceiteDeclaracao: true
};

console.log('🧪 TESTE DE FUNCIONALIDADE DO CADASTRO');
console.log('=====================================\n');

console.log('📋 Dados de Teste:');
console.log(JSON.stringify(dadosTeste, null, 2));
console.log('\n⏳ Enviando cadastro...\n');

const opcoes = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/cadastro/criar',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(JSON.stringify(dadosTeste))
    }
};

const req = http.request(opcoes, (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        console.log('📊 RESPOSTA DO SERVIDOR');
        console.log('=======================');
        console.log(`Status: ${res.statusCode}`);
        console.log(`Headers: ${JSON.stringify(res.headers, null, 2)}\n`);
        
        try {
            const resultado = JSON.parse(data);
            console.log('Resposta JSON:');
            console.log(JSON.stringify(resultado, null, 2));
            
            if (res.statusCode === 201 && resultado.success) {
                console.log('\n✅ CADASTRO ENVIADO COM SUCESSO!');
                console.log('\n📧 Próximas etapas:');
                console.log('1. Verifique seu email (juliodickson6@gmail.com) em 30 segundos');
                console.log('2. Procure por emails com o assunto "Novo Cadastro Recebido"');
                console.log('3. Verifique a pasta de SPAM se não encontrar na caixa de entrada');
                console.log('\n📝 Backup JSON foi salvo em ./data-backup/');
                process.exit(0);
            } else {
                console.log('\n❌ ERRO AO ENVIAR CADASTRO');
                process.exit(1);
            }
        } catch (e) {
            console.log('Resposta (texto):');
            console.log(data);
            console.log('\n❌ ERRO AO PROCESSAR RESPOSTA');
            process.exit(1);
        }
    });
});

req.on('error', (e) => {
    console.error(`\n❌ ERRO NA REQUISIÇÃO:`);
    console.error(`Mensagem: ${e.message}`);
    console.error(`\n⚠️  Verifique se:
1. O servidor está rodando em http://localhost:3000
2. Você executou: npm start
3. O arquivo .env está configurado corretamente`);
    process.exit(1);
});

// Enviar dados
req.write(JSON.stringify(dadosTeste));
req.end();

console.log('Aguardando resposta do servidor...\n');
