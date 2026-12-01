# SementeDoBem

Sistema de gestão para a ONG SementeDoBem. Projeto Integrador Extensionista II - Unimar - ADS.

## Requisitos

- Git
- Node.js
- XAMPP (Apache + MySQL/MariaDB)
- Vite+ (comando `vp`): https://viteplus.dev

## Como rodar

### 1. Clone o repositório e entre na pasta:

```bash
git clone https://github.com/israelpalazini/sementedobem.git
cd sementedobem
```

### 2. Instale as dependências:

```bash
vp install
```

### 3. Configure o banco de dados:

1. Inicie o Apache e o MySQL no XAMPP Control Panel.
2. Abra o phpMyAdmin em http://localhost/phpmyadmin.
3. Clique na aba SQL e execute o conteúdo do arquivo `database/schema.sql`.
4. Em seguida, execute o conteúdo do arquivo `database/seed.sql`.

### 4. Configure as variáveis de ambiente:

Copie o arquivo `.env.example` para `.env` na raiz do projeto:

```bash
cp .env.example .env
```

### 5. Inicie o sistema:

São necessários dois terminais:

Terminal 1 - API (Backend):

```bash
vp run api
```

Terminal 2 - Frontend:

```bash
vp dev
```

### 6. Acesse o sistema:

Abra no navegador: http://localhost:5173

## Credenciais de acesso

- Usuário: `admin`
- Senha: `123456`

## Estrutura do projeto

```
sementedobem/
├── database/        # schema.sql e seed.sql
├── server/          # API Express + rotas + autenticacao JWT
├── src/             # Frontend (HTML, CSS, JS)
├── .env.example     # Modelo de variaveis de ambiente
├── package.json     # Dependencias e scripts
└── vite.config.ts   # Configuracao do Vite (proxy da API)
```

## Funcionalidades

- Login com autenticacao JWT
- Listagem de doadores, especies, sementes e doacoes
- Cadastro de novos doadores
- Integracao com banco de dados MySQL via API REST
