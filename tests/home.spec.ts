import { test, expect } from '@playwright/test' 
import { HomePage } from '../pages/HomePage' 

test('webapp deve estar online', async ({ page }) => { 
  const homePage = new HomePage(page) 
  await homePage.navigate() 
  await expect(page).toHaveTitle('web') 
})

test('dashboard deve estar online', async ({ page }) => { 
  const homePage = new HomePage(page) 
  await homePage.navigate() 
  await expect(homePage.welcomeMessage).toBeVisible() 
})

test('link ver todas deve estar funcionando', async ({ page }) => { 
  const homePage = new HomePage(page) 
  await homePage.navigate() 
  await homePage.clickViewAll() 
})
