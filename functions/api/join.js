import{json,clean,rateOk,CATEGORIES}from'./_lib.js';
export async function onRequestPost({request,env}){
 if(!rateOk(request))return json({error:'Too many requests'},429);
 const b=await request.json().catch(()=>({}));
 const name=clean(b.name,40),phone=clean(b.phone,20),teamCode=clean(b.teamCode,12).toUpperCase();
 const category=CATEGORIES.includes(b.category)?b.category:'men';
 const parentName=category==='kids'?clean(b.parentName,40):'';
 if(name.length<2)return json({error:'Name required'},400);
 if(phone&&!/^[+\d][\d\s-]{6,19}$/.test(phone))return json({error:'Invalid phone'},400);
 const id='UT-'+crypto.randomUUID().slice(0,8).toUpperCase();
 await env.DB.prepare('INSERT INTO participants(id,name,phone,category,parent_name,team_code,created_at) VALUES(?,?,?,?,?,?,?)')
  .bind(id,name,phone||null,category,parentName||null,teamCode||null,new Date().toISOString()).run();
 return json({id,name,category,teamCode});}
