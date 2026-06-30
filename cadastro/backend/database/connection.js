const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// Caminho do banco de dados
const DB_PATH = path.join(__dirname, '../ajov_cadastro.db');

// Criar/conectar ao banco
const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        console.error('❌ Erro ao conectar ao SQLite:', err.message);
    } else {
        console.log('✅ Conectado ao SQLite em:', DB_PATH);
    }
});

// Habilitar foreign keys
db.run('PRAGMA foreign_keys = ON');

// Inicializar banco de dados com tabelas
async function initializeDatabase() {
    return new Promise((resolve, reject) => {
        const createTableSQL = `
            CREATE TABLE IF NOT EXISTS cadastros (
                id TEXT PRIMARY KEY,
                nome_completo TEXT NOT NULL,
                nome_pai TEXT,
                nome_mae TEXT NOT NULL,
                data_nascimento DATE NOT NULL,
                sexo TEXT NOT NULL,
                estado_civil TEXT NOT NULL,
                nacionalidade TEXT NOT NULL,
                naturalidade TEXT NOT NULL,
                formacao TEXT,
                profissao TEXT,
                documentos TEXT,
                numero_identificacao TEXT NOT NULL UNIQUE,
                validade_ate DATE,
                rua_avenida TEXT,
                quarteirao TEXT,
                bairro TEXT,
                celular TEXT NOT NULL,
                email TEXT,
                local_servico TEXT,
                grau_parentesco TEXT,
                motivacao TEXT,
                aceite_declaracao BOOLEAN NOT NULL DEFAULT 0,
                data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
                data_atualizacao DATETIME DEFAULT CURRENT_TIMESTAMP,
                ip_origem TEXT,
                user_agent TEXT
            );

            CREATE INDEX IF NOT EXISTS idx_numero_identificacao ON cadastros(numero_identificacao);
            CREATE INDEX IF NOT EXISTS idx_celular ON cadastros(celular);
            CREATE INDEX IF NOT EXISTS idx_data_criacao ON cadastros(data_criacao);
            CREATE INDEX IF NOT EXISTS idx_nome ON cadastros(nome_completo);
        `;

        db.exec(createTableSQL, (err) => {
            if (err) {
                console.error('❌ Erro ao criar tabelas:', err.message);
                reject(err);
            } else {
                console.log('✅ Tabelas do banco criadas/verificadas');
                resolve();
            }
        });
    });
}

// Executar query (com async/await)
function query(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function(err) {
            if (err) {
                reject(err);
            } else {
                resolve({ lastID: this.lastID, changes: this.changes });
            }
        });
    });
}

// Executar select (retorna dados)
function all(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
}

// Executar select (retorna uma linha)
function get(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) {
                reject(err);
            } else {
                resolve(row);
            }
        });
    });
}

// Fechar conexão
function close() {
    return new Promise((resolve, reject) => {
        db.close((err) => {
            if (err) {
                reject(err);
            } else {
                console.log('✅ Conexão SQLite fechada');
                resolve();
            }
        });
    });
}

module.exports = {
    db,
    query,
    all,
    get,
    close,
    initializeDatabase,
    DB_PATH
};
