# Dev Bills API 💰

API RESTful para gerenciamento financeiro pessoal, permitindo o controle de receitas e despesas com categorização e visualização de resumos.

## 📋 Sobre o Projeto

Dev Bills API é um backend moderno desenvolvido com Node.js, Fastify e Prisma ORM, projetado para oferecer uma solução robusta e escalável para o gerenciamento de transações financeiras. A API permite criar, listar, filtrar e deletar transações, além de fornecer resumos financeiros detalhados por período.

## 🚀 Tecnologias

Este projeto foi desenvolvido com as seguintes tecnologias:

- **[Node.js](https://nodejs.org/)** - Runtime JavaScript
- **[TypeScript](https://www.typescriptlang.org/)** - Superset JavaScript com tipagem estática
- **[Fastify](https://www.fastify.io/)** - Framework web rápido e eficiente
- **[Prisma](https://www.prisma.io/)** - ORM moderno para TypeScript e Node.js
- **[MongoDB](https://www.mongodb.com/)** - Banco de dados NoSQL
- **[Zod](https://zod.dev/)** - Validação de schemas e tipos
- **[Day.js](https://day.js.org/)** - Biblioteca para manipulação de datas
- **[Biome](https://biomejs.dev/)** - Linter e formatter

## ✨ Funcionalidades

- ✅ **Gestão de Transações**

  - Criar transações (receitas e despesas)
  - Listar transações com filtros avançados
  - Deletar transações
  - Filtrar por data, usuário e categoria
- ✅ **Categorias**

  - Categorias pré-definidas globais
  - Listar todas as categorias disponíveis
  - Categorias diferenciadas por tipo (receita/despesa)
- ✅ **Resumos Financeiros**

  - Resumo de receitas e despesas por período
  - Balanço total
  - Agrupamento por categorias
- ✅ **Recursos Técnicos**

  - Validação de dados com Zod
  - Logs estruturados
  - Tratamento de erros
  - Health check endpoint

## 📁 Estrutura do Projeto

```
Dev-Bils-API/
├── prisma/
│   └── schema.prisma          # Schema do banco de dados
├── src/
│   ├── config/
│   │   ├── env.ts            # Configuração de variáveis de ambiente
│   │   └── prisma.ts         # Cliente Prisma
│   ├── controller/
│   │   ├── category.controller.ts
│   │   └── transections/
│   │       ├── createTransactions.controller.ts
│   │       ├── deleteTransaction.controller.ts
│   │       ├── getTransactions.controller.ts
│   │       └── getTransactionsSummary.controller.ts
│   ├── routes/
│   │   ├── index.ts          # Rotas principais
│   │   ├── category.routes.ts
│   │   └── transections.routes.ts
│   ├── schemas/
│   │   └── transection.schema.ts
│   ├── services/
│   │   └── globalCategories.service.ts
│   ├── types/
│   │   ├── category.types.ts
│   │   └── transaction.types.ts
│   ├── app.ts                # Configuração do Fastify
│   └── server.ts             # Inicialização do servidor
├── biome.json                # Configuração do Biome
├── package.json
├── prisma.config.ts
└── tsconfig.json
```

## 🔧 Instalação e Execução

### Pré-requisitos

- Node.js (versão 18 ou superior)
- MongoDB (local ou cloud)
- npm ou yarn

### Passo a passo

1. **Clone o repositório**

```bash
git clone https://github.com/seu-usuario/dev-bills-api.git
cd dev-bills-api
```

2. **Instale as dependências**

```bash
npm install
```

3. **Configure as variáveis de ambiente**

Crie um arquivo `.env` na raiz do projeto:

```env
# Porta do servidor
PORT=3000

# URL de conexão do MongoDB
DATABASE_URL="mongodb+srv://usuario:senha@cluster.mongodb.net/devbills?retryWrites=true&w=majority"

# Ambiente de execução (dev, prod ou test)
NODE_ENV=dev
```

4. **Execute as migrations do Prisma**

```bash
npx prisma generate
npx prisma db push
```

5. **Inicie o servidor em modo de desenvolvimento**

```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3000`

## 📚 Documentação da API

### Base URL

```
http://localhost:3000/api
```

### Endpoints

#### Health Check

```http
GET /api/health
```

Verifica se a API está funcionando.

**Resposta:**

```json
{
  "status": "ok",
  "message": "Dev Bills API is running smoothly!"
}
```

---

#### Categorias

##### Listar todas as categorias

```http
GET /api/categories
```

**Resposta:**

```json
[
  {
    "id": "507f1f77bcf86cd799439011",
    "name": "Alimentação",
    "color": "#FF6B6B",
    "type": "EXPENSE",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

#### Transações

##### Criar transação

```http
POST /api/transactions
```

**Body:**

```json
{
  "description": "Salário mensal",
  "amount": 5000.00,
  "type": "INCOME",
  "date": "2024-01-15T00:00:00.000Z",
  "userId": "user123",
  "categoryId": "507f1f77bcf86cd799439011"
}
```

**Resposta:**

```json
{
  "id": "507f1f77bcf86cd799439012",
  "description": "Salário mensal",
  "amount": 5000.00,
  "type": "INCOME",
  "date": "2024-01-15T00:00:00.000Z",
  "userId": "user123",
  "categoryId": "507f1f77bcf86cd799439011",
  "createdAt": "2024-01-15T10:00:00.000Z",
  "updatedAt": "2024-01-15T10:00:00.000Z"
}
```

##### Listar transações

```http
GET /api/transactions?userId=user123&startDate=2024-01-01&endDate=2024-01-31&categoryId=507f1f77bcf86cd799439011
```

**Query Parameters:**

- `userId` (obrigatório): ID do usuário
- `startDate` (opcional): Data inicial (ISO 8601)
- `endDate` (opcional): Data final (ISO 8601)
- `categoryId` (opcional): ID da categoria

**Resposta:**

```json
[
  {
    "id": "507f1f77bcf86cd799439012",
    "description": "Salário mensal",
    "amount": 5000.00,
    "type": "INCOME",
    "date": "2024-01-15T00:00:00.000Z",
    "userId": "user123",
    "categoryId": "507f1f77bcf86cd799439011",
    "category": {
      "id": "507f1f77bcf86cd799439011",
      "name": "Salário",
      "color": "#4CAF50",
      "type": "INCOME"
    }
  }
]
```

##### Obter resumo de transações

```http
GET /api/transactions/summary?userId=user123&startDate=2024-01-01&endDate=2024-01-31
```

**Query Parameters:**

- `userId` (obrigatório): ID do usuário
- `startDate` (opcional): Data inicial (ISO 8601)
- `endDate` (opcional): Data final (ISO 8601)

**Resposta:**

```json
{
  "totalIncome": 5000.00,
  "totalExpense": 2500.00,
  "balance": 2500.00,
  "incomeByCategory": [
    {
      "category": "Salário",
      "total": 5000.00,
      "color": "#4CAF50"
    }
  ],
  "expenseByCategory": [
    {
      "category": "Alimentação",
      "total": 1000.00,
      "color": "#FF6B6B"
    }
  ]
}
```

##### Deletar transação

```http
DELETE /api/transactions/:id
```

**Parâmetros:**

- `id`: ID da transação

**Resposta:**

```json
{
  "message": "Transaction deleted successfully"
}
```

## 🗄️ Modelo de Dados

### Category (Categoria)

```prisma
{
  id: String           # ID único (ObjectId do MongoDB)
  name: String         # Nome da categoria
  color: String        # Cor em hexadecimal (#FF6B6B)
  type: TransactionType # INCOME ou EXPENSE
  createdAt: DateTime  # Data de criação
  updatedAt: DateTime  # Data de atualização
}
```

### Transaction (Transação)

```prisma
{
  id: String           # ID único (ObjectId do MongoDB)
  description: String  # Descrição da transação
  amount: Float        # Valor da transação
  type: TransactionType # INCOME ou EXPENSE
  date: DateTime       # Data da transação
  userId: String       # ID do usuário
  categoryId: String   # ID da categoria
  createdAt: DateTime  # Data de criação
  updatedAt: DateTime  # Data de atualização
}
```

### TransactionType (Enum)

```typescript
enum TransactionType {
  INCOME   // Receita
  EXPENSE  // Despesa
}
```

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento com hot reload
npm run dev

# Executar testes (não implementado)
npm test

# Gerar cliente Prisma
npx prisma generate

# Sincronizar schema com o banco de dados
npx prisma db push

# Abrir Prisma Studio
npx prisma studio
```

## 🔐 Variáveis de Ambiente

| Variável        | Descrição                | Valores Aceitos             | Obrigatório        |
| ---------------- | -------------------------- | --------------------------- | ------------------- |
| `PORT`         | Porta do servidor          | Número (padrão: 3000)     | Não                |
| `DATABASE_URL` | URL de conexão do MongoDB | String de conexão MongoDB  | Sim                 |
| `NODE_ENV`     | Ambiente de execução     | `dev`, `prod`, `test` | Não (padrão: dev) |

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Para contribuir:

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença ISC.

## 👨‍💻 Autor

Desenvolvido por Luiz Zonetti

⭐ Se este projeto te ajudou, considere dar uma estrela!
