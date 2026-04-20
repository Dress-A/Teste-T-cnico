import { test, expect } from '@playwright/test' 
import { CategoriesPage } from '../pages/CategoriesPage' 
import data from './fixtures/categories.json' 

test('link categorias deve estar funcionando', async ({ page }) => { 
  const categoriesPage = new CategoriesPage(page) 
  await page.goto('/') 
  await categoriesPage.clickNavLink() 
  await expect(categoriesPage.heading).toBeVisible() 
})

test('cadastrar uma nova categoria despesa', async ({ page }) => { 
  const categoriesPage = new CategoriesPage(page) 
  const { description } = data.newCategory 

  await categoriesPage.navigate() 
  await categoriesPage.openAddCategoryDialog() 
  await expect(categoriesPage.dialog).toBeVisible() 
  await categoriesPage.fillDescription(description) 
  await categoriesPage.save() 
  await page.reload() 
  await expect(categoriesPage.getCategoryText(description)).toBeVisible() 
})

test('cadastrar uma nova categoria receita', async ({ page }) => { 
  const categoriesPage = new CategoriesPage(page) 
  const { description, purpose } = data.newCategoryRevenue 

  await categoriesPage.navigate() 
  await categoriesPage.openAddCategoryDialog() 
  await expect(categoriesPage.dialog).toBeVisible() 
  await categoriesPage.fillDescription(description) 
  await categoriesPage.selectPurpose(purpose) 
  await categoriesPage.save() 
  await page.reload() 
  await expect(categoriesPage.getCategoryText(description)).toBeVisible() 
})

test('cadastrar uma nova categoria ambas', async ({ page }) => { 
  const categoriesPage = new CategoriesPage(page) 
  const { description, purpose } = data.newCategoryBoth 

  await categoriesPage.navigate() 
  await categoriesPage.openAddCategoryDialog() 
  await expect(categoriesPage.dialog).toBeVisible() 
  await categoriesPage.fillDescription(description) 
  await categoriesPage.selectPurpose(purpose) 
  await categoriesPage.save() 
  await page.reload() 
  await expect(categoriesPage.getCategoryText(description)).toBeVisible() 
})
