import{json,clean,rateOk}from'./_lib.js';
export async function onRequestGet({env}){
 const {results}=await env.DB.prepare(`SELECT t.name,t.code,COALESCE(SUM(c.points),0) AS points
  FROM teams t LEFT JOIN participants p ON p.team_code=t.code
  LEFT JOIN checkins c ON c.participant_id=p.id GROUP BY t.code ORDER BY points DESC LIMIT 50`).all();
 return json({rows:results});}
export async function onRequestPost({request,env}){
 if(!rateOk(request))return json({error:'Too many requests'},429);
 const b=await request.json().catch(()=>({}));const name=clean(b.name,40);
 if(name.length<2)return json({error:'Team name required'},400);
 const code='UT'+crypto.randomUUID().replace(/-/g,'').slice(0,5).toUpperCase();
 await env.DB.prepare('INSERT INTO teams(code,name,created_at) VALUES(?,?,?)').bind(code,name,new Date().toISOString()).run();
 return json({name,code,points:0});}
