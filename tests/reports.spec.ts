import { test, expect } from '@playwright/test' 
import { ReportsPage } from '../pages/ReportsPage' 

test('link relatorios deve estar funcionando', async ({ page }) => { 
  const reportsPage = new ReportsPage(page) 
  await reportsPage.navigate() 
  await reportsPage.clickNavLink() 
  await expect(reportsPage.heading).toBeVisible() 
})
