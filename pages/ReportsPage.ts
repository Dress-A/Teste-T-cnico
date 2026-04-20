import { Page, Locator } from '@playwright/test' 

export class ReportsPage { 
  readonly page: Page 
  readonly heading: Locator 
  readonly navLink: Locator 

  constructor(page: Page) { 
    this.page = page 
    this.heading = page.locator('h1', { hasText: 'Totais por Pessoa' }) 
    this.navLink = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Relatórios' }) 
  }

  async navigate() { 
    await this.page.goto('/') 
  }

  async clickNavLink() { 
    await this.navLink.click() 
  }
}
