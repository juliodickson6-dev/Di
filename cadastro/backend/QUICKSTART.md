# 🚀 GUIA RÁPIDO - BACKEND AJOV

## 📋 Pré-requisitos

✅ Node.js 16+ instalado
✅ PostgreSQL 12+ instalado
✅ npm ou yarn

---

## 🔧 SETUP (5 minutos)

### 1️⃣ Criar Banco de Dados PostgreSQL

```bash
# Abra PowerShell/Terminal como Administrador
psql -U postgres

# Digite a senha (padrão: postgres)
# Execute:
CREATE DATABASE ajov_cadastro;
\q
```

Se tiver dúvidas, veja: `SETUP_POSTGRESQL.md`

---

### 2️⃣ Instalar Dependências

```bash
cd backend
npm install
```

---

### 3️⃣ Verificar .env

Abrir `backend/.env` e garantir:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ajov_cadastro
DB_USER=postgres
DB_PASSWORD=postgres
CORS_ORIGIN=*
```

---

### 4️⃣ Iniciar o Backend

```bash
cd backend
npm start
```

**Resultado esperado:**
```
✅ Banco de dados inicializado
✅ Servidor rodando em http://localhost:3000
```

---

## 🧪 Testar a API

### Opção 1: Usando o Script de Testes

```bash
# Windows
scripts\test-api.bat

# macOS/Linux
bash scripts/test-api.sh
```

### Opção 2: Usando cURL (PowerShell)

```powershell
# Health Check
curl -X GET "http://localhost:3000/api/health"

# Criar cadastro
curl -X POST "http://localhost:3000/api/cadastro/criar" `
  -H "Content-Type: application/json" `
  -d @- <<'EOF'
{
  "nomeCompleto": "João Silva",
  "nomeMae": "Maria Silva",
  "numeroIdentificacao": "123456789ABC",
  "celular": "258840000000",
  "dataNascimento": "1995-05-15",
  "sexo": "masculino",
  "estadoCivil": "solteiro",
  "nacionalidade": "Moçambicana",
  "naturalidade": "Maputo",
  "motivacao": "Quero ajudar",
  "aceiteDeclaracao": true
}
EOF
```

---

## 📱 Testar Frontend + Backend

1. **Abrir** `cadastro_ajov.html` no navegador
2. **Preencher** o formulário
3. **Clicar** em "Enviar Cadastro"
4. **Ver** a resposta na tela

**Arquivo será salvo em:**
- 💾 Banco de dados PostgreSQL
- 📝 JSON em `backend/data-backup/`

---

## 📊 Verificar Dados

### Via PostgreSQL

```bash
psql -U postgres -d ajov_cadastro
SELECT * FROM cadastros;
\q
```

### Via pgAdmin (GUI)

1. Abrir pgAdmin
2. Conectar em: localhost:5432
3. Navegar: Databases → ajov_cadastro → Schemas → Tables → cadastros

---

## 🔌 Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/cadastro/criar` | Criar novo cadastro |
| GET | `/api/cadastro/listar` | Listar cadastros |
| GET | `/api/cadastro/estatisticas` | Ver estatísticas |
| GET | `/api/cadastro/:id` | Obter cadastro por ID |
| PUT | `/api/cadastro/:id` | Atualizar cadastro |
| DELETE | `/api/cadastro/:id` | Deletar cadastro |

---

## 📁 Estrutura

```
backend/
├── server.js                    ← Arquivo principal
├── package.json                 ← Dependências
├── .env                         ← Configurações
├── database/connection.js       ← Conexão BD
├── controllers/cadastroController.js ← Lógica
├── routes/cadastro.js           ← Rotas API
├── scripts/test-api.bat         ← Teste API
├── integracao-frontend.js       ← (referência)
├── data-backup/                 ← Backups JSON
└── uploads/                     ← Arquivos
```

---

## ⚠️ Erros Comuns

### "Cannot connect to database"
```bash
# Verificar se PostgreSQL está rodando
sudo systemctl status postgresql  # Linux
# Windows: Services → PostgreSQL
```

### "Port 3000 already in use"
- Mudar PORT em `.env`
- Ou: Verificar qual processo usa a porta

### "Module not found"
```bash
npm install
npm start
```

---

## 🚀 Deploy em Produção

1. **Usar variáveis de ambiente seguras**
2. **Configurar HTTPS**
3. **Usar PM2 para gerenciar processo**
4. **Backup automático do BD**
5. **Rate limiting**

```bash
npm install -g pm2
pm2 start server.js --name "ajov"
pm2 save
```

---

## 📚 Recursos Úteis

- [Express.js Docs](https://expressjs.com/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

---

## 💬 Suporte

Verifique os arquivos:
- `README.md` - Documentação completa
- `SETUP_POSTGRESQL.md` - Guia PostgreSQL
- Console do navegador (F12) para erros frontend

---

**Pronto! 🎉**

O backend AJOV está funcionando! Continue desenvolvendo ou faça deploy em um servidor.
