#!/usr/bin/env node
/**
 * 🔍 Diagnóstico Completo - Email e Backend
 * Execute antes de usar: node backend/diagnostic.js
 */

require('dotenv').config();
const nodemailer = require('nodemailer');

console.log('\n' + '='.repeat(70));
console.log('🔍 DIAGNÓSTICO DO SISTEMA - AJOV CADASTRO');
console.log('='.repeat(70) + '\n');

// 1. Verificar variáveis de ambiente
console.log('📋 Variáveis de Ambiente:');
console.log('   PORT:', process.env.PORT || '❌ NÃO DEFINIDO');
console.log('   DATABASE_PATH:', process.env.DATABASE_PATH || '❌ NÃO DEFINIDO');
console.log('   EMAIL_USER:', process.env.EMAIL_USER || '❌ NÃO DEFINIDO');
console.log('   EMAIL_PASSWORD:', process.env.EMAIL_PASSWORD ? '✅ Configurado' : '❌ NÃO DEFINIDO');
console.log('   EMAIL_DESTINATARIO:', process.env.EMAIL_DESTINATARIO || '❌ NÃO DEFINIDO');
console.log('   NODE_ENV:', process.env.NODE_ENV || 'development');

// 2. Verificar módulos
console.log('\n📦 Módulos Instalados:');
const modulosRequeridos = ['express', 'dotenv', 'cors', 'nodemailer', 'sqlite3'];
modulosRequeridos.forEach(mod => {
    try {
        require.resolve(mod);
        console.log(`   ✅ ${mod}`);
    } catch (e) {
        console.log(`   ❌ ${mod} - FALTANDO! Execute: npm install`);
    }
});

// 3. Testar email
console.log('\n📧 Testando Email:');
async function testarEmail() {
    try {
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
            console.log('   ❌ Email NÃO configurado no .env');
            console.log('      AÇÃO: Abra backend/.env e preencha EMAIL_USER e EMAIL_PASSWORD');
            return;
        }

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        });

        // Verifica se pode conectar
        const verified = await transporter.verify();
        if (verified) {
            console.log('   ✅ Email configurado e funcionando!');
            console.log(`      Remetente: ${process.env.EMAIL_USER}`);
            console.log(`      Destinatário: ${process.env.EMAIL_DESTINATARIO}`);
        } else {
            console.log('   ❌ Email NOT autenticado');
        }
    } catch (error) {
        console.log('   ❌ ERRO ao conectar com email:');
        console.log(`      ${error.message}`);
        console.log('\n   🔧 SOLUÇÕES:');
        console.log('      1. Verifique se a senha está correta');
        console.log('      2. Se usar 2FA, gere uma "Senha de App" no Gmail:');
        console.log('         https://myaccount.google.com/apppasswords');
        console.log('      3. Cole a senha NO .env (sem espaços)');
    }
}

// 4. Verificar arquivos críticos
console.log('\n📁 Arquivos Críticos:');
const fs = require('fs');
const path = require('path');

const arquivos = [
    { path: './backend/.env', nome: '.env (Configurações)' },
    { path: './backend/server.js', nome: 'server.js' },
    { path: './backend/services/emailService.js', nome: 'emailService.js' },
    { path: './backend/database/connection.js', nome: 'database/connection.js' },
    { path: './backend/controllers/cadastroController.js', nome: 'cadastroController.js' }
];

arquivos.forEach(({ path: filePath, nome }) => {
    if (fs.existsSync(filePath)) {
        console.log(`   ✅ ${nome}`);
    } else {
        console.log(`   ❌ ${nome} - FALTANDO!`);
    }
});

// 5. Resumo e ações
console.log('\n' + '='.repeat(70));
console.log('📊 RESUMO E AÇÕES:');
console.log('='.repeat(70));

async function resumo() {
    await testarEmail();
    
    console.log('\n🚀 PRÓXIMOS PASSOS:');
    console.log('   1. Se Email OK: npm start');
    console.log('   2. Se Email ERRO: Corrija .env conforme instruções acima');
    console.log('   3. Abra http://localhost:3000 no navegador');
    console.log('   4. Preencha e teste o formulário');
    console.log('\n💡 DICA: Rode este diagnóstico sempre que houver erro "falha ao enviar"');
    console.log('='.repeat(70) + '\n');
}

resumo();
