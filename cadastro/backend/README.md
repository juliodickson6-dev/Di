# Backend AJOV - Ficha de Cadastro

Backend em **Node.js + Express** para processar cadastros da Associação dos Jovens Voluntários (AJOV).

## 📋 Recursos

✅ API REST completa (CRUD)
✅ Banco de dados PostgreSQL
✅ Backup automático em JSON
✅ Validações de entrada
✅ Índices de performance
✅ Tratamento de erros robusto
✅ CORS habilitado

## 🚀 Início Rápido

### 1. **Instalar Dependências**

```bash
cd backend
npm install
```

### 2. **Configurar PostgreSQL**

```bash
# Windows (usar pgAdmin ou command line)
# Criar banco de dados
CREATE DATABASE ajov_cadastro;
```

### 3. **Configurar Variáveis de Ambiente**

Editar `.env`:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ajov_cadastro
DB_USER=postgres
DB_PASSWORD=postgres
```

### 4. **Iniciar o Servidor**

```bash
npm start
# ou com nodemon (desenvolvimento)
npm run dev
```

Servidor rodando em: `http://localhost:3000`

## 📡 Endpoints da API

### **1. Criar Cadastro**
```
POST /api/cadastro/criar
Content-Type: application/json

{
    "nomeCompleto": "João Silva",
    "nomeMae": "Maria Silva",
    "dataNascimento": "1995-05-15",
    "sexo": "masculino",
    "estadoCivil": "solteiro",
    "nacionalidade": "Moçambicana",
    "naturalidade": "Maputo",
    "numeroIdentificacao": "123456789ABC",
    "celular": "258840000000",
    "email": "joao@email.com",
    "motivacao": "Quero ajudar a comunidade",
    "aceiteDeclaracao": true
}
```

**Resposta (201):**
```json
{
    "success": true,
    "message": "Cadastro realizado com sucesso!",
    "data": {
        "id": "uuid-aqui",
        "nome": "João Silva",
        "email": "joao@email.com",
        "data_criacao": "2024-06-13T10:30:00Z"
    }
}
```

### **2. Listar Cadastros**
```
GET /api/cadastro/listar?page=1&limit=10
```

**Resposta (200):**
```json
{
    "success": true,
    "data": [
        {
            "id": "uuid",
            "nome_completo": "João Silva",
            "celular": "258840000000",
            "email": "joao@email.com",
            "data_criacao": "2024-06-13T10:30:00Z"
        }
    ],
    "paginacao": {
        "total": 25,
        "pagina": 1,
        "limite": 10,
        "total_paginas": 3
    }
}
```

### **3. Obter Cadastro por ID**
```
GET /api/cadastro/{id}
```

### **4. Atualizar Cadastro**
```
PUT /api/cadastro/{id}
Content-Type: application/json

{
    "celular": "258840000001",
    "email": "novo@email.com"
}
```

### **5. Deletar Cadastro**
```
DELETE /api/cadastro/{id}
```

### **6. Obter Estatísticas**
```
GET /api/cadastro/estatisticas
```

## 📁 Estrutura do Projeto

```
backend/
├── server.js                    # Arquivo principal
├── package.json                 # Dependências
├── .env                         # Variáveis de ambiente
├── database/
│   └── connection.js           # Conexão PostgreSQL
├── controllers/
│   └── cadastroController.js   # Lógica de negócio
├── routes/
│   └── cadastro.js             # Rotas da API
├── uploads/                     # Arquivos enviados
├── data-backup/                 # Backups JSON
└── README.md                    # Este arquivo
```

## 🔌 Integração com Frontend

Adicionar ao seu `cadastro_ajov.html`:

```javascript
// Ao fazer submit do formulário
document.getElementById('cadastroForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Coletar dados do formulário
    const formData = new FormData(this);
    const dados = Object.fromEntries(formData);
    
    try {
        const response = await fetch('http://localhost:3000/api/cadastro/criar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });
        
        const resultado = await response.json();
        
        if (resultado.success) {
            alert('✅ Cadastro enviado com sucesso!');
            this.reset();
        } else {
            alert('❌ Erro: ' + resultado.error);
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao enviar cadastro');
    }
});
```

## 🛡️ Validações

- ✅ Nome completo (obrigatório)
- ✅ Nome da mãe (obrigatório)
- ✅ Número de identificação (único, obrigatório)
- ✅ Celular (obrigatório)
- ✅ Email (formato válido, opcional)
- ✅ Data de nascimento (opcional)

## 📊 Banco de Dados

### Tabela: `cadastros`

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | ID único |
| nome_completo | VARCHAR | Nome completo |
| nome_mae | VARCHAR | Nome da mãe |
| numero_identificacao | VARCHAR | BI/Passaporte (único) |
| celular | VARCHAR | Telefone |
| email | VARCHAR | Email |
| data_criacao | TIMESTAMP | Data de criação |
| data_atualizacao | TIMESTAMP | Data de atualização |

**Índices:**
- numero_identificacao (para buscas rápidas)
- celular
- data_criacao
- nome_completo

## 🔧 Troubleshooting

### Erro: "Cannot connect to database"
- Verificar se PostgreSQL está rodando
- Verificar credenciais em `.env`
- Criar banco de dados: `CREATE DATABASE ajov_cadastro;`

### Erro: "Module not found"
```bash
npm install
```

### Porta 3000 já em uso
Mudar em `.env`:
```env
PORT=3001
```

## 📝 Logs

- Backups JSON são salvos em `data-backup/`
- Formato: `cadastro_TIMESTAMP_UUID.json`
- Útil para auditoria e recuperação

## 🚀 Deploy

Para produção:

1. **Usar variáveis de ambiente seguras**
2. **Configurar HTTPS**
3. **Usar process manager (PM2)**
4. **Configurar backup automático do PostgreSQL**
5. **Ativar rate limiting**

```bash
npm install pm2 -g
pm2 start server.js --name "ajov-backend"
```

## 📞 Suporte

Para mais informações, consulte a documentação do Express e PostgreSQL.
