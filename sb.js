/* Hachi Find · ligação com o Supabase (sem biblioteca, só fetch).
   A chave "publishable" é pública por desenho: quem protege os dados são as regras (RLS) do banco. */
const SB_URL="https://fkbrpnekrbpfwfvbpjed.supabase.co";
const SB_KEY="sb_publishable_6jdFpxc2orgI7lmoJvE90A_hJyREIzJ";
const SB_ON=!!(SB_URL&&SB_KEY);

async function sbFetch(path,opt){
  opt=opt||{};
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),8000);
  try{
    const r=await fetch(SB_URL+"/rest/v1/"+path,{method:opt.method||"GET",signal:ctl.signal,
      headers:Object.assign({apikey:SB_KEY,"Content-Type":"application/json"},opt.headers||{}),
      body:opt.body===undefined?undefined:JSON.stringify(opt.body)});
    if(!r.ok)throw new Error("HTTP "+r.status);
    const t=await r.text();return t?JSON.parse(t):null;
  }finally{clearTimeout(tm)}
}

/* dados vindos do banco não são confiáveis: só aceita links https e imagens de verdade */
const okUrl=u=>typeof u==="string"&&/^https:\/\/[^\s"'<>]+$/i.test(u)&&u.length<300;
const okImg=u=>typeof u==="string"&&((/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(u)&&u.length<400000)||/^photos\/co\/[a-z0-9-]{1,40}\.(jpg|png|webp)$/.test(u));
function fromRow(r){
  const t=String(r.descr||"");
  const ct=r.contacts&&typeof r.contacts==="object"?r.contacts:{};
  return {
    id:"r"+r.id,rid:String(r.id),photos:(Array.isArray(r.photos)?r.photos.filter(okImg).slice(0,4):[]),address:String(r.address||"").slice(0,160),name:String(r.name||""),cat:r.cat,pref:r.pref,mode:["in","online","both"].includes(r.mode)?r.mode:"in",cityName:String(r.city_name||""),
    plan:[1,2,3].includes(r.plan)?r.plan:1,langs:Array.isArray(r.langs)?r.langs.filter(x=>["PT","EN","JA","ZH","ES"].includes(x)):["PT"],
    d:{pt:t,en:t,ja:t,zh:t,es:t},logo:okImg(r.logo)?r.logo:"",
    links:(Array.isArray(r.links)?r.links:[]).filter(l=>l&&okUrl(l.url)).map(l=>({label:String(l.label||"Link").slice(0,20),url:l.url})),
    contacts:{line:String(ct.line||"").slice(0,40),wa:/^\d{10,15}$/.test(String(ct.wa||""))?String(ct.wa):"",email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(ct.email||""))?String(ct.email):""},
    remote:true
  };
}
async function sbDemand(rec){
  if(!SB_ON)return false;
  try{await sbFetch("demand_signups",{method:"POST",headers:{Prefer:"return=minimal"},body:rec});return true}catch(e){return false}
}
async function sbLoadCompanies(){
  if(!SB_ON){COS_LOADED=true;if(window.onCompaniesLoaded)window.onCompaniesLoaded();return}
  try{
    const rows=await sbFetch("companies?status=eq.active&select=*&order=created_at.desc&limit=500");
    REMOTE_COS=(rows||[]).map(fromRow);
  }catch(e){}
  COS_LOADED=true;if(window.onCompaniesLoaded)window.onCompaniesLoaded();
}
async function sbRegisterCompany(co){
  if(!SB_ON)return false;
  try{
    const tk=await sbToken();
    await sbFetch("companies",{method:"POST",headers:Object.assign({Prefer:"return=minimal"},tk?{Authorization:"Bearer "+tk}:{}),body:{
      name:co.name,cat:co.cat,pref:co.pref,mode:["in","online","both"].includes(co.mode)?co.mode:"in",city_name:co.cityName||null,plan:co.plan,langs:co.langs,
      descr:(co.d&&co.d.pt)||"",logo:co.logo||null,photos:co.photos||[],address:co.address||null,links:co.links||[],contacts:co.contacts||{},status:"pending"}});
    return true;
  }catch(e){return false}
}
/* ===== visitas, curtidas e comentários por empresa ===== */
const isUuid=x=>/^[0-9a-f-]{36}$/i.test(String(x||""));
async function sbCoStats(rid){
  if(!SB_ON||!isUuid(rid))return null;
  try{const tk=await sbToken();return await sbFetch("rpc/company_stats",{method:"POST",headers:tk?{Authorization:"Bearer "+tk}:{},body:{cid:rid}})}catch(e){return null}
}
async function sbCoHit(rid){
  if(!SB_ON||!isUuid(rid))return;
  let k="hf-hit-"+rid;try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1")}catch(e){}
  try{await sbFetch("rpc/hit_company",{method:"POST",body:{cid:rid}})}catch(e){}
}
async function sbCoLike(rid,on){
  const tk=await sbToken(),s=sbSess();if(!tk||!s||!isUuid(rid))return false;
  try{
    if(on)await sbFetch("company_likes",{method:"POST",headers:{Authorization:"Bearer "+tk,Prefer:"return=minimal,resolution=ignore-duplicates"},body:{company_id:rid}});
    else await sbFetch("company_likes?company_id=eq."+rid+"&user_id=eq."+encodeURIComponent(s.uid),{method:"DELETE",headers:{Authorization:"Bearer "+tk}});
    return true;
  }catch(e){return false}
}
async function sbCoComments(rid){
  if(!SB_ON||!isUuid(rid))return [];
  try{const a=await sbFetch("company_comments?company_id=eq."+rid+"&select=id,author,body,created_at,user_id&order=created_at.desc&limit=30");
    return (a||[]).map(x=>({id:x.id,author:String(x.author||"").slice(0,40),body:String(x.body||"").slice(0,500),at:x.created_at,mine:!!(sbSess()&&sbSess().uid===x.user_id)}))}catch(e){return []}
}
async function sbCoComment(rid,author,body){
  const tk=await sbToken();if(!tk||!isUuid(rid))return false;
  try{await sbFetch("company_comments",{method:"POST",headers:{Authorization:"Bearer "+tk,Prefer:"return=minimal"},body:{company_id:rid,author:author.slice(0,40)||"?",body:body.slice(0,500)}});return true}catch(e){return false}
}
async function sbCoDelComment(id){
  const tk=await sbToken();if(!tk)return false;
  try{await sbFetch("company_comments?id=eq."+encodeURIComponent(id),{method:"DELETE",headers:{Authorization:"Bearer "+tk}});return true}catch(e){return false}
}

