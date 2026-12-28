import{json,clean,rateOk}from'./_lib.js';
const ALLOWED=new Set(['fajr','dhuhr','asr','maghrib','isha','jamaath','taraweeh','fasting','quran','dhikr','charity','dua','kindness','parents']);
export async function onRequestPost({request,env}){
 if(!rateOk(request))return json({error:'Too many requests'},429);
 const b=await request.json().catch(()=>({}));
 const pid=clean(b.participantId,30),date=clean(b.date,10);
 if(!pid||!/^\d{4}-\d{2}-\d{2}$/.test(date))return json({error:'Invalid check-in'},400);
 const p=await env.DB.prepare('SELECT id,category FROM participants WHERE id=?').bind(pid).first();
 if(!p)return json({error:'Participant not found'},404);
 const tasks=Array.isArray(b.tasks)?b.tasks.filter(t=>ALLOWED.has(t)).slice(0,20):[];
 const points=Math.max(0,Math.min(300,Number(b.points)||0));
 const excused=b.excused&&p.category==='women'?1:0;
 await env.DB.prepare(`INSERT INTO checkins(participant_id,date,tasks,quran_pages,dhikr_count,excused,points,created_at)
  VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(participant_id,date) DO UPDATE SET tasks=excluded.tasks,quran_pages=excluded.quran_pages,dhikr_count=excluded.dhikr_count,excused=excluded.excused,points=excluded.points`)
  .bind(pid,date,JSON.stringify(tasks),Math.min(604,Math.max(0,Number(b.quranPages)||0)),Math.min(10000,Math.max(0,Number(b.dhikrCount)||0)),excused,points,new Date().toISOString()).run();
 const total=await env.DB.prepare('SELECT COALESCE(SUM(points),0) AS points FROM checkins WHERE participant_id=?').bind(pid).first();
 return json({ok:true,totalPoints:total.points});}
