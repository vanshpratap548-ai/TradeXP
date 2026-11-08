/* Phase 4: opt-in-by-login learning sync. Gracefully falls back to browser storage
   until Supabase migration has been applied; no service role key is used. */
(function(window){
  'use strict';
  const KEYS=['xp','streak','completed_lessons','completed_assessments','unlocked_modules','badges'];
  const ARRAY_KEYS=new Set(['completed_lessons','completed_assessments','unlocked_modules','badges']);
  const SNAPSHOT_PREFIX='tradexp:learning:v1:';
  const ACTIVE_OWNER='tradexp:learning:active-owner';
  const cleanArray=(v)=>Array.isArray(v)?[...new Set(v.filter(x=>typeof x==='string'))]:[];
  const readJSON=(k,fallback)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??fallback}catch{return fallback}};
  const getAuthId=()=>{const u=window.TradeXPAuth?.getCurrentUser?.();return u && !u.isDemo && u.id ? String(u.id):null};
  const getStorageOwner=()=>{const u=window.TradeXPAuth?.getCurrentUser?.();return u?.isDemo?'__demo__':(u?.id?String(u.id):'__guest__')};
  let currentId=null,loading=false,hydratedId=null;
  function snapshot(){
    return {
      completed_lessons:cleanArray(readJSON('completed_lessons',[])),
      completed_assessments:cleanArray(readJSON('completed_assessments',[])),
      unlocked_modules:cleanArray(readJSON('unlocked_modules',['stock_m1'])),
      badges:cleanArray(readJSON('badges',[])),
      xp:Math.max(0,Number(localStorage.getItem('xp'))||0),
      streak:Math.max(0,Number(localStorage.getItem('streak'))||0),
      last_lesson_id:localStorage.getItem('tradexp_last_lesson_id')||null
    };
  }
  function apply(state){
    if(!state)return;
    for(const key of KEYS){
      const value=ARRAY_KEYS.has(key)?JSON.stringify(cleanArray(state[key])):String(Number(state[key])||0);
      localStorage.setItem(key,value);
    }
    if(state.last_lesson_id)localStorage.setItem('tradexp_last_lesson_id',state.last_lesson_id);
    else localStorage.removeItem('tradexp_last_lesson_id');
  }
  function bootstrap(id){
    if(!id)return;
    const old=localStorage.getItem(ACTIVE_OWNER);
    if(old && old!==id)localStorage.setItem(SNAPSHOT_PREFIX+old,JSON.stringify(snapshot()));
    if(old!==id){
      const existing=readJSON(SNAPSHOT_PREFIX+id,null);
      if(existing)apply(existing);
      else if(old)apply({completed_lessons:[],completed_assessments:[],unlocked_modules:['stock_m1'],badges:[],xp:0,streak:0});
      // On the first authenticated session only, keep existing legacy browser progress.
      localStorage.setItem(ACTIVE_OWNER,id);
    }
    currentId=id;
  }
  bootstrap(getStorageOwner()); // isolate guest/demo/each account before UI scripts read storage
  let initialBootDone = false;
  setTimeout(() => { initialBootDone = true; }, 1500);

  window.addEventListener('tradexp:authchange',()=>{
    const nextOwner=getStorageOwner();
    if(nextOwner!==currentId){
      const wasGuest = currentId === '__guest__';
      bootstrap(nextOwner);
      window.dispatchEvent(new CustomEvent('tradexp:progress_synced', { detail: { owner: nextOwner } }));
      if (initialBootDone && !wasGuest) {
        window.location.reload();
      }
    }
  });
  function merge(local,remote){
    if(!remote)return local;
    const joined={};
    for(const k of ARRAY_KEYS)joined[k]=cleanArray([...(local[k]||[]),...(remote[k]||[])]);
    joined.xp=Math.max(Number(local.xp)||0,Number(remote.xp)||0);
    joined.streak=Math.max(Number(local.streak)||0,Number(remote.streak)||0);
    joined.last_lesson_id=local.last_lesson_id||remote.last_lesson_id||null;
    return joined;
  }
  function client(){return window.TradeXPSupabase?.getClient?.()||null}
  async function hydrate(){
    const id=getAuthId();
    if(!id||loading||hydratedId===id)return;
    loading=true;
    try{
      await window.TradeXPSupabase?.ready?.();
      const c=client();
      if(!c)return;
      const {data:userData,error:userError}=await c.auth.getUser();
      if(userError||userData?.user?.id!==id)return;
      const {data,error}=await c.from('tradexp_learning_state').select('*').eq('user_id',id).maybeSingle();
      if(error){console.warn('[TradeXP progress] Cloud sync not configured or temporarily unavailable. Browser progress is retained.');return;}
      hydratedId=id;
      if(!data)return;
      const before=snapshot(),combined=merge(before,data);
      const changed=KEYS.some(key=>ARRAY_KEYS.has(key)
        ? JSON.stringify(before[key])!==JSON.stringify(combined[key])
        : before[key]!==combined[key]) || before.last_lesson_id!==combined.last_lesson_id;
      if(changed){
        apply(combined);
        localStorage.setItem(SNAPSHOT_PREFIX+id,JSON.stringify(combined));
        // The legacy dashboard and lesson players read state once on load.
        window.location.reload();
      }
    }catch(_){console.warn('[TradeXP progress] Offline mode: progress stays in this browser.');}
    finally{loading=false;}
  }
  async function save(reason){
    const id=getAuthId();
    if(!id)return {saved:'browser-only'};
    bootstrap(id);
    const state=snapshot();
    localStorage.setItem(SNAPSHOT_PREFIX+id,JSON.stringify(state));
    try{
      await window.TradeXPSupabase?.ready?.();
      const c=client();
      if(!c)return {saved:'browser-only'};
      const {data:userData,error:userError}=await c.auth.getUser();
      if(userError||userData?.user?.id!==id)return {saved:'browser-only'};
      const {error}=await c.from('tradexp_learning_state').upsert({
        user_id:id,...state,updated_at:new Date().toISOString()
      },{onConflict:'user_id'});
      if(error){console.warn('[TradeXP progress] Cloud save failed; retained locally.');return {saved:'browser-only'}}
      return {saved:'cloud'};
    }catch(_){return {saved:'browser-only'}}
  }
  function recordLesson(id){if(id)localStorage.setItem('tradexp_last_lesson_id',id);return save('lesson');}
  function recordAssessment(){return save('assessment');}
  window.TradeXPProgress={snapshot,merge,hydrate,save,recordLesson,recordAssessment};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{hydrate();},{once:true});
  else hydrate();
  window.addEventListener('tradexp:supabase_ready',()=>hydrate());
})(window);