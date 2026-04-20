# Descrição do Projeto — Suite de Testes Automatizados Minhas Finanças

## O que é este projeto?

Este projeto é uma **suite de testes automatizados end-to-end (E2E)** para a aplicação Minhas Finanças — um sistema financeiro que permite gerenciar pessoas, categorias e transações financeiras.

Testes E2E simulam o comportamento real de um usuário navegando pelo sistema: abrem o navegador, clicam em botões, preenchem formulários e verificam se os resultados estão corretos — exatamente como um testador humano faria, só que de forma automática e repetível.

---

## Por que testes automatizados?

| Sem testes automatizados | Com testes automatizados |
|---|---|
| Cada funcionalidade precisa ser testada manualmente a cada mudança | Os testes rodam sozinhos a cada nova versão |
| Erros chegam à produção sem serem detectados | Erros são detectados antes de chegarem ao usuário |
| Time gasta horas testando o que já foi testado antes | Time foca em desenvolver novas funcionalidades |
| Difícil garantir que nada quebrou após uma alteração | Segurança de que o sistema continua funcionando |

---

## Tecnologias utilizadas

- **Playwright** — ferramenta de testes criada pela Microsoft que abre um navegador de verdade (Chrome, Firefox, Safari) e simula ações humanas: clicar, digitar, navegar. É considerada o padrão da indústria para esse tipo de teste.
- **TypeScript** — linguagem de programação usada para escrever os testes. É uma versão mais rigorosa do JavaScript que ajuda a evitar erros antes mesmo de rodar o código.
- **GitHub Actions** — serviço que executa os testes automaticamente na nuvem toda vez que alguém envia uma alteração de código.

---

## Como o projeto está organizado?

```
teste tecnico/
│
├── pages/                        ← "Manuais de operação" de cada tela
│   ├── HomePage.ts
│   ├── PeoplePage.ts
│   ├── CategoriesPage.ts
│   ├── TransactionsPage.ts
│   └── ReportsPage.ts
│
├── tests/                        ← Os cenários de teste propriamente ditos
│   ├── home.spec.ts
│   ├── people.spec.ts
│   ├── categories.spec.ts
│   ├── transactions.spec.ts
│   ├── reports.spec.ts
│   └── fixtures/                 ← Dados de exemplo usados nos testes
│       ├── users.json
│       ├── categories.json
│       └── transactions.json
│
├── .github/
│   └── workflows/
│       └── playwright.yml        ← Receita de execução automática na nuvem
│
├── playwright.config.ts          ← Configurações gerais dos testes
└── package.json                  ← Lista de dependências do projeto
```

---

## Descrição detalhada de cada arquivo

### Pasta `pages/` — Representação das telas

Esta pasta contém os chamados **Page Objects**: arquivos que descrevem como interagir com cada tela da aplicação. Pense neles como um "manual de instruções" de cada página — eles ensinam ao robô de testes onde estão os botões, campos e textos, e como usá-los.

A grande vantagem disso é que, se a aplicação mudar (por exemplo, o botão "Salvar" mudar de lugar), só é necessário atualizar um único arquivo — e todos os testes que usam aquele botão continuam funcionando.

---

#### `pages/HomePage.ts` — Página Inicial

Representa a tela principal da aplicação, exibida ao acessar o endereço raiz (`/`).

Elementos mapeados:
- **welcomeMessage** — o texto "Bem-vindo!" que aparece no dashboard
- **viewAllLink** — o link "Ver Todas" que leva à listagem de transações

Ações disponíveis:
- **navigate()** — abre a página inicial no navegador
- **clickViewAll()** — clica no link "Ver Todas"

---

#### `pages/PeoplePage.ts` — Página de Pessoas

Representa a tela de gerenciamento de pessoas (`/pessoas`), onde é possível cadastrar, editar e excluir pessoas do sistema.

Elementos mapeados:
- **heading** — o título "Pessoas" no topo da página
- **navLink** — o link "Pessoas" no menu de navegação
- **addPersonButton** — o botão "Adicionar Pessoa"
- **saveButton** — o botão "Salvar" dentro do formulário
- **confirmButton** — o botão "Confirmar" na janela de exclusão
- **nameInput** — o campo de texto para digitar o nome da pessoa
- **birthDateInput** — o campo para digitar a data de nascimento
- **dialog** — a janela (popup) que aparece para cadastrar, editar ou excluir

