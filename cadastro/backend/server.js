require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const cadastroRoutes = require('./routes/cadastro');
const { initializeDatabase } = require('./database/connection');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: false // Desabilitar credentials com * para evitar conflitos
}));

app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// Criar diretórios necessários
const uploadDir = process.env.UPLOADS_DIR || './uploads';
const backupDir = process.env.DATA_BACKUP_DIR || './data-backup';

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
}

// Rotas
app.use('/api/cadastro', cadastroRoutes);

// Rota de health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'API funcionando', timestamp: new Date() });
});

// Rota raiz
app.get('/', (req, res) => {
    res.json({ 
        message: 'Backend AJOV - Ficha de Cadastro',
        version: '1.0.0',
        endpoints: {
            health: '/api/health',
            criar_cadastro: 'POST /api/cadastro/criar',
            listar_cadastros: 'GET /api/cadastro/listar',
            obter_cadastro: 'GET /api/cadastro/:id',
            atualizar_cadastro: 'PUT /api/cadastro/:id',
            deletar_cadastro: 'DELETE /api/cadastro/:id'
        }
    });
});

// Tratamento de erros 404
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Rota não encontrada',
        path: req.path,
        method: req.method
    });
});

// Tratamento de erros global
app.use((err, req, res, next) => {
    console.error('Erro:', err);
    res.status(err.status || 500).json({
        error: err.message || 'Erro interno do servidor',
        status: err.status || 500
    });
});

// Iniciar servidor
async function startServer() {
    try {
        console.log('\n' + '='.repeat(60));
        console.log('🚀 INICIANDO SERVIDOR CADASTRO AJOV');
        console.log('='.repeat(60));
        console.log('📅 Data/Hora:', new Date().toLocaleString('pt-BR'));
        console.log('🔧 Ambiente:', process.env.NODE_ENV || 'development');
        console.log('📌 Porta:', PORT);
        
        // Inicializar banco de dados
        console.log('\n📦 Inicializando banco de dados...');
        await initializeDatabase();
        console.log('✅ Banco de dados inicializado');

        app.listen(PORT, () => {
            console.log('\n✅ SERVIDOR INICIADO COM SUCESSO!');
            console.log('🌐 URL:', `http://localhost:${PORT}`);
            console.log('📁 Uploads:', uploadDir);
            console.log('📁 Backup:', backupDir);
            console.log('\n📌 Endpoints disponíveis:');
            console.log('   POST /api/cadastro/criar       - Criar novo cadastro');
            console.log('   GET  /api/cadastro/listar      - Listar cadastros');
            console.log('   GET  /api/cadastro/:id         - Obter cadastro por ID');
            console.log('   PUT  /api/cadastro/:id         - Atualizar cadastro');
            console.log('   DELETE /api/cadastro/:id       - Deletar cadastro');
            console.log('   GET  /api/health               - Verificar saúde da API');
            console.log('\n💡 Dicas:');
            console.log('   • Abra http://localhost:' + PORT + ' no navegador');
            console.log('   • Veja os logs aqui para debug detalhado');
            console.log('   • Execute "node diagnostic.js" para diagnóstico');
            console.log('='.repeat(60) + '\n');
        });
    } catch (error) {
        console.error('❌ ERRO AO INICIAR SERVIDOR:');
        console.error('   Mensagem:', error.message);
        console.error('   Stack:', error.stack);
        console.log('='.repeat(60) + '\n');
        process.exit(1);
    }
}

startServer();

module.exports = app;
