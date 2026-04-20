# Minhas Finanças — Testes E2E com Playwright

Suite de testes end-to-end para a aplicação Minhas Finanças, cobrindo as funcionalidades de Pessoas, Categorias, Transações e Relatórios.

## Tecnologias

- [Playwright](https://playwright.dev/) `^1.59.1`
- TypeScript
- Chromium

## Estrutura do projeto

```
teste tecnico/
├── pages/                    # Page Objects
│   ├── HomePage.ts
│   ├── PeoplePage.ts
│   ├── CategoriesPage.ts
│   ├── TransactionsPage.ts
│   └── ReportsPage.ts
├── tests/                    # Specs
│   ├── home.spec.ts
│   ├── people.spec.ts
│   ├── categories.spec.ts
│   ├── transactions.spec.ts
│   ├── reports.spec.ts
│   └── fixtures/             # Dados de teste
│       ├── users.json
│       ├── categories.json
│       └── transactions.json
├── playwright.config.ts
└── package.json
```

## Pré-requisitos

- Node.js 18+
- Aplicação rodando em `http://localhost:5173`

## Instalação

```bash
npm install
npx playwright install
```

## Executando os testes

| Comando | Descrição |
|---|---|
| `npm test` | Executa todos os testes (headless) |
| `npm run test:headed` | Executa com browser visível |
| `npm run test:ui` | Abre a interface gráfica do Playwright |
| `npm run report` | Abre o relatório HTML da última execução |

## Cobertura de testes

### Home
- Verifica se a webapp está online
- Verifica se o dashboard carrega corretamente
- Valida o link "Ver Todas"

### Pessoas
- Navegação para a página de pessoas
- Cadastro de pessoa
- Bloqueio de cadastro com data de nascimento inválida
- Edição de nome de pessoa existente
- Exclusão de cadastro
- Paginação

### Categorias
- Navegação para a página de categorias
- Cadastro de categoria do tipo Despesa
- Cadastro de categoria do tipo Receita
- Cadastro de categoria do tipo Ambas

### Transações
- Navegação para a página de transações
- Registro de despesa para usuário maior de idade
- Registro de receita para usuário maior de idade
- Registro de despesa para usuário menor de idade
- Bloqueio de receita para usuário menor de idade

### Relatórios
- Navegação para a página de relatórios

## Padrão Page Object

Cada página da aplicação possui uma classe Page Object em `pages/`. Os localizadores são declarados no construtor e expostos como `Locator`s públicos, e as ações são encapsuladas em métodos.

```ts
const peoplePage = new PeoplePage(page)
await peoplePage.navigate()
await peoplePage.openAddPersonDialog()
await peoplePage.fillName('João')
await peoplePage.save()
```

## CI/CD

Os testes rodam automaticamente via GitHub Actions em pushes e pull requests para `main` e `master`. O relatório HTML é salvo como artefato por 30 dias.