Ações disponíveis:
- **navigate()** — abre a página de pessoas diretamente
- **clickNavLink()** — chega à página clicando no menu
- **openAddPersonDialog()** — clica em "Adicionar Pessoa" para abrir o formulário
- **fillName(name)** — digita um nome no campo correspondente
- **fillBirthDate(date)** — digita uma data de nascimento no campo
- **save()** — clica em "Salvar"
- **clickEditButton(personId)** — clica no botão de editar de uma pessoa específica pelo seu ID interno
- **clickEditButtonByName(name)** — clica no botão "Editar" da linha que contém o nome informado (localização mais robusta que o ID)
- **clickDeleteButton(personId)** — clica no botão de excluir de uma pessoa pelo seu ID interno
- **clickDeleteButtonByName(name)** — clica no botão "Deletar" da linha que contém o nome informado
- **confirmDelete()** — confirma a exclusão clicando em "Confirmar"
- **clickPageNumber(pageNumber)** — clica em um número de página na paginação

---

#### `pages/CategoriesPage.ts` — Página de Categorias

Representa a tela de gerenciamento de categorias financeiras (`/categorias`). Cada categoria pode ser classificada como Despesa, Receita ou Ambas.

Elementos mapeados:
- **heading** — o título "Categorias" no topo da página
- **navLink** — o link "Categorias" no menu de navegação
- **addCategoryButton** — o botão "Adicionar Categoria"
- **saveButton** — o botão "Salvar" dentro do formulário
- **descriptionInput** — o campo de texto para digitar a descrição da categoria
- **purposeSelect** — o campo de seleção para escolher a finalidade (Despesa, Receita ou Ambas)
- **dialog** — a janela de formulário

Ações disponíveis:
- **navigate()** — abre a página de categorias diretamente
- **clickNavLink()** — chega à página clicando no menu
- **openAddCategoryDialog()** — abre o formulário de nova categoria
- **fillDescription(description)** — digita a descrição da categoria
- **selectPurpose(purpose)** — seleciona a finalidade no campo dropdown
- **save()** — clica em "Salvar"
- **getCategoryText(name)** — localiza o texto de uma categoria na listagem para verificar se ela foi criada

---

#### `pages/TransactionsPage.ts` — Página de Transações

Representa a tela de transações financeiras (`/transacoes`). É a página mais complexa do sistema, com vários campos e regras de negócio.

Elementos mapeados:
- **heading** — o título "Transações" no topo da página
- **navLink** — o link "Transações" no menu de navegação
- **addTransactionButton** — o botão "Adicionar Transação"
- **saveButton** — o botão "Salvar"
- **descriptionInput** — campo para digitar a descrição da transação
- **amountInput** — campo para digitar o valor em reais
- **dateInput** — campo para a data da transação
- **personSearchInput** — campo de busca para selecionar a pessoa vinculada
- **categorySearchInput** — campo de busca para selecionar a categoria
- **typeSelect** — campo dropdown para escolher o tipo: Despesa ou Receita
- **dialog** — a janela de formulário
- **underageIncomeError** — a mensagem de erro "Menores de 18 anos não podem registrar receitas", exibida quando uma regra de negócio é violada

Ações disponíveis:
- **navigate()** — abre a página de transações diretamente
- **clickNavLink()** — chega à página clicando no menu
- **openAddTransactionDialog()** — abre o formulário de nova transação
- **fillDescription(description)** — digita a descrição
- **fillAmount(amount)** — digita o valor
- **fillDate(date)** — digita a data
- **selectPerson(name)** — pesquisa e seleciona uma pessoa pelo nome
- **selectCategory(name)** — pesquisa e seleciona uma categoria pelo nome
- **selectType(type)** — escolhe entre Despesa e Receita
- **save()** — clica em "Salvar"
- **getTransactionRow(description)** — localiza uma transação na tabela pela sua descrição

---

