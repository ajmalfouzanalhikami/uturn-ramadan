import{json,CATEGORIES}from'./_lib.js';
export async function onRequestGet({request,env}){
 const u=new URL(request.url),scope=u.searchParams.get('scope'),section=u.searchParams.get('section'),me=u.searchParams.get('me')||'';
 const since=scope==='week'?new Date(Date.now()-7*864e5).toISOString().slice(0,10):'0000-01-01';
 const filter=CATEGORIES.includes(section)?'AND p.category=?':'';
 const args=CATEGORIES.includes(section)?[since,section]:[since];
 const {results}=await env.DB.prepare(`SELECT p.name,p.category,COALESCE(SUM(c.points),0) AS points
  FROM participants p LEFT JOIN checkins c ON c.participant_id=p.id AND c.date>=?
  WHERE 1=1 ${filter} GROUP BY p.id ORDER BY points DESC,p.created_at ASC LIMIT 100`).bind(...args).all();
 let myRank=null;
 if(me){const r=await env.DB.prepare(`SELECT COUNT(*)+1 AS rank FROM (
   SELECT p.id,COALESCE(SUM(c.points),0) AS points FROM participants p
   LEFT JOIN checkins c ON c.participant_id=p.id AND c.date>=? GROUP BY p.id)
   WHERE points>(SELECT COALESCE(SUM(points),0) FROM checkins WHERE participant_id=? AND date>=?)`)
   .bind(since,me,since).first();myRank=r?.rank||null;}
 return json({rows:results,myRank});}
