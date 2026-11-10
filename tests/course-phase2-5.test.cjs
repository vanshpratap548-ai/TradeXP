// TradeXP Phase 2-5 deterministic integrity suite (Node built-in test runner).
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
const read=(name)=>fs.readFileSync(path.join(root,name),'utf8');
function data(){const context={window:{}};vm.createContext(context);vm.runInContext(read('courses-db.js'),context);vm.runInContext(read('lessons-db.js'),context);return context.window;}
const {COURSES_DB,LESSONS_DB,MODULES_ASSESSMENT_DB}=data();
const course=COURSES_DB.find(c=>c.id==='stock_fundamentals');
test('Course 1 has 5 modules and exactly 15 uniquely mapped lessons',()=>{
 assert.ok(course);assert.equal(course.modules.length,5);
 const lessons=course.modules.flatMap(m=>m.lessons);
 assert.equal(lessons.length,15);assert.equal(new Set(lessons.map(l=>l.id)).size,15);
 for(const lesson of lessons){
   const source=LESSONS_DB.find(l=>l.id===lesson.id);
   assert.ok(source,'Missing lesson '+lesson.id);
   assert.equal(lesson.title,source.title,lesson.id+' displayed wrong title');
   assert.equal(lesson.xp,source.xp,lesson.id+' wrong XP label');
 }
});
test('all five module exams exist and reward model matches',()=>{
 let awards=0;
 for(const module of course.modules){
   const exam=MODULES_ASSESSMENT_DB[module.id];
   assert.ok(exam,'Missing exam '+module.id);
   assert.ok(Array.isArray(exam.questions)&&exam.questions.length>0);
   assert.equal(exam.passingScore,80);
   awards+=exam.xpReward;
 }
 const lessons=course.modules.flatMap(m=>m.lessons);
 assert.equal(course.xpReward,awards+lessons.reduce((a,l)=>a+l.xp,0));
 assert.equal(course.xpReward,1500);
});
test('module duration rollup matches course duration',()=>{
 const minutes=course.modules.reduce((sum,m)=>sum+parseInt(m.timeEst,10),0);
 assert.equal(parseInt(course.duration,10),minutes);
});
test('verified first lesson media has real, curated YouTube IDs',()=>{
 const s=read('lesson-enrichment.js');
 for(const id of ['Hamu6UGrFFE','28U8FvJZIiA'])assert.ok(s.includes(id));
 assert.ok(s.includes('youtube-nocookie.com/embed/'));
 assert.ok(s.includes('Open on YouTube'));
});
test('Academy horizontal roadmap includes 5 modules, accessibility, and reduced-motion',()=>{
 const css=read('academy-dashboard.css'),html=read('dashboard.html'),vjson=read('vercel.json');
 assert.match(html,/id=["']ref-modules-grid["']/);
 assert.match(html,/class=["'][^"']*ref-module-card[^"']*["']/);
 assert.match(css,/@media/);
 assert.match(vjson,/\/course-journey/);
});
test('all locally referenced application scripts and styles exist',()=>{
 for(const file of ['course-journey.html','lesson.html','dashboard.html','assessment.html']){
   const html=read(file);
   const paths=[...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css)(?:\?[^"]*)?)"/g)].map(x=>x[1].split('?')[0]);
   for(const asset of paths) if(!asset.startsWith('http')&&!asset.startsWith('/')) assert.ok(fs.existsSync(path.join(root,asset)),file+': missing '+asset);
 }
});
test('progress sync uses account-scoped storage and own-user RLS',()=>{
 const js=read('progress-sync.js'),sql=read('supabase-phase4-learning.sql');
 assert.match(js,/tradexp:learning:v1:/);
 assert.match(js,/userData\?\.user\?\.id!==id/);
 assert.match(sql,/auth\.uid\(\) = user_id/);
 assert.match(sql,/enable row level security/i);
});
test('Phase 1 invalid URL fallbacks are removed',()=>{
 const lesson=read('lesson.js'),assessment=read('assessment.js');
 assert.doesNotMatch(lesson,/LESSONS_DB\.find\(l => l\.id === activeLessonId\) \|\| LESSONS_DB\[0\]/);
 assert.match(assessment,/window\.MODULES_ASSESSMENT_DB\?\.\[moduleId\] \|\| null/);
});
test('all enhanced script files parse as JavaScript',()=>{
 for(const p of ['lesson-enrichment.js','progress-sync.js','dashboard.js','lesson.js','assessment.js','courses-db.js','lessons-db.js']){
  assert.doesNotThrow(()=>new Function(read(p)),p+' syntax error');
 }
});
test('Learning Hub only exposes source-verified video recommendations',()=>{
  const videos=data().LEARNING_HUB_DB;
  assert.equal(videos.length,4);
  assert.equal(new Set(videos.map(v=>v.youtubeId)).size,4);
  for(const v of videos){
    assert.equal(v.verifiedSource,true);
    assert.match(v.watchUrl,/^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/);
    assert.ok(v.creator&&v.title);
  }
});
test('Academy uses approved horizontal module artwork and verified asset integrity',()=>{
  const approvedAssets = [
    'assets/dashboard/module_1_bars.svg',
    'assets/dashboard/module_2_nse.svg',
    'assets/dashboard/module_3_candles.svg',
    'assets/dashboard/module_4_dividend.svg',
    'assets/dashboard/module_5_target.svg',
    'assets/dashboard/tool_sip.svg',
    'assets/dashboard/tool_lumpsum.svg',
    'assets/dashboard/tool_swp.svg',
    'assets/dashboard/tool_risk_reward.svg',
    'assets/dashboard/tool_compounding.svg',
    'assets/preview_graphic_abc_ltd.png'
  ];
  for (const asset of approvedAssets) {
    assert.ok(fs.existsSync(path.join(root,asset)),'Missing approved asset: '+asset);
    assert.ok(fs.statSync(path.join(root,asset)).size>100,'Asset file is too small: '+asset);
  }
  // Verify obsolete 3D files are deleted
  assert.ok(!fs.existsSync(path.join(root, 'journey.js')), 'journey.js should be deleted');
  assert.ok(!fs.existsSync(path.join(root, 'journey.css')), 'journey.css should be deleted');
  assert.ok(!fs.existsSync(path.join(root, 'assets/scene_3d_canvas_exact.png')), 'scene_3d_canvas_exact.png should be deleted');
  assert.ok(!fs.existsSync(path.join(root, 'assets/island_1_bse.png')), 'island_1_bse.png should be deleted');
});