/* contador global: soma 1 por visita (uma vez por sessão) e devolve o total */
async function sbVisits(){
  if(!SB_ON)return null;
  let seen=false;try{seen=sessionStorage.getItem("hf-seen")==="1";sessionStorage.setItem("hf-seen","1")}catch(e){}
  try{const n=await sbFetch("rpc/"+(seen?"get_count":"hit_counter"),{method:"POST",body:{}});return typeof n==="number"?n:null}catch(e){return null}
}

/* ===== Login (Supabase Auth) ===== */
const SB_SESS="hf-sb";
const sbSess=()=>lsGet(SB_SESS,null);
function sbSetSess(d){
  if(!d){lsSet(SB_SESS,null);return}
  lsSet(SB_SESS,{access:d.access_token,refresh:d.refresh_token,exp:Date.now()+((d.expires_in||3600)*1000),uid:d.user&&d.user.id,email:d.user&&d.user.email});
}
async function sbAuth(path,opt){
  opt=opt||{};
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),10000);
  try{
    const r=await fetch(SB_URL+"/auth/v1/"+path,{method:opt.method||"POST",signal:ctl.signal,
      headers:Object.assign({apikey:SB_KEY,"Content-Type":"application/json"},opt.token?{Authorization:"Bearer "+opt.token}:{}),
      body:opt.body===undefined?undefined:JSON.stringify(opt.body)});
    let d=null;try{d=await r.json()}catch(e){}
    return {ok:r.ok,status:r.status,data:d||{}};
  }catch(e){return {ok:false,status:0,data:{}}}
  finally{clearTimeout(tm)}
}
/* devolve um código simples: net | exists | weak | invalid | rate | other */
function sbErr(res){
  if(res.status===0)return "net";
  const c=String(res.data.error_code||res.data.code||"")+" "+String(res.data.msg||res.data.error_description||res.data.message||"");
  if(/already|exists/i.test(c))return "exists";
  if(/weak|password/i.test(c)&&res.status===422)return "weak";
  if(/invalid_credentials|Invalid login|invalid/i.test(c))return "invalid";
  if(/not_confirmed|confirm/i.test(c))return "confirm";
  if(res.status===429||/rate/i.test(c))return "rate";
  return "other";
}
async function sbSignUp(email,password,meta){
  const r=await sbAuth("signup",{body:{email,password,data:meta}});
  if(!r.ok)return {ok:false,err:sbErr(r)};
  if(r.data.access_token){sbSetSess(r.data);return {ok:true,session:true}}
  return {ok:true,session:false};
}
async function sbSignIn(email,password){
  const r=await sbAuth("token?grant_type=password",{body:{email,password}});
  if(!r.ok)return {ok:false,err:sbErr(r)};
  sbSetSess(r.data);return {ok:true};
}
async function sbToken(){
  const s=sbSess();if(!s)return null;
  if(s.exp-Date.now()>60000)return s.access;
  const r=await sbAuth("token?grant_type=refresh_token",{body:{refresh_token:s.refresh}});
  if(r.ok){sbSetSess(r.data);return r.data.access_token}
  if(r.status===0)return s.access;          /* sem internet: tenta com o que tem */
  sbSetSess(null);return null;               /* sessão inválida */
}
async function sbSignOut(){
  const tk=await sbToken();sbSetSess(null);
  if(tk)sbAuth("logout",{token:tk});
}
async function sbRecover(email){
  const r=await sbAuth("recover?redirect_to="+encodeURIComponent(location.origin+"/roteiro.html"),{body:{email}});
  return r.ok||r.status===200;
}
async function sbSetPassword(token,password){
  const r=await sbAuth("user",{method:"PUT",token,body:{password}});
  return r.ok?{ok:true}:{ok:false,err:sbErr(r)};
}
/* perfil + progresso do jogo */
async function sbGetProfile(){
  const s=sbSess(),tk=await sbToken();if(!s||!tk)return null;
  try{const a=await sbFetch("profiles?id=eq."+encodeURIComponent(s.uid)+"&select=*",{headers:{Authorization:"Bearer "+tk}});return a&&a[0]?a[0]:null}catch(e){return null}
}
async function sbSaveProfile(u){
  const s=sbSess(),tk=await sbToken();if(!s||!tk)return false;
  try{
    await sbFetch("profiles?id=eq."+encodeURIComponent(s.uid),{method:"PATCH",headers:{Authorization:"Bearer "+tk,Prefer:"return=minimal"},
      body:{name:u.name,phone:u.phone||null,country:u.country||null,game:{points:u.points||0,badges:u.badges||[],trips:u.trips||[],checkins:u.checkins||0,streak:u.streak||0,last:u.last||"",mis:u.mis||null,visited:u.visited||{},stamps:u.stamps||[]}}});
    return true;
  }catch(e){return false}
}
async function sbCreateProfile(u){
  const s=sbSess(),tk=await sbToken();if(!s||!tk)return false;
  try{await sbFetch("profiles",{method:"POST",headers:{Authorization:"Bearer "+tk,Prefer:"return=minimal,resolution=ignore-duplicates"},body:{id:s.uid,name:u.name||"",phone:u.phone||null,country:u.country||null,birth:u.birth||null}});return true}catch(e){return false}
}
