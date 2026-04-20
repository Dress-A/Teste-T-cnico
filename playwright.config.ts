import { defineConfig, devices } from '@playwright/test' // Importa as funções de configuração e os perfis de dispositivos do Playwright

export default defineConfig({ // Exporta as configurações para que o Playwright as leia ao ser executado
  testDir: './tests', // Define a pasta onde estão os arquivos de teste (pasta "tests")
  fullyParallel: true, // Permite que múltiplos testes rodem ao mesmo tempo, tornando a execução mais rápida
  forbidOnly: !!process.env.CI, // No ambiente de CI (nuvem), impede que testes marcados como ".only" passem — evita esquecer um teste isolado no código
  retries: process.env.CI ? 2 : 0, // No CI tenta até 2 vezes um teste que falhou antes de marcá-lo como reprovado; localmente não tenta de novo
  workers: process.env.CI ? 1 : undefined, // No CI executa um teste de cada vez (mais estável); localmente usa o máximo de núcleos disponíveis
  reporter: 'html', // Gera um relatório em formato de página HTML após cada execução

  use: { // Configurações aplicadas a todos os testes
    trace: 'on-first-retry', // Grava um rastreamento detalhado das ações do navegador apenas quando um teste é tentado novamente após falha
    headless: false, // Exibe o navegador na tela durante a execução (false = visível; true = invisível)
    baseURL: 'http://localhost:5173' // Define o endereço base da aplicação — todo "page.goto('/')" usa este endereço como prefixo
  },

  projects: [ // Lista de navegadores nos quais os testes serão executados
    {
      name: 'chromium', // Nome do projeto (usado nos relatórios)
      use: { ...devices['Desktop Chrome'] }, // Usa o perfil de Desktop Chrome (resolução, user-agent, etc.)
    },
  ],
})
