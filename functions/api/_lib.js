export const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json','cache-control':'no-store'}});
export const clean=(s,max=60)=>String(s??'').trim().slice(0,max);
export function rateOk(req){const ip=req.headers.get('cf-connecting-ip')||'local';const now=Date.now();globalThis.__rl=globalThis.__rl||new Map();const a=(globalThis.__rl.get(ip)||[]).filter(t=>now-t<60000);if(a.length>=30)return false;a.push(now);globalThis.__rl.set(ip,a);return true;}
export const CATEGORIES=['men','women','kids'];
