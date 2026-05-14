# Frontend — CRM-Clientes

Bem-vindo ao **frontend** do CRM-Clientes! Esta parte do projeto é a **tela** que o usuário vê e clica. Ela é feita em **React** com **TypeScript** e conversa com o backend (a API em .NET) toda vez que precisa de dados.

> Este README é didático: **se é a primeira vez que você mexe com React**, leia do começo ao fim. Vai dar para entender cada peça e por que ela existe.

---

## Sumário

1. [Conceitos básicos antes de começar](#conceitos-básicos-antes-de-começar)
2. [As ferramentas que usamos (e por quê)](#as-ferramentas-que-usamos-e-por-quê)
3. [Como o projeto está organizado (estrutura de pastas)](#como-o-projeto-está-organizado-estrutura-de-pastas)
4. [Como funciona o login (passo a passo)](#como-funciona-o-login-passo-a-passo)
5. [As telas — com prints e explicação](#as-telas--com-prints-e-explicação)
6. [Como rodar na sua máquina](#como-rodar-na-sua-máquina)
7. [Glossário rápido](#glossário-rápido)

---

## Conceitos básicos antes de começar

Antes de mergulhar no código, três ideias rápidas:

### 🧱 O que é um SPA (Single Page Application)?
Um SPA é um site onde **a página NÃO recarrega** toda vez que você clica em um link. Ela só atualiza um pedacinho da tela. É como um aplicativo de celular dentro do navegador. Nosso frontend é um SPA.

### 🔌 O que é uma API?
A API é o **backend** (em .NET) que guarda e devolve os dados. O frontend nunca toca direto no banco de dados — ele **pede** as coisas para a API por HTTP (GET, POST, PUT, DELETE).

### 🔐 O que é JWT?
Imagine um **crachá de visitante**. Quando você faz login, o backend te dá um JWT (uma string longa). Você guarda esse "crachá" no navegador e mostra ele em toda requisição seguinte para provar que está autenticado.

---

## As ferramentas que usamos (e por quê)

| Ferramenta            | O que é                                                | Por que está no projeto                                                                |
| --------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| **React 18**          | Lib JavaScript para construir interfaces               | É a mais usada do mercado; tudo é feito em "componentes" reutilizáveis                 |
| **TypeScript**        | JavaScript com tipos                                   | Te avisa de erros enquanto você digita, antes mesmo de rodar o código                  |
| **Create React App**  | Ferramenta que monta um projeto React pronto           | Não precisamos configurar webpack/babel — vem tudo configurado                         |
| **CSS Modules**       | Forma de escrever CSS com **escopo local**             | Você escreve `.button` e ele vira algo único como `Button_button__abc1`. Sem conflitos |
| **axios**             | Biblioteca para fazer requisições HTTP                 | Mais simples que `fetch`, e tem **interceptors** (anexa o token JWT automaticamente)   |
| **react-router-dom**  | Faz o roteamento (`/login`, `/dashboard`, ...)         | Permite que o SPA tenha várias "telas" sem recarregar a página                         |

> Não usamos Tailwind, Material UI nem Bootstrap. **De propósito** — o objetivo é aprender CSS de verdade.

---

## Como o projeto está organizado (estrutura de pastas)

```
frontend/
├── public/                       (arquivos estáticos: index.html, favicon)
├── src/
│   ├── api/                      ← tudo que conversa com o backend
│   │   ├── axiosClient.ts        ← cria a "ponte" com a API e anexa o JWT
│   │   ├── authApi.ts            ← login e cadastro
│   │   └── clientesApi.ts        ← CRUD de clientes (Create, Read, Update, Delete)
│   │
│   ├── components/               ← peças reutilizáveis em várias telas
│   │   ├── Layout/               ← o "esqueleto" comum (header + sidebar + área principal)
│   │   └── ProtectedRoute/       ← bloqueia telas privadas se não houver login
│   │
│   ├── contexts/                 ← estado global (que várias telas precisam ler)
│   │   └── AuthContext.tsx       ← guarda o usuário logado + métodos login/logout
│   │
│   ├── hooks/                    ← funções customizadas (começam com "use")
│   │   └── useAuth.ts            ← atalho para usar o AuthContext
│   │
│   ├── pages/                    ← cada tela do app
│   │   ├── Login/                ← /login
│   │   ├── Register/             ← /register
│   │   ├── Dashboard/            ← /dashboard (tela inicial após logar)
│   │   └── Clientes/             ← /clientes (lista) e /clientes/novo (formulário)
│   │
│   ├── routes/
│   │   └── AppRoutes.tsx         ← define qual URL mostra qual tela
│   │
│   ├── types/                    ← "moldes" do TypeScript para os dados
│   │   ├── auth.ts               ← UsuarioAutenticado, AuthResponse, LoginPayload...
│   │   └── cliente.ts            ← Cliente, ClienteFormData, PagedResult...
│   │
│   ├── utils/
│   │   └── storage.ts            ← funções para ler/gravar no localStorage do navegador
│   │
│   ├── App.tsx                   ← raiz do app: envolve tudo no AuthProvider e nas rotas
│   ├── index.tsx                 ← ponto de entrada (React monta aqui)
│   └── index.css                 ← estilos globais e variáveis CSS (cores, sombras...)
│
├── .env                          ← guarda a URL do backend
├── package.json                  ← lista de dependências e comandos npm
└── tsconfig.json                 ← configuração do TypeScript
```

### 💡 Por que separar `pages/` de `components/`?

- **`components/`** = peças que aparecem em **várias telas**. Ex.: o `Layout` (header + sidebar) é o mesmo em Dashboard e Clientes.
- **`pages/`** = telas específicas. Cada uma vive em uma rota (`/login`, `/dashboard`...).

---

## Como funciona o login (passo a passo)

Esse é o fluxo mais importante de entender. Vou explicar em ordem:

```
 ┌─────────────────────────────────────────────────────────────┐
 │  1. Usuário digita email + senha e clica "Entrar"           │
 └────────────────────┬────────────────────────────────────────┘
                      │
                      ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  2. Login.tsx chama useAuth().login(...)                    │
 │     useAuth lê o "AuthContext"                              │
 └────────────────────┬────────────────────────────────────────┘
                      │
                      ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  3. AuthContext.login() chama authApi.login(...)            │
 └────────────────────┬────────────────────────────────────────┘
                      │
                      ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  4. authApi usa o axiosClient para fazer:                   │
 │     POST http://localhost:5281/api/auth/login               │
 └────────────────────┬────────────────────────────────────────┘
                      │
                      ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  5. Backend responde com:                                   │
 │     { token: "eyJhbGc...", usuario: {...} }                 │
 └────────────────────┬────────────────────────────────────────┘
                      │
                      ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  6. AuthContext salva no localStorage E no estado React     │
 │     storage.setToken(token)                                 │
 │     storage.setUser(usuario)                                │
 │     setUsuario(usuario)  ← isso re-renderiza a tela         │
 └────────────────────┬────────────────────────────────────────┘
                      │
                      ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  7. navigate('/dashboard')  → muda de URL sem recarregar    │
 └────────────────────┬────────────────────────────────────────┘
                      │
                      ▼
 ┌─────────────────────────────────────────────────────────────┐
 │  8. ProtectedRoute vê que tem usuário → libera o Dashboard  │
 │     Em qualquer requisição futura, axiosClient anexa        │
 │     "Authorization: Bearer <token>" no header               │
 └─────────────────────────────────────────────────────────────┘
```

### 📌 Por que isso é importante?

- **Você só toca em `localStorage` em UM lugar** (utils/storage.ts). Se um dia trocar para cookies, muda só ali.
- **Toda requisição autenticada usa o mesmo axiosClient**, que anexa o token sozinho. Você nunca esquece.
- **Se o token expirar (401), o axiosClient detecta** e te leva para `/login` automaticamente.

---

## As telas — com prints e explicação

Os prints abaixo foram capturados em **viewport 1280×800** rodando o app real conectado ao backend. O usuário usado é **Lucas Souto** (admin do CRM).

### 1. 🔓 Login (`/login`)

![Tela de Login](docs/images/login.png)

**O que tem na tela:**
- À **esquerda**, um painel azul com a marca e três destaques (login com JWT, CRUD de clientes, busca instantânea). Esse painel some em telas pequenas (mobile).
- À **direita**, o formulário com email + senha e o botão "Entrar".
- Embaixo, link para "Cadastre-se" caso o usuário não tenha conta.

**Por que split-screen?** É um padrão moderno em apps SaaS. Mostra a marca enquanto pede as credenciais — mais agradável que um cardzinho centralizado.

### 2. 📝 Cadastro (`/register`)

![Tela de Cadastro](docs/images/register.png)

A mesma estrutura do login, só que pede **Nome + E-mail + Senha** para criar a conta de **administrador**.

> ⚠️ **Importante para estudo:** este endpoint está aberto para qualquer um cadastrar. Em um produto real, você fecharia ele e exigiria convite ou aprovação.

### 3. 🏠 Dashboard (`/dashboard`)

![Dashboard](docs/images/dashboard.png)

Tela inicial após o login. Tem três áreas:

1. **Header (topo)** — logo da empresa à esquerda (em mobile), e o **avatar + nome do usuário + papel ("Admin")** no canto direito. Clicar no avatar abre um menu com a opção "Sair".
2. **Sidebar (esquerda)** — navegação entre as telas: Dashboard e Clientes. O item ativo fica em azul.
3. **Conteúdo (centro)** — a saudação personalizada (lê o nome direto do JWT!) e três cards:
   - **Total de Clientes** (vai no backend e conta)
   - **Seu Papel no CRM** (lê do JWT)
   - **E-mail da Conta** (lê do JWT)
   
   Embaixo, dois atalhos rápidos: "Ver clientes" e "+ Novo cliente".

### 4. 📋 Lista de Clientes (`/clientes`)

![Lista de Clientes](docs/images/clientes-lista.png)

- **Cabeçalho** com título, contador ("8 cliente(s) cadastrado(s)") e botão azul "+ Novo cliente".
- **Campo de busca** que filtra por nome, e-mail ou documento (a busca acontece na API, não no frontend).
- **Tabela** com nome, e-mail, telefone, documento, status (badge verde "Ativo" ou vermelha "Inativo") e ações.
- **Editar** abre o formulário preenchido. **Inativar** faz um soft delete (o cliente continua no banco, só fica com `Ativo = false`).
- **Paginação** simples no rodapé (10 itens por página).

### 5. ✏️ Formulário de Cliente (`/clientes/novo` e `/clientes/:id/editar`)

![Formulário de Cliente](docs/images/clientes-form.png)

**Detalhe importante:** este é o **mesmo componente** para criar e editar! Ele detecta pela URL — se tem `:id`, busca o cliente e preenche; se não tem, fica em branco.

- Campos obrigatórios marcados com `*`: Nome, E-mail, Telefone, Documento (CPF/CNPJ).
- Campos opcionais: Endereço, Observações.
- **Cancelar** volta para a lista sem salvar. **Cadastrar cliente** envia o `POST` (ou `PUT` se está editando).

---

## Como rodar na sua máquina

### Pré-requisitos

1. **Node.js 20+** instalado ([baixar aqui](https://nodejs.org/))
2. **Backend rodando** em `http://localhost:5281` (veja o repo [CRM-Clientes-Backend](https://github.com/iLyzzi/CRM-Clientes-Backend))
3. **Banco PostgreSQL ativo** (sobe via `docker compose up -d` no projeto do backend)

### Passo a passo

Abra o terminal **na pasta `frontend/`** e rode:

```bash
# 1. Instalar dependências (só na primeira vez)
npm install

# 2. Subir o servidor de desenvolvimento
npm start
```

O navegador abre automaticamente em `http://localhost:3000`. Você vai ser redirecionado para `/login`.

### Primeiro acesso (criando o admin)

1. Na tela de login, clique em **"Cadastre-se"**
2. Preencha Nome + E-mail + Senha (mínimo 6 caracteres)
3. Pronto! Você é redirecionado direto para o Dashboard com a sessão iniciada
4. Clique em **Clientes** para começar a cadastrar

### Variáveis de ambiente

O arquivo `.env` na raiz do `frontend/` define:

```
REACT_APP_API_URL=http://localhost:5281
```

> Se mudar a porta do backend, altere aqui e reinicie o `npm start` (variáveis `.env` do CRA só carregam na inicialização).

### Comandos disponíveis

| Comando         | O que faz                                                       |
| --------------- | --------------------------------------------------------------- |
| `npm start`     | Sobe o servidor de desenvolvimento em `localhost:3000`          |
| `npm run build` | Gera o bundle de produção (otimizado/minificado) em `build/`    |
| `npm test`      | Roda testes unitários com Jest e React Testing Library          |

---

## Glossário rápido

| Termo               | O que significa, em uma frase                                                            |
| ------------------- | ---------------------------------------------------------------------------------------- |
| **Componente**      | Função React que devolve JSX (uma "peça de tela")                                        |
| **Props**           | Argumentos que você passa para um componente                                             |
| **Estado (state)**  | Dados que mudam ao longo do tempo e fazem o componente re-renderizar                     |
| **Hook**            | Função especial do React que sempre começa com `use` (ex.: `useState`, `useEffect`)      |
| **Context**         | Estado compartilhado que várias telas conseguem ler sem ficar passando props pra cima    |
| **JSX**             | Sintaxe parecida com HTML que vai dentro do JS/TS                                        |
| **Roteamento**      | Decidir qual tela mostrar baseado na URL (`/login` mostra Login, `/dashboard` mostra...) |
| **Interceptor**     | Função que "intercepta" toda requisição/resposta para fazer algo (ex.: adicionar token)  |
| **localStorage**    | Mini-banco que cada navegador tem para guardar strings (até depois de fechar a aba)      |
| **CSS Module**      | Arquivo `.module.css` cujas classes só valem dentro do componente que importou           |
| **JWT**             | Token assinado que prova que você está autenticado                                       |
| **Bearer**          | Como o token é enviado: `Authorization: Bearer <token>`                                  |
| **CRUD**            | Create, Read, Update, Delete (as 4 operações básicas com dados)                          |
| **Soft delete**     | Não apaga o registro de verdade — só marca como inativo                                  |

---

## Próximos passos para estudar

Depois de entender este projeto, você pode evoluir adicionando:

- **Testes** com `@testing-library/react` para garantir que os componentes funcionam
- **Formulários mais robustos** com `react-hook-form` + `zod` (validação tipada)
- **Notificações** estilo "toast" no lugar do `window.confirm` para confirmar exclusão
- **Skeleton loaders** (esqueletos animados enquanto os dados carregam) em vez de "Carregando..."
- **Modo escuro** (basta trocar as variáveis CSS no `index.css`)
- **Refresh tokens** integrados com o backend para sessões longas
- **Paginação infinita** (carrega mais ao rolar)

---

📘 Backend do projeto: [CRM-Clientes-Backend](https://github.com/iLyzzi/CRM-Clientes-Backend)