#### `pages/ReportsPage.ts` — Página de Relatórios

Representa a tela de relatórios do sistema, que exibe os totais financeiros agrupados por pessoa.

Elementos mapeados:
- **heading** — o título "Totais por Pessoa"
- **navLink** — o link "Relatórios" no menu de navegação

Ações disponíveis:
- **navigate()** — abre a página inicial (o relatório é acessado pelo menu)
- **clickNavLink()** — clica no link "Relatórios" no menu

---

### Pasta `tests/` — Os cenários de teste

Aqui estão os arquivos que descrevem o que deve ser testado e o resultado esperado. Cada arquivo agrupa os testes de um módulo da aplicação.

---

#### `tests/home.spec.ts` — Testes da Página Inicial

Contém 3 testes que verificam o funcionamento básico da aplicação:

| Teste | O que verifica |
|---|---|
| webapp deve estar online | A página carrega e o título do navegador é "web" |
| dashboard deve estar online | A mensagem "Bem-vindo!" aparece na tela |
| link ver todas deve estar funcionando | O link "Ver Todas" pode ser clicado sem erro |

---

#### `tests/people.spec.ts` — Testes de Pessoas

Contém 6 testes, cada um **completamente independente dos outros** — cada teste que precisa de dados cria esses dados do zero antes de executar:

| Teste | O que verifica |
|---|---|
| link pessoas deve estar funcionando | O menu navega corretamente para a seção de Pessoas |
| cadastro de pessoas | É possível cadastrar uma nova pessoa com nome e data de nascimento |
| cadastro impedido para data de nasc invalida | O sistema bloqueia datas impossíveis (ex: ano 3921) |
| editar o nome de uma pessoa | Cria uma pessoa e em seguida edita o nome dela com sucesso |
| deletar um cadastro salvo | Cria uma pessoa e em seguida a exclui com confirmação |
| verificar navegação para segunda pag | A paginação da listagem funciona |

---

#### `tests/categories.spec.ts` — Testes de Categorias

Contém 4 testes:

| Teste | O que verifica |
|---|---|
| link categorias deve estar funcionando | O menu navega corretamente para Categorias |
| cadastrar uma nova categoria despesa | Cria categoria tipo Despesa e confirma que aparece na lista |
| cadastrar uma nova categoria receita | Cria categoria tipo Receita e confirma que aparece na lista |
| cadastrar uma nova categoria ambas | Cria categoria válida para Despesa e Receita e confirma na lista |

---

#### `tests/transactions.spec.ts` — Testes de Transações

Contém 5 testes, incluindo a verificação de uma **regra de negócio crítica**:

| Teste | O que verifica |
|---|---|
| link transacoes deve estar funcionando | O menu navega corretamente para Transações |
| despesa de um usuario maior de idade | Adulto pode registrar despesa normalmente |
| receita de um usuario maior de idade | Adulto pode registrar receita normalmente |
| despesa de um usuario menor de idade | Menor de idade pode registrar despesa normalmente |
| **receita negada para usuario menor de idade** | **O sistema impede menores de registrar receitas e exibe mensagem de erro** |

> O último teste é o mais importante: valida que o sistema aplica corretamente a regra de negócio que impede menores de 18 anos de registrar receitas.

---

#### `tests/reports.spec.ts` — Testes de Relatórios

Contém 1 teste:

| Teste | O que verifica |
|---|---|
| link relatorios deve estar funcionando | O menu navega até a página de Relatórios e o título "Totais por Pessoa" aparece |

---

### Pasta `tests/fixtures/` — Dados de exemplo

Fixtures são arquivos com dados prontos que os testes utilizam. Em vez de escrever nomes, datas e valores diretamente no código dos testes, esses dados ficam separados aqui — facilitando a manutenção e deixando os testes mais legíveis.

---

#### `tests/fixtures/users.json` — Dados de pessoas

Contém os dados usados nos testes de pessoas:

| Chave | Uso |
|---|---|
| **register** | Nome e data de nascimento para o teste de cadastro comum |
| **registerInvalidDate** | Nome e data inválida (ano 3921) para testar o bloqueio do sistema |
| **editExistingName** | Nome original, data de nascimento e novo nome para o teste de edição |
| **deletePerson** | Nome e data de nascimento da pessoa que será criada e logo deletada |

