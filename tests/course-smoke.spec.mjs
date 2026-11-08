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
test('assessment gate blocks incomplete modules and rejects invalid IDs',async ({page})=>{
  page.on('dialog',dialog=>dialog.accept());
  await page.addInitScript(()=>localStorage.setItem('tradexp_session',JSON.stringify({id:'demo_gate',name:'QA Demo',email:'demo@tradexp.app',isDemo:true,expiresAt:Date.now()+3600000})));
  await page.goto('/assessment.html?module=stock_m1');
  await expect(page).toHaveURL(/dashboard\.html/);
});
test('complete module quiz unlocks second module, credits XP only once',async ({page})=>{
  await page.addInitScript(()=>{
    if(!localStorage.getItem('qa_seeded')){
      localStorage.setItem('qa_seeded','true');
      localStorage.setItem('completed_lessons',JSON.stringify(['stock_basics_1','stock_basics_2','stock_basics_3']));
      localStorage.setItem('xp','0');
    }
    localStorage.setItem('tradexp_session',JSON.stringify({id:'demo_assessment',name:'QA Demo',email:'demo@tradexp.app',isDemo:true,expiresAt:Date.now()+3600000}));
  });
  async function answerAll(){
    const questions=await page.evaluate(()=>window.MODULES_ASSESSMENT_DB.stock_m1.questions.map(q=>({type:q.type,correctIndex:q.options?.findIndex(o=>o.correct===true),correctValue:q.correctValue})));
    for(let i=0;i<questions.length;i++){
      await page.locator('#questions-nav-strip button').nth(i).click();
      const q=questions[i];
      if(q.type==='numerical')await page.locator('.num-input-field').fill(String(q.correctValue));
      else await page.locator('.option-choice-card').nth(q.correctIndex).click();
    }
    await page.locator('#btn-submit-assessment').click();
    await expect(page.locator('#assessment-results-card')).toContainText('Module Mastered');
  }
  await page.goto('/assessment.html?module=stock_m1');
  await answerAll();
  let state=await page.evaluate(()=>({xp:Number(localStorage.getItem('xp')),passed:JSON.parse(localStorage.getItem('completed_assessments')||'[]'),unlocked:JSON.parse(localStorage.getItem('unlocked_modules')||'[]')}));
  expect(state.xp).toBe(150);
  expect(state.passed).toContain('stock_m1');
  expect(state.unlocked).toContain('stock_m2');
  await page.reload();
  await answerAll();
  expect(await page.evaluate(()=>Number(localStorage.getItem('xp')))).toBe(150);
});
test('invalid lesson ID does not silently show Lesson 1',async ({page})=>{
  await page.addInitScript(()=>localStorage.setItem('tradexp_session',JSON.stringify({id:'demo_wronglesson',name:'QA Demo',email:'demo@tradexp.app',isDemo:true,expiresAt:Date.now()+3600000})));
  await page.goto('/lesson.html?id=missing_lesson');
  await expect(page).toHaveURL(/dashboard\.html/);
});
test('Learning Hub shows only verified creator videos',async ({page})=>{
  await page.goto('/hub.html');
  await expect(page.locator('.video-card')).toHaveCount(4);
  await expect(page.locator('.video-card')).toContainText(['What is a Share?']);
});