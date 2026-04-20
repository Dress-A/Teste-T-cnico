import { test, expect } from '@playwright/test' 
import { TransactionsPage } from '../pages/TransactionsPage' 
import data from './fixtures/transactions.json' 

test('link transacoes deve estar funcionando', async ({ page }) => { 
  const transactionsPage = new TransactionsPage(page) 
  await page.goto('/') 
  await transactionsPage.clickNavLink() 
  await expect(transactionsPage.heading).toBeVisible() 
})

test('despesa de um usuario maior de idade', async ({ page }) => { 
  const transactionsPage = new TransactionsPage(page) 
  const { description, amount, date, personSelect, categorySelect } = data.happyPath 

  await transactionsPage.navigate() 
  await transactionsPage.openAddTransactionDialog() 
  await expect(transactionsPage.dialog).toBeVisible() 
  await transactionsPage.fillDescription(description) 
  await transactionsPage.fillAmount(amount) 
  await transactionsPage.fillDate(date) 
  await transactionsPage.selectPerson(personSelect) 
  await transactionsPage.selectCategory(categorySelect) 
  await transactionsPage.save() 
  await page.reload() 
  await expect(transactionsPage.getTransactionRow(description)).toBeVisible() 
})

test('receita de um usuario maior de idade', async ({ page }) => { 
  const transactionsPage = new TransactionsPage(page) 
  const { description, amount, date, personSelect, categorySelect } = data.happyPath2 

  await transactionsPage.navigate() 
  await transactionsPage.openAddTransactionDialog() 
  await expect(transactionsPage.dialog).toBeVisible() 
  await transactionsPage.fillDescription(description) 
  await transactionsPage.fillAmount(amount) 
  await transactionsPage.fillDate(date) 
  await transactionsPage.selectType('Receita') 
  await transactionsPage.selectPerson(personSelect) 
  await transactionsPage.selectCategory(categorySelect) 
  await transactionsPage.save() 
  await page.reload() 
  await expect(transactionsPage.getTransactionRow(description)).toBeVisible() 
})

test('despesa de um usuario menor de idade', async ({ page }) => { 
  const transactionsPage = new TransactionsPage(page) 
  const { description, amount, date, personSelect, categorySelect } = data.expenseMinor 

  await transactionsPage.navigate() 
  await transactionsPage.openAddTransactionDialog() 
  await expect(transactionsPage.dialog).toBeVisible() 
  await transactionsPage.fillDescription(description) 
  await transactionsPage.fillAmount(amount) 
  await transactionsPage.fillDate(date) 
  await transactionsPage.selectPerson(personSelect) 
  await transactionsPage.selectCategory(categorySelect) 
  await transactionsPage.save() 
  await page.reload() 
  await expect(transactionsPage.getTransactionRow(description)).toBeVisible() 
})

test('receita negada para usuario menor de idade', async ({ page }) => { 
  const transactionsPage = new TransactionsPage(page) 
  const { description, amount, date, personSelect, categorySelect } = data.revenueMinor 

  await transactionsPage.navigate() 
  await transactionsPage.openAddTransactionDialog() 
  await expect(transactionsPage.dialog).toBeVisible() 
  await transactionsPage.fillDescription(description) 
  await transactionsPage.fillAmount(amount) 
  await transactionsPage.fillDate(date) 
  await transactionsPage.selectType('Receita') 
  await transactionsPage.selectPerson(personSelect) 
  await transactionsPage.selectCategory(categorySelect) 
  await transactionsPage.save() 
  await expect(transactionsPage.underageIncomeError).toBeVisible() 
})
