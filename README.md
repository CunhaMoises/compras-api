# 🛒 Compras API

API REST desenvolvida com **Node.js**, **Express**, **PostgreSQL** e **Prisma ORM**, com o objetivo de gerenciar listas de compras e facilitar o acompanhamento dos gastos dos usuários.

## 📌 Sobre o projeto

O Calcula compras é uma aplicação que permite aos usuários organizar suas compras, controlar os produtos adicionados ao carrinho e acompanhar o valor total antes de finalizar uma compra.

A API é responsável pelo processamento das requisições, gerenciamento das informações e comunicação com o banco de dados.

## 🚀 Tecnologias utilizadas

- **Node.js** – Ambiente de execução JavaScript.
- **Express** – Framework para construção da API.
- **PostgreSQL** – Banco de dados relacional.
- **Prisma ORM** – Mapeamento objeto-relacional e gerenciamento das consultas ao banco de dados.
- **JWT** – Autenticação e gerenciamento de sessões.
- **Git e GitHub** – Versionamento de código.
- **Bcrypt** - hash de senha
- **Resend** - Envio de e-mail

## ⚙️ Funcionalidades

- [x] Cadastro de usuários.
- [x] Autenticação de usuários.
- [x] Gerenciamento de carrinhos de compras.
- [x] Adição de produtos ao carrinho.
- [x] Remoção de produtos do carrinho.
- [x] Atualização automática do valor total.
- [x] Finalização de compras.
- [x] Histórico de compras.

## 🗂️ Estrutura do projeto

```text
src/
├── controller/
├── errors/
├── middlewares/
├── models/
├── routes/
├── service/
├── app.js
└── server.js

prisma/
└── schema.prisma

.env
.gitignore
package.json
```

**Responsabilidades das camadas:**

- `controller`: recebe as requisições HTTP e retorna as respostas.
- `errors`: lança erros personalizados.
- `middlewares`: verifica se tem token e se é valido.
- `models`: funções que fazem requisições para o banco de dados.
- `routes`: define os endpoints da API.
- `service`: concentra as regras de negócio.
- `app.js`: configura a aplicação Express e seus middlewares.
- `server.js`: inicializa o servidor.

## 💻 Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- PostgreSQL.
- Git.

### 1. Clone o repositório

```bash
git clone [URL_DO_REPOSITORIO]
```

### 2. Entre na pasta do projeto

```bash
cd compras-api
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env

DATABASE_URL="sua_conexao_com_postgres_aqui"

DIRECT_URL="sua_conexao_com_postgres_aqui"

JWT_SECRET='sua_chave_secreta_aqui'

NODE_ENV = 'development'

FRONT_END = "seu_dominio_aqui"

CHAVE_RESEND = 'sua_chave_resend'

PORT=8080
```

### 5. Execute as migrations

```bash
npx prisma migrate deploy
```

### 6. Inicie o servidor

```bash
npm run dev
```

A API estará disponível em:

```text
http://localhost:8080
```

## 📡 Endpoints

[Documente aqui as rotas disponíveis na API.]
Rotas públicas:

| Método | Endpoint | Descrição |

| POST | /cadastro | Cadastrar usuário |
| POST | /cadastro/codigo | codigo de verificação |
| POST | /cadastro/codigo/reenviar |Reenviar o código |
| POST | /login | Autenticar usuário |

Rotas privadas:

| Método | Endpoint | Descrição |

ITEM
| POST | /carrinho/item | Criar item |
| GET | /carrinho/item/:id | listar itens |
| DELETE | /carrinho/item/:id | Remover item |

CARRINHO
| GET | /carrinho | listar carrinhos |
| GET | /carrinho/ativo | Procura carrinho ativo|
| GET | /carrinho/finalizado | Procurar carrinho finalizado |
| DELETE | /carrinho/:id | Remover carrinho |
| PATCH | /carrinho/finalizar | Finalizar carrinho |


## 🗄️ Banco de dados

O projeto utiliza PostgreSQL para armazenamento das informações e Prisma ORM para gerenciamento das operações no banco de dados.

Principais entidades:

- **Usuario:** armazena os dados dos usuários cadastrados.
- **Carrinho:** representa as listas de compras de cada usuário.
- **Itens_carrinho:** armazena os produtos adicionados aos carrinhos.

## 🌐 Deploy

- **API:** https://api.calculacompras.com.br
- **Frontend:** https://www.calculacompras.com.br
- **Repositório:** https://github.com/CunhaMoises/compras-api

## 👨‍💻 Autor

Desenvolvido por Moisés Cunha.

[GitHub] https://github.com/CunhaMoises