---

#### `tests/fixtures/categories.json` — Dados de categorias

Contém os dados usados nos testes de categorias:

| Chave | Uso |
|---|---|
| **newCategory** | Descrição e finalidade (Despesa) para o teste de nova categoria |
| **newCategoryRevenue** | Descrição e finalidade (Receita) para o teste de categoria de receita |
| **newCategoryBoth** | Descrição e finalidade (Ambas) para o teste de categoria mista |

---

#### `tests/fixtures/transactions.json` — Dados de transações

Contém os dados usados nos testes de transações:

| Chave | Uso |
|---|---|
| **happyPath** | Dados completos para o teste de despesa de adulto (João Silva) |
| **happyPath2** | Dados completos para o teste de receita de adulto (João Silva) |
| **expenseMinor** | Dados para o teste de despesa de menor de idade (aaa23) |
| **revenueMinor** | Dados para o teste de receita bloqueada de menor de idade (aaa23) |

Cada transação tem: descrição, valor, data, pessoa vinculada e categoria.

---

### Arquivo `playwright.config.ts` — Configurações gerais

Este arquivo define como o Playwright deve se comportar ao rodar os testes. As principais configurações são:

- **testDir** — diz ao Playwright onde encontrar os arquivos de teste (`./tests`)
- **baseURL** — o endereço da aplicação que será testada (`http://localhost:5173`)
- **headless: false** — faz os testes rodarem com o navegador visível na tela (ao rodar localmente)
- **reporter: 'html'** — após os testes, gera um relatório em formato de página web
- **retries** — na nuvem (CI), tenta executar um teste com falha até 2 vezes antes de marcá-lo como reprovado
- **projects** — define quais navegadores serão usados (atualmente apenas o Chrome/Chromium)

---

### Arquivo `.github/workflows/playwright.yml` — Execução automática na nuvem

Este arquivo é a "receita" que o GitHub Actions segue para rodar os testes automaticamente. Ele é acionado toda vez que alguém envia código para os branches `main` ou `master`.

O processo executado automaticamente é:

```
1. Baixa o código do repositório
2. Instala o Node.js (ambiente de execução do JavaScript)
3. Instala as dependências do projeto (npm ci)
4. Instala o navegador Chrome para testes (playwright install)
5. Executa todos os testes (playwright test)
6. Salva o relatório HTML por 30 dias, disponível para download
```

Se algum teste falhar, o GitHub marca a execução com erro e é possível baixar o relatório para investigar o problema.

---

### Arquivo `package.json` — Lista de dependências e comandos

Este arquivo é o "gerenciador" do projeto. Ele define:

- **Dependências** — quais ferramentas externas o projeto usa (`@playwright/test` e `@types/node`)
- **Scripts** — atalhos de comandos para usar no terminal:

| Comando | O que faz |
|---|---|
| `npm test` | Executa todos os testes sem mostrar o navegador |
| `npm run test:headed` | Executa os testes com o navegador visível na tela |
| `npm run test:ui` | Abre uma interface gráfica para rodar e inspecionar testes |
| `npm run report` | Abre o relatório da última execução no navegador |

---

## Como executar localmente

Pré-requisito: a aplicação Max deve estar rodando em `http://localhost:5173`.

```bash
npm install             # baixa e instala todas as dependências
npx playwright install  # baixa o navegador Chrome para testes

npm test                # executa todos os testes
npm run test:headed     # executa com o navegador visível
npm run test:ui         # abre a interface visual interativa
npm run report          # abre o relatório da última execução
```

---

## Resumo

Este projeto garante que as funcionalidades críticas da aplicação Minhas Finanças continuem funcionando corretamente a cada atualização do sistema, sem a necessidade de testes manuais repetitivos. Cada teste é independente: cria seus próprios dados, executa o cenário e encerra — sem depender de nenhum outro teste. A automação reduz o risco de erros chegarem aos usuários finais e aumenta a velocidade e segurança na entrega de novas funcionalidades.
