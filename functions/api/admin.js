import{json}from'./_lib.js';
function auth(request,env){
 const token=request.headers.get('x-admin-token')||new URL(request.url).searchParams.get('token');
 return env.ADMIN_TOKEN&&token===env.ADMIN_TOKEN;
}
export async function onRequestGet({request,env}){
 if(!auth(request,env))return json({error:'Unauthorized'},401);
 const url=new URL(request.url);
 const {results:participants}=await env.DB.prepare(`SELECT p.id,p.name,p.phone,p.category,p.parent_name,p.team_code,p.created_at,
  COALESCE(SUM(c.points),0) AS points,COUNT(c.date) AS checkins,MAX(c.date) AS last_checkin
  FROM participants p LEFT JOIN checkins c ON c.participant_id=p.id GROUP BY p.id ORDER BY p.category,points DESC`).all();
 if(url.searchParams.get('format')==='csv'){
  const csv='id,name,phone,category,parent_name,team_code,created_at,points,checkins,last_checkin\n'+participants.map(r=>[r.id,JSON.stringify(r.name),r.phone||'',r.category,JSON.stringify(r.parent_name||''),r.team_code||'',r.created_at,r.points,r.checkins,r.last_checkin||''].join(',')).join('\n');
  return new Response(csv,{headers:{'content-type':'text/csv','content-disposition':'attachment; filename=uturn-ramadan.csv'}});}
 const {results:recent}=await env.DB.prepare(`SELECT c.date,c.points,c.quran_pages,c.dhikr_count,c.excused,p.name,p.category
  FROM checkins c JOIN participants p ON p.id=c.participant_id ORDER BY c.created_at DESC LIMIT 50`).all();
 const {results:teams}=await env.DB.prepare(`SELECT t.code,t.name,t.created_at,COUNT(DISTINCT p.id) AS members,
  COALESCE(SUM(c.points),0) AS points FROM teams t LEFT JOIN participants p ON p.team_code=t.code
  LEFT JOIN checkins c ON c.participant_id=p.id GROUP BY t.code ORDER BY points DESC`).all();
 const bySection={};
 for(const p of participants){bySection[p.category]=bySection[p.category]||{participants:0,points:0,checkins:0};
  bySection[p.category].participants++;bySection[p.category].points+=p.points;bySection[p.category].checkins+=p.checkins;}
 return json({participants,recent,teams,bySection,
  totals:{participants:participants.length,points:participants.reduce((a,p)=>a+p.points,0),
  checkins:participants.reduce((a,p)=>a+p.checkins,0),teams:teams.length}});}
export async function onRequestPost({request,env}){
 if(!auth(request,env))return json({error:'Unauthorized'},401);
 const b=await request.json().catch(()=>({}));
 const id=String(b.id||'').slice(0,40);
 if(b.action==='delete_participant'&&id){
  await env.DB.prepare('DELETE FROM checkins WHERE participant_id=?').bind(id).run();
  await env.DB.prepare('DELETE FROM participants WHERE id=?').bind(id).run();
  return json({ok:true});}
 if(b.action==='reset_points'&&id){
  await env.DB.prepare('DELETE FROM checkins WHERE participant_id=?').bind(id).run();
  return json({ok:true});}
 if(b.action==='set_category'&&id&&['men','women','kids'].includes(b.category)){
  await env.DB.prepare('UPDATE participants SET category=? WHERE id=?').bind(b.category,id).run();
  return json({ok:true});}
 if(b.action==='rename'&&id&&b.name){
  await env.DB.prepare('UPDATE participants SET name=? WHERE id=?').bind(String(b.name).slice(0,40),id).run();
  return json({ok:true});}
 if(b.action==='delete_team'&&b.code){
  await env.DB.prepare('UPDATE participants SET team_code=NULL WHERE team_code=?').bind(String(b.code)).run();
  await env.DB.prepare('DELETE FROM teams WHERE code=?').bind(String(b.code)).run();
  return json({ok:true});}
 return json({error:'Unknown action'},400);}
