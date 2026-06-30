# 🗄️ SETUP PostgreSQL - AJOV

## 📦 Instalação do PostgreSQL

### Windows

1. **Baixar PostgreSQL**
   - Acesse: https://www.postgresql.org/download/windows/
   - Faça download da versão mais recente (15+)

2. **Instalar**
   - Execute o instalador
   - Quando perguntado pela senha do superuser, use: `postgres`
   - Porta padrão: 5432
   - Locale: Portuguese (Brazil)

3. **Verificar Instalação**
   ```bash
   psql --version
   ```

### Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### macOS (Homebrew)

```bash
brew install postgresql
brew services start postgresql
```

---

## 🛠️ Criar Banco de Dados

### Método 1: Command Line (Recomendado)

1. **Abrir PowerShell e acessar PostgreSQL:**
   ```bash
   psql -U postgres
   ```

2. **Criar banco de dados:**
   ```sql
   CREATE DATABASE ajov_cadastro;
   ```

3. **Listar bancos:**
   ```sql
   \l
   ```

4. **Sair:**
   ```sql
   \q
   ```

### Método 2: pgAdmin (GUI)

1. **Abrir pgAdmin** (instalado com PostgreSQL)
2. **Conectar como superuser**
3. **Criar novo banco de dados**:
   - Botão direito em "Databases"
   - Create → Database
   - Nome: `ajov_cadastro`
   - Salvar

---

## ✅ Verificar Conexão

```bash
# Conectar ao banco criado
psql -U postgres -d ajov_cadastro

# Listar tabelas (após criar)
\dt

# Sair
\q
```

---

## 🔧 Variáveis de Ambiente (.env)

Garantir que `.env` tenha as credenciais corretas:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ajov_cadastro
DB_USER=postgres
DB_PASSWORD=postgres
```

---

## 🚀 Iniciar Backend

Após criar o banco de dados:

```bash
cd backend
npm install
npm start
```

As tabelas serão criadas automaticamente na primeira execução.

---

## 📊 Visualizar Dados (pgAdmin)

1. Abrir pgAdmin
2. Expandir: Servers → PostgreSQL → Databases → ajov_cadastro → Schemas → public → Tables
3. Clicar em `cadastros` → View/Edit Data

---

## ⚠️ Troubleshooting

### "FATAL: role 'postgres' does not exist"
```bash
psql -U postgres -h localhost
```

### Porta 5432 já em uso
```bash
# Mudar porta em .env para 5433
# Verificar processo usando porta
netstat -ano | findstr :5432
```

### Erro de conexão
- Verificar se PostgreSQL está rodando
- Windows: Services → PostgreSQL Database Server
- Linux: `sudo systemctl status postgresql`

---

## 🔑 Mudar Senha de Superuser

```bash
psql -U postgres
ALTER USER postgres WITH PASSWORD 'nova_senha';
\q
```

---

## 💾 Backup e Restore

### Fazer Backup
```bash
pg_dump -U postgres ajov_cadastro > backup.sql
```

### Restaurar
```bash
psql -U postgres ajov_cadastro < backup.sql
```

---

## 📚 Recursos

- [Documentação PostgreSQL](https://www.postgresql.org/docs/)
- [pgAdmin Official](https://www.pgadmin.org/)
- [PostgreSQL Tutorials](https://www.postgresql.org/docs/current/tutorial.html)
