/* TradeXP course-select scene. No external WebGL bundle; CSS 3D is mobile-friendly. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const course = (window.COURSES_DB || []).find(c => c.id === 'stock_fundamentals');
  if (!course || !$('journey-islands')) return;
  const readArray = (key) => { try { const a=JSON.parse(localStorage.getItem(key)); return Array.isArray(a)?a:[]; } catch {return [];} };
  const finished=readArray('completed_lessons'), passed=readArray('completed_assessments');
  const allLessons=course.modules.flatMap(m=>m.lessons), completedCount=allLessons.filter(l=>finished.includes(l.id)).length;
  const progress=allLessons.length ? Math.round(completedCount/allLessons.length*100):0;
  $('journey-count').textContent=`${completedCount} / ${allLessons.length} lessons`;
  $('journey-progress').style.width=progress+'%';
  $('journey-percent').textContent=progress+'% complete';
  $('journey-xp').textContent='⭐ '+(Number(localStorage.getItem('xp'))||0)+' XP';
  $('journey-streak').textContent='🔥 '+(Number(localStorage.getItem('streak'))||0)+' days';
  const symbols=['🏛️','📈','📊','💎','🌱'];
  const subtitles=['Shares & Ownership','Market Ecosystem','Charts & Orders','Corporate Actions','Smart Investing'];
  const positions=[[4,42],[23,21],[42,40],[61,17],[78,30]];
  const map=$('journey-islands'), details=$('journey-details');
  const isUnlocked=(index)=>index===0 || passed.includes(course.modules[index-1].id);
  const getNext=(index)=>course.modules[index].lessons.find((l,i,a)=> !finished.includes(l.id) && (i===0 || finished.includes(a[i-1].id)));
  const stageBtns=[];
  function show(index){
    const mod=course.modules[index], unlocked=isUnlocked(index), done=mod.lessons.filter(l=>finished.includes(l.id)).length, complete=passed.includes(mod.id);
    stageBtns.forEach((b,i)=>b.classList.toggle('selected',i===index));
    const next=getNext(index);
    const items=mod.lessons.map((lesson,i)=>{
      const finishedLesson=finished.includes(lesson.id), available=unlocked && (i===0 || finished.includes(mod.lessons[i-1].id));
      const status=finishedLesson?'✓':available?'▶':'🔒';
      const label=`${index+1}.${i+1} ${lesson.title}`;
      return available ? `<a class="module-lesson ${finishedLesson?'done':''}" href="lesson.html?id=${encodeURIComponent(lesson.id)}"><span>${status}</span> ${label}<small>${lesson.duration}</small></a>`:
      `<div class="module-lesson disabled"><span>${status}</span> ${label}<small>Locked</small></div>`;
    }).join('');
    const allFinished=done===mod.lessons.length;
    const exam=allFinished && unlocked ? `<a class="journey-cta secondary" href="assessment.html?module=${encodeURIComponent(mod.id)}">${complete?'Review assessment':'Take module quiz'} →</a>` : `<p class="note">Complete all 3 lessons to unlock the module assessment.</p>`;
    details.innerHTML=`<span class="eyebrow">CHAPTER ${index+1} · ${unlocked?'EXPLORE':'LOCKED'}</span>
      <div class="detail-icon" aria-hidden="true">${symbols[index]}</div>
      <h2>${mod.title}</h2><p>${mod.description}</p>
      <div class="detail-progress"><span>${done} / ${mod.lessons.length} lessons finished</span><strong>${Math.round(done/mod.lessons.length*100)}%</strong></div>
      <div class="progress-track"><span style="width:${done/mod.lessons.length*100}%"></span></div>
      <h3>YOUR LESSONS</h3><div class="journey-lessons">${items}</div>
      ${unlocked ? (next ? `<a class="journey-cta" href="lesson.html?id=${encodeURIComponent(next.id)}">▶ Start / Continue Lesson →</a>` : exam) : '<p class="locked-explainer">🔒 Pass the previous chapter assessment to enter this island.</p>'}
      <p class="note">Practice safely · No real-money trading</p>`;
  }
  course.modules.forEach((mod,i)=>{
    const b=document.createElement('button'); b.type='button'; b.className='journey-island'+(isUnlocked(i)?'':' is-locked');
    b.style.setProperty('--x',positions[i][0]+'%');b.style.setProperty('--y',positions[i][1]+'%');
    const done=mod.lessons.filter(l=>finished.includes(l.id)).length;
    b.setAttribute('aria-label',`Chapter ${i+1}: ${mod.title}, ${done} of 3 lessons ${isUnlocked(i)?'available':'locked'}`);
    b.innerHTML=`<span class="island-number">${i+1}</span><span class="island-scenery" aria-hidden="true">${symbols[i]}</span><span class="island-name">${subtitles[i]}</span><small>${isUnlocked(i) ? done+'/3 lessons' : '🔒 Locked'}</small>`;
    b.addEventListener('click',()=>show(i));
    b.addEventListener('pointermove',e=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=b.getBoundingClientRect();b.style.setProperty('--tilt-x',((e.clientY-r.top)/r.height-.5)*-9+'deg');b.style.setProperty('--tilt-y',((e.clientX-r.left)/r.width-.5)*9+'deg')});
    b.addEventListener('pointerleave',()=>{b.style.setProperty('--tilt-x','0deg');b.style.setProperty('--tilt-y','0deg')});
    stageBtns.push(b);map.appendChild(b);
  });
  const firstAvailable=course.modules.findIndex((m,i)=>isUnlocked(i)&&!passed.includes(m.id));
  show(firstAvailable<0?4:firstAvailable);
  window.addEventListener('tradexp:progress-updated',()=>window.location.reload(),{once:true});
})();