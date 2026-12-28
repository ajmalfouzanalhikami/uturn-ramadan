import{json}from'./_lib.js';
export async function onRequestGet({request,env}){
 const token=request.headers.get('x-admin-token')||new URL(request.url).searchParams.get('token');
 if(!env.ADMIN_TOKEN||token!==env.ADMIN_TOKEN)return json({error:'Unauthorized'},401);
 const {results}=await env.DB.prepare(`SELECT p.id,p.name,p.category,p.team_code,p.created_at,
  COALESCE(SUM(c.points),0) AS points,COUNT(c.date) AS checkins
  FROM participants p LEFT JOIN checkins c ON c.participant_id=p.id GROUP BY p.id ORDER BY points DESC`).all();
 if(new URL(request.url).searchParams.get('format')==='csv'){
  const csv='id,name,category,team_code,created_at,points,checkins\n'+results.map(r=>[r.id,JSON.stringify(r.name),r.category,r.team_code||'',r.created_at,r.points,r.checkins].join(',')).join('\n');
  return new Response(csv,{headers:{'content-type':'text/csv','content-disposition':'attachment; filename=uturn-ramadan.csv'}});}
 return json({participants:results});}
