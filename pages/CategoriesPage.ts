import { Page, Locator } from '@playwright/test' 

export class CategoriesPage { 
  readonly page: Page 
  readonly heading: Locator 
  readonly navLink: Locator 
  readonly addCategoryButton: Locator 
  readonly saveButton: Locator 
  readonly descriptionInput: Locator 
  readonly purposeSelect: Locator 
  readonly dialog: Locator 

  constructor(page: Page) { 
    this.page = page 
    this.heading = page.locator('h1', { hasText: 'Categorias' }) 
    this.navLink = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Categorias' }) 
    this.addCategoryButton = page.locator('button', { hasText: 'Adicionar Categoria' }) 
    this.saveButton = page.locator('button', { hasText: 'Salvar' }) 
    this.descriptionInput = page.getByPlaceholder('Digite a descrição') 
    this.purposeSelect = page.locator('#finalidade') 
    this.dialog = page.getByRole('dialog') 
  }

  async navigate() { 
    await this.page.goto('/categorias') 
  }

  async clickNavLink() { 
    await this.navLink.click() 
  }

  async openAddCategoryDialog() { 
    await this.addCategoryButton.click()
  }

  async fillDescription(description: string) { 
    await this.descriptionInput.fill(description) 
  }

  async selectPurpose(purpose: string) { 
    await this.purposeSelect.selectOption({ label: purpose }) 
  }

  async save() { 
    await this.saveButton.click() 
  }

  getCategoryText(name: string): Locator { 
    return this.page.getByText(name) 
  }
}
