import { Page, Locator } from '@playwright/test' 

export class TransactionsPage { 
  readonly page: Page 
  readonly heading: Locator 
  readonly navLink: Locator 
  readonly addTransactionButton: Locator 
  readonly saveButton: Locator 
  readonly descriptionInput: Locator 
  readonly amountInput: Locator 
  readonly dateInput: Locator 
  readonly personSearchInput: Locator 
  readonly categorySearchInput: Locator 
  readonly typeSelect: Locator 
  readonly dialog: Locator 
  readonly underageIncomeError: Locator 

  constructor(page: Page) { 
    this.page = page 
    this.heading = page.locator('h1', { hasText: 'Transações' }) 
    this.navLink = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Transações' }) 
    this.addTransactionButton = page.locator('button', { hasText: 'Adicionar Transação' }) 
    this.saveButton = page.locator('button', { hasText: 'Salvar' }) 
    this.descriptionInput = page.getByPlaceholder('Digite a descrição') 
    this.amountInput = page.locator('input[name="valor"]') 
    this.dateInput = page.locator('input[name="data"]') 
    this.personSearchInput = page.getByPlaceholder('Pesquisar pessoas...') 
    this.categorySearchInput = page.getByPlaceholder('Pesquisar categorias...') 
    this.typeSelect = page.locator('#tipo') 
    this.dialog = page.getByRole('dialog') 
    this.underageIncomeError = page.getByText('Menores de 18 anos não podem registrar receitas.') 
  }

  async navigate() { 
    await this.page.goto('/transacoes') 
  }

  async clickNavLink() { 
    await this.navLink.click() 
  }

  async openAddTransactionDialog() { 
    await this.addTransactionButton.click() 
  }

  async fillDescription(description: string) { 
    await this.descriptionInput.fill(description) 
  }

  async fillAmount(amount: string) { 
    await this.page.getByRole('spinbutton').click() 
    await this.amountInput.fill(amount) 
  }

  async fillDate(date: string) { 
    await this.dateInput.fill(date) 
  }

  async selectPerson(name: string) { 
    await this.personSearchInput.fill(name) 
    await this.page.locator(`//div[text()="${name}"]`).click() 
  }

  async selectCategory(name: string) { 
    await this.categorySearchInput.fill(name) 
    await this.page.locator(`//div[text()="${name}"]`).click() 
  }

  async selectType(type: string) { 
    await this.typeSelect.selectOption({ label: type }) 
  }

  async save() { 
    await this.saveButton.click() 
  }

  getTransactionRow(description: string): Locator { 
    return this.page.locator(`//td[text()="${description}"]`) 
  }
}
