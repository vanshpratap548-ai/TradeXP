import {test,expect} from '@playwright/test';
test.beforeEach(async ({page})=>{
  await page.route('https://cdn.jsdelivr.net/**',route=>route.abort());
  await page.route('**/api/auth-config*',route=>route.fulfill({status:200,contentType:route.request().url().includes('format=js')?'text/javascript':'application/json',body:route.request().url().includes('format=js')?'window.TRADEXP_CONFIG={};':'{}'}));
});
test('five interactive islands and per-module lesson cards',async ({page})=>{
  await page.goto('/course-journey.html');
  await expect(page.locator('.journey-island')).toHaveCount(5);
  await expect(page.locator('.module-lesson')).toHaveCount(3);
  await expect(page.locator('#journey-percent')).toHaveText('0% complete');
  await page.locator('.journey-island').nth(1).click();
  await expect(page.locator('.locked-explainer')).toContainText('Pass the previous chapter');
});
test('unlocking first module lets user explore second island',async ({page})=>{
  await page.addInitScript(()=>localStorage.setItem('completed_assessments',JSON.stringify(['stock_m1'])));
  await page.goto('/course-journey.html');
  await page.locator('.journey-island').nth(1).click();
  await expect(page.locator('.journey-details')).toContainText('Market Ecosystem');
  await expect(page.locator('.journey-cta')).toContainText('Start / Continue Lesson');
});
test('first lesson includes videos and working ownership lab',async ({page})=>{
  await page.addInitScript(()=>localStorage.setItem('tradexp_session',JSON.stringify({id:'demo_smoke',name:'Demo Trader',email:'demo@tradexp.app',isDemo:true,expiresAt:Date.now()+3600000})));
  await page.goto('/lesson.html?id=stock_basics_1');
  await expect(page.locator('#lesson-enrichment')).toBeVisible();
  await page.locator('button[data-tab="watch"]').click();
  await expect(page.locator('.enrich-video')).toHaveCount(2);
  await page.locator('button[data-tab="practice"]').click();
  await page.locator('#ownership-shares').evaluate(el=>{el.value='250';el.dispatchEvent(new Event('input',{bubbles:true}));});
  await expect(page.locator('#ownership-percent')).toHaveText('2.50%');
  await page.locator('.ownership-answer[data-correct="true"]').click();
  await expect(page.locator('#ownership-feedback')).toContainText('Correct');
});
test('mobile learning map uses compact layout without horizontal overflow',async ({page})=>{
  await page.setViewportSize({width:375,height:812});
  await page.goto('/course-journey.html');
  await expect(page.locator('.journey-island')).toHaveCount(5);
  const overscroll=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
  expect(overscroll).toBeLessThanOrEqual(2);
});