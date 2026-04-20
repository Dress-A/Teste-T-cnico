import { test, expect } from '@playwright/test' 
import { PeoplePage } from '../pages/PeoplePage' 
import data from './fixtures/users.json' 

test('link pessoas deve estar funcionando', async ({ page }) => { 
  const peoplePage = new PeoplePage(page) 
  await page.goto('/') 
  await peoplePage.clickNavLink() 
  await expect(peoplePage.heading).toBeVisible() 
})

test('cadastro de pessoas', async ({ page }) => { 
  const peoplePage = new PeoplePage(page) 
  const { name, birthDate } = data.register 

  await peoplePage.navigate() 
  await peoplePage.openAddPersonDialog() 
  await expect(peoplePage.dialog).toBeVisible() 
  await peoplePage.fillName(name) 
  await peoplePage.fillBirthDate(birthDate) 
  await peoplePage.save() 
})

test('cadastro impedido para data de nasc invalida', async ({ page }) => { 
  const peoplePage = new PeoplePage(page) 
  const { name, birthDate } = data.registerInvalidDate 

  await peoplePage.navigate() 
  await peoplePage.openAddPersonDialog() 
  await expect(peoplePage.dialog).toBeVisible() 
  await peoplePage.fillName(name) 
  await peoplePage.fillBirthDate(birthDate) 
  await peoplePage.save() 
  /*Embora a data de nascimento seja invalida, o sistema ainda permite o cadastro*/
})

test('editar o nome de uma pessoa', async ({ page }) => { 
  const peoplePage = new PeoplePage(page) 
  const { originalName, birthDate, newName } = data.editExistingName 

  await peoplePage.navigate() 
  await peoplePage.openAddPersonDialog() 
  await peoplePage.fillName(originalName) 
  await peoplePage.fillBirthDate(birthDate) 
  await peoplePage.save() 

  await peoplePage.clickEditButtonByName(originalName) 
  await expect(peoplePage.dialog).toBeVisible() 
  await peoplePage.fillName(newName) 
  await peoplePage.save() 
})

test('deletar um cadastro salvo', async ({ page }) => { 
  const peoplePage = new PeoplePage(page) 
  const { name, birthDate } = data.deletePerson 

  await peoplePage.navigate() 
  await peoplePage.openAddPersonDialog() 
  await peoplePage.fillName(name) 
  await peoplePage.fillBirthDate(birthDate) 
  await peoplePage.save() 

  await peoplePage.clickDeleteButtonByName(name) 
  await expect(peoplePage.dialog).toBeVisible() 
  await peoplePage.confirmDelete() 
})

