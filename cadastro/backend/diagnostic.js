#!/usr/bin/env node

/**
 * Script de diagnóstico para identificar problemas
 * Use: node diagnostic.js
 */

const fs = require('fs');
const path = require('path');

console.log('\n');
console.log('╔' + '═'.repeat(58) + '╗');
console.log('║' + ' '.repeat(58) + '║');
console.log('║' + '  🔧 DIAGNÓSTICO DO SISTEMA CADASTRO AJOV'.padEnd(59) + '║');
console.log('║' + ' '.repeat(58) + '║');
console.log('╚' + '═'.repeat(58) + '╝');

const checks = [];

// Verificação 1: Node.js
console.log('\n✅ 1. Verificando Node.js...');
console.log('   Version:', process.version);
checks.push(true);

// Verificação 2: Arquivo .env
console.log('\n✅ 2. Verificando arquivo .env...');
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
    console.log('   ✅ Arquivo .env encontrado');
    const envContent = fs.readFileSync(envPath, 'utf-8');
    const lines = envContent.split('\n').filter(l => !l.startsWith('#') && l.trim() !== '');
    console.log('   Linhas configuradas:', lines.length);
    
    // Verificar variáveis importantes
    const hasPort = envContent.includes('PORT=');
    const hasEmail = envContent.includes('EMAIL_USER=');
    const hasPassword = envContent.includes('EMAIL_PASSWORD=');
    
    console.log('   - PORT:', hasPort ? '✅' : '❌');
    console.log('   - EMAIL_USER:', hasEmail ? '✅' : '❌');
    console.log('   - EMAIL_PASSWORD:', hasPassword ? '✅' : '❌');
    
    checks.push(hasPort && hasEmail && hasPassword);
} else {
    console.log('   ❌ Arquivo .env NÃO encontrado!');
    console.log('   Crie um arquivo .env baseado em .env.example');
    checks.push(false);
}

// Verificação 3: Banco de dados
console.log('\n✅ 3. Verificando banco de dados...');
const dbPath = path.join(__dirname, 'ajov_cadastro.db');
if (fs.existsSync(dbPath)) {
    console.log('   ✅ Arquivo ajov_cadastro.db encontrado');
    const stats = fs.statSync(dbPath);
    console.log('   Tamanho:', (stats.size / 1024).toFixed(2), 'KB');
    const createdDate = new Date(stats.birthtime).toLocaleString('pt-BR');
    console.log('   Criado:', createdDate);
    checks.push(true);
} else {
    console.log('   ℹ️ Banco ainda não existe (será criado na primeira execução)');
    checks.push(true); // Não é erro fatal
}

// Verificação 4: Diretórios necessários
console.log('\n✅ 4. Verificando diretórios...');
const dirs = ['./uploads', './data-backup', './database'];
dirs.forEach(dir => {
    const fullPath = path.join(__dirname, dir);
    const exists = fs.existsSync(fullPath);
    console.log('   -', dir + ':', exists ? '✅' : '❌ (será criado)');
});
checks.push(true);

// Verificação 5: Dependências
console.log('\n✅ 5. Verificando dependências instaladas...');
const packageJsonPath = path.join(__dirname, 'package.json');
if (fs.existsSync(packageJsonPath)) {
    try {
        const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
        const deps = Object.keys(pkg.dependencies || {});
        console.log('   Dependências definidas:', deps.length);
        
        const required = ['express', 'cors', 'body-parser', 'sqlite3', 'uuid', 'nodemailer', 'dotenv'];
        let allPresent = true;
        
        required.forEach(dep => {
            const present = deps.includes(dep);
            console.log('   -', dep + ':', present ? '✅' : '❌');
            if (!present) allPresent = false;
        });
        
        checks.push(allPresent);
    } catch (err) {
        console.log('   ❌ Erro ao ler package.json:', err.message);
        checks.push(false);
    }
} else {
    console.log('   ❌ package.json não encontrado!');
    checks.push(false);
}

// Verificação 6: node_modules
console.log('\n✅ 6. Verificando node_modules...');
const nodeModulesPath = path.join(__dirname, 'node_modules');
if (fs.existsSync(nodeModulesPath)) {
    const modules = fs.readdirSync(nodeModulesPath).length;
    console.log('   ✅ node_modules encontrado');
    console.log('   Módulos instalados:', modules);
    checks.push(true);
} else {
    console.log('   ❌ node_modules NÃO encontrado!');
    console.log('   Execute: npm install');
    checks.push(false);
}

// Resumo
console.log('\n╔' + '═'.repeat(58) + '╗');
const passedChecks = checks.filter(c => c).length;
const totalChecks = checks.length;
const percentage = Math.round((passedChecks / totalChecks) * 100);

console.log('║ RESULTADO: ' + passedChecks + '/' + totalChecks + ' verificações passaram (' + percentage + '%)' + ' '.repeat(Math.max(0, 44 - String(percentage).length)) + '║');
console.log('╚' + '═'.repeat(58) + '╝');

if (percentage === 100) {
    console.log('\n✅ Sistema está pronto! Execute: npm start');
} else if (percentage >= 80) {
    console.log('\n⚠️ Algumas configurações estão faltando. Revise acima.');
} else {
    console.log('\n❌ Sistema não está pronto. Corrija os erros acima.');
}

console.log('\n');

process.exit(percentage === 100 ? 0 : 1);
