import{json}from'./_lib.js';
export async function onRequestGet({env}){
 const today=new Date().toISOString().slice(0,10);
 const p=await env.DB.prepare('SELECT COUNT(*) AS n FROM participants').first();
 const t=await env.DB.prepare('SELECT COUNT(*) AS n FROM checkins WHERE date=?').bind(today).first();
 const pts=await env.DB.prepare('SELECT COALESCE(SUM(points),0) AS n FROM checkins').first();
 const {results:bySection}=await env.DB.prepare('SELECT category,COUNT(*) AS n FROM participants GROUP BY category').all();
 return json({participants:p.n,today:t.n,points:pts.n,bySection});}
