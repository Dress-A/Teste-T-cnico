import { Page, Locator } from '@playwright/test' 

export class HomePage { 
  readonly page: Page 
  readonly welcomeMessage: Locator 
  readonly viewAllLink: Locator 

  constructor(page: Page) { 
    this.page = page 
    this.welcomeMessage = page.getByText('Bem-vindo!') 
    this.viewAllLink = page.locator('a', { hasText: 'Ver Todas' }) 
  }

  async navigate() { 
    await this.page.goto('/') 
  }

  async clickViewAll() { 
    await this.viewAllLink.click() 
  }
}
