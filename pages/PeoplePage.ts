import { Page, Locator } from '@playwright/test' 

export class PeoplePage { 
  readonly page: Page 
  readonly heading: Locator 
  readonly navLink: Locator 
  readonly addPersonButton: Locator 
  readonly saveButton: Locator 
  readonly confirmButton: Locator 
  readonly nameInput: Locator 
  readonly birthDateInput: Locator 
  readonly dialog: Locator 

  constructor(page: Page) { 
    this.page = page 
    this.heading = page.locator('h1', { hasText: 'Pessoas' }) 
    this.navLink = page.locator('a', { hasText: 'Pessoas' }) 
    this.addPersonButton = page.locator('button', { hasText: 'Adicionar Pessoa' }) 
    this.saveButton = page.locator('button', { hasText: 'Salvar' })
    this.confirmButton = page.locator('button', { hasText: 'Confirmar' })
    this.nameInput = page.getByPlaceholder('Digite o nome') 
    this.birthDateInput = page.locator('input[name="dataNascimento"]') 
    this.dialog = page.getByRole('dialog') 
  }

  async navigate() { // 
    await this.page.goto('/pessoas') 
  }

  async clickNavLink() {
    await this.navLink.click() 
  }

  async openAddPersonDialog() { 
    await this.addPersonButton.click() 
  }

  async fillName(name: string) { 
    await this.nameInput.fill(name) 
  }

  async fillBirthDate(date: string) { 
    await this.birthDateInput.fill(date) 
  }

  async save() { 
    await this.saveButton.click() 
  }

  async clickEditButton(personId: string) { 
    await this.page.getByRole('button', { name: `Editar ${personId}` }).click() // 
  }

  async clickEditButtonByName(name: string) { 
    await this.page.locator('tr', { hasText: name }).locator('button', { hasText: 'Editar' }).click() 
  }

  async clickDeleteButton(personId: string) { 
    await this.page.getByRole('button', { name: `Deletar ${personId}` }).click() 
  }

  async clickDeleteButtonByName(name: string) { 
    await this.page.locator('tr', { hasText: name }).locator('button', { hasText: 'Deletar' }).click() 
  }

  async confirmDelete() { 
    await this.confirmButton.click() 
  }

}
