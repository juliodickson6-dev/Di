# 📧 Configuração de Email com Gmail

## Como configurar o envio de emails via Gmail

### Passo 1: Ativar a Autenticação de Dois Fatores (2FA)
1. Acesse sua conta Google: https://myaccount.google.com/
2. Vá em **Segurança** (no menu esquerdo)
3. Procure por **Autenticação em duas etapas** e ative-a

### Passo 2: Gerar uma Senha de App
1. Após ativar 2FA, volte para **Segurança**
2. Procure por **Senhas de app** (app passwords)
3. Selecione **Mail** e **Windows** (ou seu dispositivo)
4. Copie a senha gerada (será algo como: `xxxx xxxx xxxx xxxx`)

### Passo 3: Configurar o arquivo .env
1. Abra o arquivo `.env` na raiz do backend
2. Configure as variáveis assim:

```env
EMAIL_USER= ajovnampula@gmail.com
EMAIL_PASSWORD= nous gxux klrn opus
EMAIL_DESTINATARIO= ajovnampula@gmail.com
```

⚠️ **IMPORTANTE**: 
- Não use a senha normal da sua conta
- Use a senha de app gerada no passo 2
- Mantenha o arquivo `.env` **seguro** e **nunca** versione no Git

### Passo 4: Instalar dependências
```bash
npm install
```

### Passo 5: Testar
Ao criar um cadastro, você receberá:
- Um email com os detalhes do cadastro (em juliodickson6@gmail.com)
- Um email de confirmação para o usuário (se tiver email preenchido)

## Troubleshooting

❌ **Erro: "Invalid login credentials"**
- Verifique se está usando a senha de APP, não a senha da conta
- Certifique-se de ter ativado 2FA

❌ **Não recebe emails**
- Verifique o arquivo .env
- Verifique a pasta de SPAM
- Verifique os logs do servidor

✅ **Sucesso**
- Você receberá "✅ Email enviado..." nos logs
