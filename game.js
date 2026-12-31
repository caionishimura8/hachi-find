/* Hachi Find · roteiros em modo jogo (painel depois do login) */
const G={
pt:{tb_new:"Criar",tb_trips:"Roteiros",tb_pass:"Passaporte",tb_mis:"Missões",lvl:"Nível",share:"Compartilhar",streak:"dias seguidos",stamps:"carimbos",visited_n:"lugares",
 s1:"2 · Onde você vai?",s1h:"Toque para escolher uma ou mais regiões.",s2:"3 · Dias e ritmo",days_lbl:"dias",min_days:"Mínimo de dias para as regiões escolhidas: ",s3:"4 · O que você curte?",s3h:"Sem escolher nada, a IA mistura tudo.",
 s4:"5 · Escolha lugares (opcional)",s4h:"Toque nos lugares que não pode perder. A IA completa o resto.",s5:"6 · Peça algo à IA (opcional)",gen:"✨ Criar meu roteiro",pick_region:"Escolha pelo menos uma região.",places_n:n=>n+" lugares",picked_n:n=>n+" escolhido"+(n===1?"":"s"),map_note:"Mapa esquemático, sem escala.",open_map:"Abrir no mapa",min:"min",
 trip_h:(r,d)=>r+" · "+d,route:"Rota do dia",done_stop:"Carimbado!",no_trips:"Você ainda não criou roteiros.",new_trip:"➕ Criar um roteiro",
 pass_t:"Seu passaporte",pass_s:"Visite 3 lugares de uma região para ganhar o carimbo dela.",stamp_prog:n=>n+"/3 para o carimbo",stamp_ok:"Carimbo conquistado",collected:"colecionados",locked:"Ainda não visitado",
 mis_t:"Missões de hoje",mis_s:"Elas voltam todo dia.",m1:"Faça 1 check-in",m2:"Crie 1 roteiro",m3:"Faça 3 check-ins",streak_t:"Sua sequência",ach:"Conquistas",done:"Feito",
 lvup:"Subiu de nível!",stampup:"Carimbo novo!",tap:"Toque para continuar",newbadge:"Nova conquista!",
 sc_trip:"Meu roteiro",sc_pass:"Meu passaporte",sc_by:"Crie o seu em",share_saved:"Imagem salva! Agora é só postar 📸",share_fail:"Não consegui criar a imagem.",ckn:"Check-in",checkin_note:"Na versão final, o check-in confere a sua localização.",
 lv:["Novato","Explorador","Viajante","Mestre do Japão","Lenda do Japão","Rei/Rainha Abelha"],
 bn:["Primeiro roteiro","3 roteiros","5 check-ins","Dia completo","Sequência de 3 dias","Primeiro carimbo","Várias regiões","Compartilhou"]},
en:{tb_new:"Create",tb_trips:"Trips",tb_pass:"Passport",tb_mis:"Missions",lvl:"Level",share:"Share",streak:"day streak",stamps:"stamps",visited_n:"places",
 s1:"2 · Where are you going?",s1h:"Tap to pick one or more regions.",s2:"3 · Days and pace",days_lbl:"days",min_days:"Minimum days for the chosen regions: ",s3:"4 · What do you like?",s3h:"If you pick nothing, the AI mixes everything.",
 s4:"5 · Pick places (optional)",s4h:"Tap the places you can't miss. The AI fills in the rest.",s5:"6 · Ask the AI for something (optional)",gen:"✨ Create my itinerary",pick_region:"Pick at least one region.",places_n:n=>n+" places",picked_n:n=>n+" picked",map_note:"Schematic map, not to scale.",open_map:"Open in maps",min:"min",
 trip_h:(r,d)=>r+" · "+d,route:"Today's route",done_stop:"Stamped!",no_trips:"You haven't created any itineraries yet.",new_trip:"➕ Create an itinerary",
 pass_t:"Your passport",pass_s:"Visit 3 places in a region to earn its stamp.",stamp_prog:n=>n+"/3 to the stamp",stamp_ok:"Stamp earned",collected:"collected",locked:"Not visited yet",
 mis_t:"Today's missions",mis_s:"They come back every day.",m1:"Do 1 check-in",m2:"Create 1 itinerary",m3:"Do 3 check-ins",streak_t:"Your streak",ach:"Achievements",done:"Done",
 lvup:"Level up!",stampup:"New stamp!",tap:"Tap to continue",newbadge:"New achievement!",
 sc_trip:"My itinerary",sc_pass:"My passport",sc_by:"Make yours at",share_saved:"Image saved! Now go post it 📸",share_fail:"Couldn't create the image.",ckn:"Check-in",checkin_note:"In the final version, check-in verifies your location.",
 lv:["Rookie","Explorer","Traveler","Japan Master","Japan Legend","Bee King/Queen"],
 bn:["First itinerary","3 itineraries","5 check-ins","Full day","3-day streak","First stamp","Many regions","Shared"]},
ja:{tb_new:"作成",tb_trips:"プラン",tb_pass:"パスポート",tb_mis:"ミッション",lvl:"レベル",share:"シェア",streak:"日連続",stamps:"スタンプ",visited_n:"か所",
 s1:"2 · どこへ行く？",s1h:"1つ以上の地域をタップ。",s2:"3 · 日数とペース",days_lbl:"日",min_days:"選んだ地域に必要な最低日数：",s3:"4 · 興味は？",s3h:"選ばなければAIがミックスします。",
 s4:"5 · 行きたい場所を選ぶ（任意）",s4h:"外せない場所をタップ。残りはAIが埋めます。",s5:"6 · AIにリクエスト（任意）",gen:"✨ プランを作る",pick_region:"地域を1つ以上選んでください。",places_n:n=>n+"か所",picked_n:n=>n+"件選択",map_note:"簡易マップ（縮尺なし）。",open_map:"地図で開く",min:"分",
 trip_h:(r,d)=>r+" · "+d,route:"今日のルート",done_stop:"スタンプ！",no_trips:"まだプランがありません。",new_trip:"➕ プランを作る",
 pass_t:"あなたのパスポート",pass_s:"1つの地域で3か所を訪れるとスタンプがもらえます。",stamp_prog:n=>"スタンプまで "+n+"/3",stamp_ok:"スタンプ獲得",collected:"コレクション",locked:"未訪問",
 mis_t:"今日のミッション",mis_s:"毎日更新されます。",m1:"チェックイン1回",m2:"プランを1つ作る",m3:"チェックイン3回",streak_t:"連続記録",ach:"実績",done:"完了",
 lvup:"レベルアップ！",stampup:"新しいスタンプ！",tap:"タップして続ける",newbadge:"新しい実績！",
 sc_trip:"私のプラン",sc_pass:"私のパスポート",sc_by:"あなたも作ろう",share_saved:"画像を保存しました。投稿しよう📸",share_fail:"画像を作成できませんでした。",ckn:"チェックイン",checkin_note:"正式版では、位置情報でチェックインを確認します。",
 lv:["ビギナー","エクスプローラー","トラベラー","日本マスター","日本レジェンド","ハチ王・女王"],
 bn:["初めてのプラン","3つのプラン","5回チェックイン","1日完了","3日連続","初スタンプ","複数地域","シェア"]},
zh:{tb_new:"创建",tb_trips:"行程",tb_pass:"护照",tb_mis:"任务",lvl:"等级",share:"分享",streak:"天连续",stamps:"印章",visited_n:"个地点",
 s1:"2 · 您要去哪里？",s1h:"点击选择一个或多个地区。",s2:"3 · 天数与节奏",days_lbl:"天",min_days:"所选地区至少需要的天数：",s3:"4 · 您喜欢什么？",s3h:"不选的话，AI 会混合安排。",
 s4:"5 · 选择地点（选填）",s4h:"点击您不想错过的地点，其余交给 AI。",s5:"6 · 向 AI 提出需求（选填）",gen:"✨ 生成我的行程",pick_region:"请至少选择一个地区。",places_n:n=>n+" 个地点",picked_n:n=>"已选 "+n+" 个",map_note:"示意地图，不按比例。",open_map:"在地图中打开",min:"分钟",
 trip_h:(r,d)=>r+" · "+d,route:"今日路线",done_stop:"已盖章！",no_trips:"您还没有创建行程。",new_trip:"➕ 创建行程",
 pass_t:"您的护照",pass_s:"在一个地区打卡 3 个地点即可获得该地区印章。",stamp_prog:n=>"距印章 "+n+"/3",stamp_ok:"已获得印章",collected:"已收集",locked:"尚未到访",
 mis_t:"今日任务",mis_s:"每天刷新。",m1:"打卡 1 次",m2:"创建 1 个行程",m3:"打卡 3 次",streak_t:"连续记录",ach:"成就",done:"完成",
 lvup:"升级了！",stampup:"新印章！",tap:"点击继续",newbadge:"新成就！",
 sc_trip:"我的行程",sc_pass:"我的护照",sc_by:"来创建您的",share_saved:"图片已保存！快去发布吧 📸",share_fail:"无法生成图片。",ckn:"打卡",checkin_note:"正式版将通过定位验证打卡。",
 lv:["新手","探索者","旅行者","日本达人","日本传奇","蜜蜂王/后"],
 bn:["第一个行程","3 个行程","5 次打卡","完整一天","连续 3 天","第一枚印章","多个地区","已分享"]},
es:{tb_new:"Crear",tb_trips:"Rutas",tb_pass:"Pasaporte",tb_mis:"Misiones",lvl:"Nivel",share:"Compartir",streak:"días seguidos",stamps:"sellos",visited_n:"lugares",
 s1:"2 · ¿A dónde vas?",s1h:"Toca para elegir una o más regiones.",s2:"3 · Días y ritmo",days_lbl:"días",min_days:"Mínimo de días para las regiones elegidas: ",s3:"4 · ¿Qué te gusta?",s3h:"Si no eliges nada, la IA mezcla todo.",
 s4:"5 · Elige lugares (opcional)",s4h:"Toca los lugares que no te puedes perder. La IA completa el resto.",s5:"6 · Pídele algo a la IA (opcional)",gen:"✨ Crear mi itinerario",pick_region:"Elige al menos una región.",places_n:n=>n+" lugares",picked_n:n=>n+" elegido"+(n===1?"":"s"),map_note:"Mapa esquemático, sin escala.",open_map:"Abrir en el mapa",min:"min",
 trip_h:(r,d)=>r+" · "+d,route:"Ruta del día",done_stop:"¡Sellado!",no_trips:"Aún no creaste itinerarios.",new_trip:"➕ Crear un itinerario",
 pass_t:"Tu pasaporte",pass_s:"Visita 3 lugares de una región para ganar su sello.",stamp_prog:n=>n+"/3 para el sello",stamp_ok:"Sello conseguido",collected:"coleccionados",locked:"Aún sin visitar",
 mis_t:"Misiones de hoy",mis_s:"Vuelven todos los días.",m1:"Haz 1 check-in",m2:"Crea 1 itinerario",m3:"Haz 3 check-ins",streak_t:"Tu racha",ach:"Logros",done:"Hecho",
 lvup:"¡Subiste de nivel!",stampup:"¡Sello nuevo!",tap:"Toca para continuar",newbadge:"¡Nuevo logro!",
 sc_trip:"Mi itinerario",sc_pass:"Mi pasaporte",sc_by:"Crea el tuyo en",share_saved:"¡Imagen guardada! Ahora a publicarla 📸",share_fail:"No pude crear la imagen.",ckn:"Check-in",checkin_note:"En la versión final, el check-in verifica tu ubicación.",
 lv:["Novato","Explorador","Viajero","Maestro de Japón","Leyenda de Japón","Rey/Reina Abeja"],
 bn:["Primer itinerario","3 itinerarios","5 check-ins","Día completo","Racha de 3 días","Primer sello","Varias regiones","Compartió"]}
};
const g=()=>G[lang]||G.en;
const GTH=[0,100,250,500,900,1500],GICON=["🌱","🧭","🗾","👑","🏆","🐝"];
const BDG=[["first","🗺️"],["three","🎒"],["five","📍"],["day","✅"],["streak3","🔥"],["stamp","🛂"],["multi","🗾"],["share","📸"]];
const TYPE_C={food:"#ff7b54",culture:"#7b61ff",nature:"#2fbf71",anime:"#ff5d8f",shopping:"#f4b400",onsen:"#35c1f1",partner:"#0d1426"};
const TIMES={1:["10:00"],2:["10:30","15:00"],3:["10:00","13:30","17:00"],4:["09:30","12:30","15:30","18:30"]};
const REGPREF={tokyo:["tokyo","kanagawa","saitama","chiba"],kansai:["mie","shiga","kyoto","osaka","hyogo","nara","wakayama"],hokkaido:["hokkaido"],chubu:["aichi","gifu","mie"],fuji:["yamanashi","shizuoka"],yokohama:["kanagawa"],hiroshima:["hiroshima"],fukuoka:["fukuoka","oita"],okinawa:["okinawa"]};
const PT_TIME={restaurante:"12:30",cafe:"15:30",hospedagem:"18:30"};
const B={who:"tour",regs:new Set(),days:3,pace:"normal",ints:new Set(),favs:new Set(),ask:""};
let GT="new",gOpen=null,justDone=null;

const lvIdx=p=>{let i=0;GTH.forEach((x,k)=>{if(p>=x)i=k});return i};
const todayS=()=>new Date().toLocaleDateString("sv");
const agoS=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toLocaleDateString("sv")};
const curStreak=()=>(user&&(user.last===todayS()||user.last===agoS(1)))?(user.streak||0):0;
const missions=()=>{if(!user.mis||user.mis.d!==todayS())user.mis={d:todayS(),ck:0,gen:0,done:[]};return user.mis};
const stampsOf=()=>Array.isArray(user.stamps)?user.stamps:(user.stamps=[]);
const visitedOf=()=>(user.visited&&typeof user.visited==="object")?user.visited:(user.visited={});
const visInRegion=r=>plsOf(r).filter(id=>visitedOf()[id]).length;
const regName=r=>t().regions[r]||r;
let toastT;function toast(m){const e=$("toast");e.textContent=m;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,2600)}

/* ---------- celebração ---------- */
const celQ=[];let celOn=false;
function celebrate(o){celQ.push(o);if(!celOn)nextCel()}
function nextCel(){
  const o=celQ.shift();if(!o){celOn=false;return}
  celOn=true;
  const el=document.createElement("div");el.className="cel";el.setAttribute("role","dialog");el.setAttribute("aria-live","polite");
  el.innerHTML='<div class="cel-box" style="--c:'+(o.c||"#f4b400")+'"><div class="cel-big">'+o.big+'</div><h3>'+esc(o.title)+'</h3><p>'+esc(o.sub||"")+'</p><small>'+esc(g().tap)+'</small></div>';
  let em=["🍯","🐝","⭐","🌸","✨","🎉"];
  for(let i=0;i<30;i++){const s=document.createElement("span");s.className="conf";s.textContent=em[i%em.length];s.style.left=(Math.random()*100)+"%";s.style.animationDelay=(Math.random()*0.8)+"s";s.style.fontSize=(16+Math.random()*16)+"px";el.appendChild(s)}
  const close=()=>{el.remove();nextCel()};
  el.addEventListener("click",close);setTimeout(()=>{if(el.isConnected)close()},4200);
  document.body.appendChild(el);
}
function award(n){
  const before=lvIdx(user.points);user.points+=n;save();
  toast("+"+n+" 🍯");
  const after=lvIdx(user.points);
  if(after>before)celebrate({big:avatarHtml(Math.min(after,3),110),title:g().lvup,sub:g().lvl+" "+(after+1)+" · "+g().lv[after],c:"#f4b400"});
  if(logged())renderDash();
}
function giveBadge(k){
  if(user.badges.includes(k))return;user.badges.push(k);save();
  const i=BDG.findIndex(b=>b[0]===k);
  setTimeout(()=>celebrate({big:'<span style="font-size:72px">'+BDG[i][1]+'</span>',title:g().newbadge,sub:g().bn[i],c:"#7b61ff"}),700);
}
function bumpStreak(){
  const td=todayS();if(user.last===td)return;
  user.streak=(user.last===agoS(1))?(user.streak||0)+1:1;user.last=td;
  if(user.streak>=3)giveBadge("streak3");
}
const MIS=[["m1",m=>m.ck>=1,15,m=>Math.min(m.ck,1),1],["m2",m=>m.gen>=1,15,m=>Math.min(m.gen,1),1],["m3",m=>m.ck>=3,30,m=>Math.min(m.ck,3),3]];
function checkMissions(){
  const m=missions();let bonus=0;
  MIS.forEach(x=>{if(x[1](m)&&!m.done.includes(x[0])){m.done.push(x[0]);bonus+=x[2]}});
  if(bonus){save();setTimeout(()=>award(bonus),500)}
}

/* ---------- mapa esquemático (SVG) ---------- */
function pinMap(ids,o){
  o=o||{};if(!ids.length)return"";
  const W=320,H=o.h||190,P=34,pts=ids.map(id=>PL[id].ll);
  const lat0=pts.reduce((a,p)=>a+p[0],0)/pts.length,k=Math.cos(lat0*Math.PI/180);
  const xs=pts.map(p=>p[1]*k),ys=pts.map(p=>-p[0]);
  const mnx=Math.min(...xs),mxx=Math.max(...xs),mny=Math.min(...ys),mxy=Math.max(...ys);
  const sx=Math.max(mxx-mnx,0.06),sy=Math.max(mxy-mny,0.06),s=Math.min((W-2*P)/sx,(H-2*P)/sy);
  const ox=(W-(mxx-mnx)*s)/2,oy=(H-(mxy-mny)*s)/2;
  const pos=pts.map((p,i)=>[(xs[i]-mnx)*s+ox,(ys[i]-mny)*s+oy]);
  let svg='<svg class="pmap" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="map"><defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#b9d9ee"/></pattern></defs><rect width="'+W+'" height="'+H+'" rx="16" fill="#e8f5ff"/><rect width="'+W+'" height="'+H+'" rx="16" fill="url(#dots)"/>';
  if(o.route&&pos.length>1)svg+='<polyline points="'+pos.map(p=>p.map(v=>v.toFixed(1)).join(",")).join(" ")+'" fill="none" stroke="#0d1426" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>';
  pos.forEach((p,i)=>{
    const id=ids[i],on=o.sel&&o.sel.has(id),done=o.done&&o.done[i],c=TYPE_C[PL[id].i]||"#0d1426";
    svg+='<g class="pin'+(on?' on':'')+'"'+(o.pick?' data-pick="'+id+'" tabindex="0" role="button" aria-label="'+esc(PL[id].n)+'"':'')+'>'+
      (on?'<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="19" fill="#f4b400" opacity=".45"/>':'')+
      '<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(o.route?13:12)+'" fill="'+(done?"#17a34a":c)+'" stroke="#fff" stroke-width="3"/>'+
      '<text x="'+p[0].toFixed(1)+'" y="'+(p[1]+5).toFixed(1)+'" text-anchor="middle" font-size="'+(o.route?13:12)+'" font-weight="800" fill="#fff">'+(o.route?(done?"✓":(i+1)):(on?"♥":PL[id].ic))+'</text>'+
      (o.route?'<text x="'+p[0].toFixed(1)+'" y="'+(p[1]+29).toFixed(1)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#0d1426" stroke="#e8f5ff" stroke-width="3" paint-order="stroke">'+esc(PL[id].n.length>20?PL[id].n.slice(0,19)+"…":PL[id].n)+'</text>':'')+
      '</g>';
  });
  svg+='</svg>';
  const ho=o.h||190,od={pick:!!o.pick,route:!!o.route,done:o.done||null,sel:o.sel?[...o.sel]:null,h:ho};
  return '<div class="lmw" data-ids="'+ids.join(",")+'" data-o="'+esc(JSON.stringify(od))+'">'+svg+'</div>';
}
/* mapa de verdade (Leaflet + OpenStreetMap); se não carregar, fica o mapa esquemático */
function mountMaps(root){
  if(!window.L)return;
  (root||document).querySelectorAll(".lmw:not([data-m])").forEach(w=>{
    w.dataset.m="1";
    let ids=[],o={};try{ids=w.dataset.ids.split(",").filter(id=>PL[id]);o=JSON.parse(w.dataset.o||"{}")}catch(e){return}
    if(!ids.length)return;
    try{
      const fallback=w.innerHTML;w.innerHTML="";w.classList.add("lm");w.style.height=(o.route?250:280)+"px";
      const map=L.map(w,{scrollWheelZoom:false,dragging:!L.Browser.mobile,zoomControl:true,attributionControl:true});
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:"© OpenStreetMap"}).addTo(map);
      const pts=ids.map(id=>PL[id].ll),sel=new Set(o.sel||[]);
      if(o.route&&pts.length>1)L.polyline(pts,{color:"#0d1426",weight:3,dashArray:"2 8",opacity:.8}).addTo(map);
      ids.forEach((id,i)=>{
        const p=PL[id],on=sel.has(id),done=o.done&&o.done[i],c=done?"#17a34a":(TYPE_C[p.i]||"#0d1426");
        const txt=o.route?(done?"✓":(i+1)):(on?"♥":p.ic);
        const mk=L.marker(p.ll,{icon:L.divIcon({className:"mkw",html:'<span class="mk'+(on?' on':'')+'" style="background:'+c+'">'+txt+'</span>',iconSize:[34,34],iconAnchor:[17,17]}),keyboard:true,title:p.n}).addTo(map);
        mk.bindTooltip(esc(p.n),{direction:"top",offset:[0,-16],permanent:!!o.route&&ids.length<=6,className:"mkt"});
        if(o.pick)mk.on("click",()=>{B.favs.has(id)?B.favs.delete(id):B.favs.add(id);const y=window.scrollY;renderDash();window.scrollTo(0,y)});
      });
      if(pts.length===1)map.setView(pts[0],12);else map.fitBounds(pts,{padding:[34,34],maxZoom:13});
      setTimeout(()=>map.invalidateSize(),50);
    }catch(e){w.classList.remove("lm");w.style.height="";w.innerHTML=fallback}
  });
}
const mapsUrl=id=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(PL[id].n+" "+PL[id].ja);
const tileStyle=id=>{const c=TYPE_C[PL[id].i]||"#0d1426";return '--c:'+c};
const photoImg=id=>'<img class="pcph" src="photos/places/'+id+'.jpg" alt="" loading="lazy" onerror="this.remove()">';

/* ---------- painel ---------- */
function heroHtml(){
  const L=g(),i=lvIdx(user.points),max=i>=GTH.length-1,pct=max?100:Math.round((user.points-GTH[i])/(GTH[i+1]-GTH[i])*100);
  const st=stampsOf().length,vis=Object.keys(visitedOf()).filter(id=>PL[id]).length;
  return '<div class="hero-row"><div class="av">'+avatarHtml(Math.min(i,3),92)+'</div><div class="hero-t"><div class="lvname">'+L.lvl+" "+(i+1)+" · "+L.lv[i]+'</div><div class="hero-pts">🍯 '+user.points+' '+t().pts+'</div></div><button class="btn sharebtn" type="button" data-act="share-pass">📸 '+L.share+'</button></div>'+
   '<div class="bar"><i style="width:'+pct+'%"></i></div><div class="lvnote">'+(max?t().maxlvl:t().to_next(GTH[i+1]-user.points))+'</div>'+
   '<div class="stats"><span>🔥 <b>'+curStreak()+'</b> '+L.streak+'</span><span>🛂 <b>'+st+'/'+Object.keys(RG).length+'</b> '+L.stamps+'</span><span>📍 <b>'+vis+'/'+PL_IDS.length+'</b> '+L.visited_n+'</span></div>';
}
function renderDash(){
  $("hello").textContent=t().hello+user.name.split(" ")[0]+" 👋";
  $("lvCard").innerHTML=heroHtml();
  const L=g();
  $("gtabs").innerHTML=[["new","🧭",L.tb_new],["trips","🎒",L.tb_trips],["pass","🛂",L.tb_pass],["mis","🎯",L.tb_mis],["ev","📅",L.tb_ev],["flush","🚻","Flush"],["tr","🚆",TRN().tab]].map(x=>'<button type="button" role="tab" data-tab="'+x[0]+'" aria-selected="'+(GT===x[0])+'"><i>'+x[1]+'</i><span>'+x[2]+'</span></button>').join("");
  const pn=$("gpanel");
  pn.innerHTML=GT==="new"?newHtml():GT==="trips"?tripsHtml():GT==="pass"?passHtml():GT==="ev"?evPanel():GT==="flush"&&window.flushPanel?flushPanel():GT==="tr"?trainHtml():misHtml();
  if(GT==="ev"&&window.evRender)evRender();
  if(GT==="flush"&&window.flushRender){flushRender();if(window.flushAuto)flushAuto()}
  mountMaps(pn);
}

/* --- criar --- */
function newHtml(){
  const L=g(),regs=Object.keys(RG),sel=regs.filter(r=>B.regs.has(r)),minD=Math.max(1,sel.length);
  if(B.days<minD)B.days=minD;
  let h='<div class="gbox"><h3>'+L.who_t+'</h3><div class="chips">'+[["tour",L.who_tour],["res",L.who_res]].map(x=>'<button type="button" class="chip big" data-act="who" data-v="'+x[0]+'" aria-pressed="'+(B.who===x[0])+'">'+esc(x[1])+'</button>').join("")+'</div><p class="hint">'+(B.who==="res"?L.who_res_h:L.who_tour_h)+'</p></div>';
  h+='<div class="gbox"><h3>'+L.s1+'</h3><p class="hint">'+L.s1h+'</p><div class="rgrid">'+regs.map(r=>'<button type="button" class="rgt" data-act="reg" data-v="'+r+'" aria-pressed="'+B.regs.has(r)+'" style="--c:'+RG[r].c+';--c2:'+RG[r].c2+'"><span class="rgi">'+RG[r].ic+'</span><b>'+esc(regName(r))+'</b><small>'+L.places_n(plsOf(r).length)+'</small></button>').join("")+'</div></div>';
  h+='<div class="gbox"><h3>'+L.s2+'</h3><div class="stepper"><button type="button" data-act="dec" aria-label="−">−</button><div><b>'+B.days+'</b> '+L.days_lbl+'</div><button type="button" data-act="inc" aria-label="+">+</button></div>'+(sel.length>1?'<p class="hint">'+L.min_days+minD+'</p>':'')+
     '<div class="chips" style="margin-top:12px">'+Object.keys(t().paces).map(k=>'<button type="button" class="chip" data-act="pace" data-v="'+k+'" aria-pressed="'+(B.pace===k)+'">'+esc(t().paces[k])+'</button>').join("")+'</div></div>';
  h+='<div class="gbox"><h3>'+L.s3+'</h3><p class="hint">'+L.s3h+'</p><div class="chips">'+Object.keys(t().ints).map(k=>'<button type="button" class="chip" data-act="int" data-v="'+k+'" aria-pressed="'+B.ints.has(k)+'">'+esc(t().ints[k])+'</button>').join("")+'</div></div>';
  h+='<div class="gbox"><h3>'+L.s4+'</h3><p class="hint">'+L.s4h+' <b>'+(B.favs.size?L.picked_n(B.favs.size):"")+'</b></p>';
  if(!sel.length)h+='<p class="demo">'+L.pick_region+'</p>';
  sel.forEach(r=>{
    const ids=plsOf(r);
    h+='<div class="pgroup" style="--c:'+RG[r].c+'"><h4>'+RG[r].ic+' '+esc(regName(r))+'</h4>'+pinMap(ids,{pick:true,sel:B.favs,h:210})+'<p class="hint">'+L.map_note+'</p><div class="pgrid">'+ids.map(id=>placeCard(id)).join("")+'</div></div>';
  });
  h+='</div><div class="gbox"><h3>'+L.s5+'</h3><p class="hint">'+L.s5h+'</p><textarea id="g-ask" class="gask" rows="3" maxlength="300" autocomplete="off" placeholder="'+esc(L.ph_want)+'">'+esc(B.ask)+'</textarea></div>';
  h+='<button type="button" class="btn gen" data-act="gen">'+L.gen+'</button><p class="demo" style="margin-top:10px">'+t().ai_note+'</p>';
  return h;
}
function placeCard(id){
  const p=PL[id],on=B.favs.has(id);
  return '<button type="button" class="pc" data-pick="'+id+'" aria-pressed="'+on+'" style="'+tileStyle(id)+'"><span class="pct">'+photoImg(id)+'<i>'+p.ic+'</i><em>'+(on?"♥":"♡")+'</em></span><b>'+esc(p.n)+'</b><small>'+esc(p.ja)+' · '+esc(t().ints[p.i]||"")+'</small></button>';
}

/* --- gerar --- */
function nnOrder(ids){
  if(ids.length<3)return ids.slice();
  const left=ids.slice(),out=[left.shift()],d=(a,b)=>{const x=PL[a].ll,y=PL[b].ll;return (x[0]-y[0])**2+((x[1]-y[1])*0.82)**2};
  while(left.length){const last=out[out.length-1];let bi=0;left.forEach((id,i)=>{if(d(last,id)<d(last,left[bi]))bi=i});out.push(left.splice(bi,1)[0])}
  return out;
}
function pickForRegion(r,need,favs,ints){
  const pool=plsOf(r),dflt=B.who==="res"?["nature","onsen","food","culture"]:["food","culture","nature","anime","shopping","onsen"],keys=ints.size?[...ints]:dflt;
  const picks=[...favs].filter(id=>PL[id].r===r).slice(0,need);
  const by={};keys.forEach(k=>by[k]=pool.filter(id=>PL[id].i===k&&!picks.includes(id)));
  let more=true;
  while(picks.length<need&&more){more=false;keys.forEach(k=>{const id=by[k].shift();if(id&&picks.length<need){picks.push(id);more=true}})}
  pool.forEach(id=>{if(picks.length<need&&!picks.includes(id))picks.push(id)});
  return picks;
}
function generateTrip(){hfTrack("itinerary_start");
  const P=parseAsk(B.ask),favs=new Set([...B.favs,...P.favs]),ints=new Set([...B.ints,...P.ints]);
  const rset=new Set(B.regs);P.regs.forEach(r=>rset.add(r));favs.forEach(id=>rset.add(PL[id].r));
  const regs=Object.keys(RG).filter(r=>rset.has(r));
  if(!regs.length){toast(g().pick_region);return}
  const pace=P.pace||B.pace,nd=P.days||B.days,per={relaxed:2,normal:3,intense:4}[pace]||3,D=Math.max(nd,regs.length),base=Math.floor(D/regs.length),extra=D%regs.length;
  const days=[];let short=false;
  regs.forEach((r,ri)=>{
    const Dr=base+(ri<extra?1:0),picks=pickForRegion(r,Dr*per,favs,ints);
    if(!picks.length)return;
    const dr=Math.min(Dr,Math.max(1,Math.ceil(picks.length/per)));if(dr<Dr)short=true;
    const ord=nnOrder(picks),n=Math.ceil(ord.length/dr);
    for(let i=0;i<dr;i++){const ch=ord.slice(i*n,(i+1)*n);if(!ch.length)continue;days.push({region:r,bonus:false,stops:ch.map((id,j)=>({id,time:TIMES[ch.length][j],done:false}))})}
  });
  const missing=addPartners(days,regs,B.ask);
  const tr={id:"t"+Date.now(),regions:regs,region:regs[0],created:Date.now(),short,days,missing,who:P.who||B.who,ask:B.ask.trim().slice(0,300),got:[...P.favs].filter(id=>days.some(d=>d.stops.some(x=>x.id===id)))};
  user.trips.unshift(tr);user.trips=user.trips.slice(0,10);gOpen=tr.id;hfTrack("itinerary_created",{regions:regs.length,days:days.length});
  const m=missions();m.gen++;bumpStreak();
  giveBadge("first");if(user.trips.length>=3)giveBadge("three");if(regs.length>=2)giveBadge("multi");
  save();checkMissions();
  GT="trips";award(30);
  window.scrollTo({top:0,behavior:"smooth"});
}
function addPartners(days,regs,ask){
  const missing=[],all=allCompanies();
  matchCats(ask).slice(0,3).forEach(k=>{
    const c=all.filter(x=>x.cat===k&&regs.some(r=>x.pref==="all"||REGPREF[r].includes(x.pref))).sort(planSort)[0];
    if(!c){missing.push({k,r:regs[0]});return}
    const cand=days.filter(d=>c.pref==="all"||REGPREF[d.region].includes(c.pref));
    if(!cand.length){missing.push({k,r:regs[0]});return}
    const d=cand.reduce((a,b)=>b.stops.length<a.stops.length?b:a);
    d.stops.push({n:c.name,i:"partner",time:PT_TIME[k]||"16:30",done:false,co:{id:String(c.id),cat:c.cat,plan:c.plan,loc:(c.cityName?c.cityName+", ":"")+(c.pref==="all"?(({pt:"Todo o Japão",en:"All Japan",ja:"日本全国",zh:"全日本",es:"Todo Japón"})[lang]||"All Japan"):prefName(c.pref,lang))}});
    d.stops.sort((a,b)=>a.time.localeCompare(b.time));
  });
  return missing;
}

/* --- roteiros --- */

const ED={
pt:{del:"🗑 Apagar roteiro",ren:"✏️ Renomear",ren_p:"Nome do roteiro (vazio = nome padrão)",delq:"Apagar este roteiro? Não dá para desfazer.",rm:"Remover lugar",up:"Subir",dn:"Descer",add:"➕ Adicionar",add_ph:"Adicionar um lugar…",rmday:"🗑 Remover dia",rmdayq:"Remover este dia do roteiro?",saved:"Roteiro atualizado ✓",deleted:"Roteiro apagado"},
en:{del:"🗑 Delete itinerary",ren:"✏️ Rename",ren_p:"Itinerary name (empty = default)",delq:"Delete this itinerary? This can't be undone.",rm:"Remove place",up:"Move up",dn:"Move down",add:"➕ Add",add_ph:"Add a place…",rmday:"🗑 Remove day",rmdayq:"Remove this day from the itinerary?",saved:"Itinerary updated ✓",deleted:"Itinerary deleted"},
ja:{del:"🗑 プランを削除",ren:"✏️ 名前を変更",ren_p:"プラン名（空欄で標準名）",delq:"このプランを削除しますか？元に戻せません。",rm:"場所を削除",up:"上へ",dn:"下へ",add:"➕ 追加",add_ph:"場所を追加…",rmday:"🗑 この日を削除",rmdayq:"この日をプランから削除しますか？",saved:"プランを更新しました ✓",deleted:"プランを削除しました"},
zh:{del:"🗑 删除行程",ren:"✏️ 重命名",ren_p:"行程名称（留空为默认）",delq:"删除此行程？此操作无法撤销。",rm:"移除地点",up:"上移",dn:"下移",add:"➕ 添加",add_ph:"添加地点…",rmday:"🗑 删除这一天",rmdayq:"从行程中删除这一天？",saved:"行程已更新 ✓",deleted:"行程已删除"},
es:{del:"🗑 Borrar itinerario",ren:"✏️ Renombrar",ren_p:"Nombre del itinerario (vacío = predeterminado)",delq:"¿Borrar este itinerario? No se puede deshacer.",rm:"Quitar lugar",up:"Subir",dn:"Bajar",add:"➕ Añadir",add_ph:"Añadir un lugar…",rmday:"🗑 Quitar día",rmdayq:"¿Quitar este día del itinerario?",saved:"Itinerario actualizado ✓",deleted:"Itinerario borrado"}};
const EDT=()=>ED[lang]||ED.en;
function tripName(x){const rs=x.regions||[x.region];return x.name||rs.map(regName).join(" + ")}
function retime(d){const T=TIMES[d.stops.length];if(!T)return;let j=0;d.stops.forEach(s=>{if(!s.co){s.time=T[j]}j++});d.stops.sort((a,b)=>a.time.localeCompare(b.time))}
function edRow(di,si,n){
  const E=EDT();
  return '<div class="edrow"><button type="button" data-act="st-up" data-v="'+di+'|'+si+'" aria-label="'+E.up+'"'+(si===0?' disabled':'')+'>▲</button><button type="button" data-act="st-dn" data-v="'+di+'|'+si+'" aria-label="'+E.dn+'"'+(si===n-1?' disabled':'')+'>▼</button><button type="button" class="rm" data-act="st-rm" data-v="'+di+'|'+si+'" aria-label="'+E.rm+'">✕ '+E.rm+'</button></div>';
}
function addRow(tr,di){
  const E=EDT(),d=tr.days[di],r=d.region||tr.region,have=new Set(d.stops.map(s=>s.id)),ids=plsOf(r).filter(id=>!have.has(id));
  return '<div class="edadd">'+(ids.length?'<select id="add-'+di+'" aria-label="'+E.add_ph+'"><option value="">'+E.add_ph+'</option>'+ids.map(id=>'<option value="'+id+'">'+PL[id].ic+' '+esc(PL[id].n)+'</option>').join("")+'</select><button type="button" class="btn ghost" data-act="st-add" data-v="'+di+'">'+E.add+'</button>':'')+(tr.days.length>1?'<button type="button" class="btn ghost rmd" data-act="day-rm" data-v="'+di+'">'+E.rmday+'</button>':'')+'</div>';
}
function tripEdit(act,v){
  const tr=user.trips.find(x=>x.id===gOpen);if(!tr)return;const E=EDT(),y=window.scrollY;
  if(act==="tr-del"){if(!confirm(E.delq))return;user.trips=user.trips.filter(x=>x.id!==tr.id);gOpen=user.trips[0]?user.trips[0].id:null;save();toast(E.deleted);renderDash();return}
  if(act==="tr-ren"){const n=prompt(E.ren_p,tr.name||tripName(tr));if(n===null)return;tr.name=n.trim().slice(0,40)||undefined;save();renderDash();return}
  if(act==="day-rm"){if(!confirm(E.rmdayq))return;tr.days.splice(+v,1);save();toast(E.saved);renderDash();window.scrollTo(0,y);return}
  if(act==="st-add"){const sel=$("add-"+v),id=sel&&sel.value;if(!id||!PL[id])return;const d=tr.days[+v];d.stops.push({id,time:"18:00",done:false});retime(d);save();toast(E.saved);renderDash();window.scrollTo(0,y);return}
  const [di,si]=String(v).split("|").map(Number),d=tr.days[di];if(!d)return;
  if(act==="st-rm"){d.stops.splice(si,1);if(!d.stops.length)tr.days.splice(di,1);if(!tr.days.length){user.trips=user.trips.filter(x=>x.id!==tr.id);gOpen=user.trips[0]?user.trips[0].id:null}else retime(d)}
  else{const j=act==="st-up"?si-1:si+1;if(j<0||j>=d.stops.length)return;const a=d.stops[si],b=d.stops[j],t=a.time;a.time=b.time;b.time=t;d.stops[si]=b;d.stops[j]=a}
  save();renderDash();window.scrollTo(0,y);
}
function tripsHtml(){
  const L=g();
  if(!user.trips.length)return '<div class="gbox empty"><div class="bigem">🧳</div><p>'+L.no_trips+'</p><button type="button" class="btn" data-act="tab-new">'+L.new_trip+'</button></div>';
  if(!user.trips.some(x=>x.id===gOpen))gOpen=user.trips[0].id;
  const tr=user.trips.find(x=>x.id===gOpen);
  const list='<div class="tchips">'+user.trips.map(x=>{const rs=(x.regions||[x.region]);const n=x.days.reduce((a,d)=>a+d.stops.length,0),dn=x.days.reduce((a,d)=>a+d.stops.filter(s=>s.done).length,0);return '<button type="button" data-act="open" data-v="'+x.id+'" aria-pressed="'+(x.id===gOpen)+'"><span>'+rs.map(r=>(RG[r]?RG[r].ic:"📍")).join("")+' '+esc(tripName(x))+'</span><small>'+t().days_n(x.days.length)+' · '+dn+'/'+n+' ✓</small></button>'}).join("")+'</div>';
  return list+tripHtml(tr)+'<button type="button" class="btn ghost" data-act="tab-new" style="margin-top:12px">'+L.new_trip+'</button>';
}
function stopHtml(tr,di,si,s,dayRegion){
  const L=g(),key=tr.id+"|"+di+"|"+si,done=s.done;
  const ck='<button type="button" class="btn ck'+(done?' ghost':'')+'" data-ck="'+key+'"'+(done?' disabled':'')+'>'+(done?"✓ "+L.done_stop:"📍 "+L.ckn)+'</button>';
  const cls='stopc'+(done?' done':'')+(justDone===key?' pop':'');
  if(s.co){
    return '<div class="'+cls+'"><div class="sn" style="--c:#0d1426">'+(si+1)+'</div><div class="sb"><div class="st1"><b>'+esc(s.n)+'</b><span class="time">'+s.time+'</span></div><div class="tags"><span class="tag pt">'+t().partner+'</span>'+(s.co.plan>=2?'<span class="tag sp">'+t().sponsored+'</span>':'')+'<span class="tag">'+(CATS[s.co.cat]?CATS[s.co.cat].ic+' '+esc(CATS[s.co.cat][lang]):'')+'</span></div><p class="sd">'+esc(s.co.loc||"")+'</p><div class="acts">'+ck+'<a class="btn ghost" href="index.html#c='+encodeURIComponent(s.co.id)+'">'+t().view_co+'</a></div></div></div>';
  }
  if(s.id&&PL[s.id]){
    const p=PL[s.id];
    return '<div class="'+cls+'" style="'+tileStyle(s.id)+'"><div class="sn">'+(si+1)+'</div><div class="sb"><div class="st1"><span class="pct sm">'+photoImg(s.id)+'<i>'+p.ic+'</i></span><div><b>'+esc(p.n)+'</b><small>'+esc(p.ja)+'</small></div><span class="time">'+s.time+'</span></div><div class="tags"><span class="tag">'+esc(t().ints[p.i]||"")+'</span><span class="tag">⏱ '+p.m+' '+g().min+'</span></div><p class="sd">'+esc(plDesc(s.id,lang))+'</p><div class="acts">'+ck+'<a class="btn ghost" target="_blank" rel="noopener" href="'+mapsUrl(s.id)+'">🗺️ '+L.open_map+'</a><button type="button" class="btn ghost" data-act="flush-stop" data-v="'+s.id+'">🚻 Flush</button></div></div></div>';
  }
  return '<div class="'+cls+'"><div class="sn">'+(si+1)+'</div><div class="sb"><div class="st1"><b>'+esc(s.n||"")+'</b><span class="time">'+s.time+'</span></div><div class="acts">'+ck+'</div></div></div>';
}
function tripHtml(tr){
  const L=g(),rs=tr.regions||[tr.region],c=(RG[rs[0]]||RG.tokyo);
  const total=tr.days.reduce((a,d)=>a+d.stops.length,0),dn=tr.days.reduce((a,d)=>a+d.stops.filter(s=>s.done).length,0);
  let h='<div class="thead" style="--c:'+c.c+';--c2:'+c.c2+'"><div class="tem">'+rs.map(r=>RG[r]?RG[r].ic:"📍").join(" ")+'</div><div><h3>'+esc(tripName(tr))+'</h3><p>'+t().days_n(tr.days.length)+' · '+total+' '+L.visited_n+'</p></div><button type="button" class="btn sharebtn" data-act="share-trip">📸 '+L.share+'</button></div>';
  h+='<div class="edbar"><button type="button" class="btn ghost" data-act="tr-ren">'+EDT().ren+'</button><button type="button" class="btn ghost rmd" data-act="tr-del">'+EDT().del+'</button></div>';
  h+='<div class="tprog"><i style="width:'+Math.round(dn/Math.max(1,total)*100)+'%"></i></div>';
  if(tr.short)h+='<p class="demo">'+t().few+'</p>';
  if(tr.ask)h+='<div class="gbox askbox"><h4>💬 '+L.ask_t+'</h4><p class="askq">“'+esc(tr.ask)+'”</p><p class="hint">'+((tr.got&&tr.got.length)?L.ask_got+' <b>'+tr.got.map(id=>esc(PL[id].n)).join(", ")+'</b>':L.ask_none)+'</p></div>';
  h+=aiBoxHtml(tr);
  h+=tipsHtml(tr);
  tr.days.forEach((d,di)=>{
    const placeIds=d.stops.filter(s=>s.id&&PL[s.id]).map(s=>s.id),doneArr=d.stops.filter(s=>s.id&&PL[s.id]).map(s=>s.done);
    h+='<div class="gday"><h4>'+t().dayn(di+1)+(d.region?' · '+RG[d.region].ic+' '+esc(regName(d.region)):'')+(d.bonus?' 🏅':'')+'</h4>'+(placeIds.length>1?pinMap(placeIds,{route:true,done:doneArr,h:200}):"")+d.stops.map((s,si)=>(si>0?hopHtml(d.stops[si-1],s):"")+stopHtml(tr,di,si,s,d.region)+edRow(di,si,d.stops.length)).join("")+addRow(tr,di)+'</div>';
  });
  (tr.missing||[]).forEach(m=>{const k=typeof m==="string"?m:m.k,r=typeof m==="string"?tr.region:m.r;if(CATS[k])h+='<p class="miss">'+t().no_partner(CATS[k][lang],regName(r))+'<a href="empresa.html">'+t().invite+'</a></p>'});
  return h+evNear(tr)+'<p class="demo">'+L.checkin_note+'</p>';
}

/* --- passaporte --- */
function passHtml(){
  const L=g(),V=visitedOf();
  let h='<div class="gbox"><h3>🛂 '+L.pass_t+'</h3><p class="hint">'+L.pass_s+'</p></div>';
  Object.keys(RG).forEach(r=>{
    const ids=plsOf(r),n=visInRegion(r),got=stampsOf().includes(r),pct=Math.min(100,Math.round(n/3*100));
    h+='<div class="pass" style="--c:'+RG[r].c+';--c2:'+RG[r].c2+'"><div class="phead"><div class="stamp'+(got?' got':'')+'" style="--p:'+pct+'"><span>'+RG[r].ic+'</span></div><div><h4>'+esc(regName(r))+'</h4><small>'+(got?"✅ "+L.stamp_ok:L.stamp_prog(Math.min(n,3)))+' · '+n+'/'+ids.length+' '+L.collected+'</small></div></div><div class="cgrid">'+
      ids.map(id=>'<button type="button" class="cl'+(V[id]?' on':'')+'" data-act="cl" data-v="'+id+'" style="'+tileStyle(id)+'"><span class="pct sm">'+(V[id]?photoImg(id):"")+'<i>'+(V[id]?PL[id].ic:"❔")+'</i></span><small>'+esc(PL[id].n)+'</small></button>').join("")+'</div></div>';
  });
  return h;
}
/* --- missões --- */
function misHtml(){
  const L=g(),m=missions(),s=curStreak();
  let h='<div class="gbox streakbox"><h3>🔥 '+L.streak_t+'</h3><div class="sdots">';
  for(let i=6;i>=0;i--){const on=s>0&&i<s&&(user.last===todayS()?true:i<s-0)&&(user.last===todayS()?i<s:i<s&&i>=0);h+='<span class="'+(on&&i<Math.min(s,7)?'on':'')+'">'+(on&&i<Math.min(s,7)?"🔥":"·")+'</span>'}
  h+='</div><p class="hint"><b>'+s+'</b> '+L.streak+'</p></div>';
  h+='<div class="gbox"><h3>🎯 '+L.mis_t+'</h3><p class="hint">'+L.mis_s+'</p>'+MIS.map(x=>{const ok=m.done.includes(x[0]),p=x[3](m);return '<div class="mis'+(ok?' ok':'')+'"><div class="mi">'+(ok?"✅":"🎯")+'</div><div class="mb"><b>'+L[x[0]]+'</b><div class="bar sm"><i style="width:'+Math.round(p/x[4]*100)+'%"></i></div></div><span class="rw">'+(ok?L.done:"+"+x[2]+" 🍯")+'</span></div>'}).join("")+'</div>';
  h+='<div class="gbox"><h3>🏅 '+L.ach+'</h3><div class="badges8">'+BDG.map((b,k)=>'<div class="bd'+(user.badges.includes(b[0])?'':' off')+'"><span class="em">'+b[1]+'</span>'+L.bn[k]+'</div>').join("")+'</div></div>';
  return h;
}

/* ---------- eventos ---------- */
document.addEventListener("click",e=>{
  const pn=$("gpanel");if(!pn||!pn.contains(e.target)&&!e.target.closest("#gtabs,#lvCard"))return;
  const tab=e.target.closest("[data-tab]");if(tab){GT=tab.dataset.tab;renderDash();return}
  const pick=e.target.closest("[data-pick]");
  if(pick){const id=pick.dataset.pick;B.favs.has(id)?B.favs.delete(id):B.favs.add(id);const y=window.scrollY;renderDash();window.scrollTo(0,y);return}
  const ck=e.target.closest("[data-ck]");if(ck){doCheckin(ck.dataset.ck);return}
  const a=e.target.closest("[data-act]");if(!a)return;
  const v=a.dataset.v,act=a.dataset.act,y=window.scrollY;
  if(act==="reg"){B.regs.has(v)?B.regs.delete(v):B.regs.add(v);renderDash();window.scrollTo(0,y)}
  else if(act==="inc"){B.days=Math.min(7,B.days+1);renderDash();window.scrollTo(0,y)}
  else if(act==="dec"){B.days=Math.max(Math.max(1,B.regs.size),B.days-1);renderDash();window.scrollTo(0,y)}
  else if(act==="pace"){B.pace=v;renderDash();window.scrollTo(0,y)}
  else if(act==="int"){B.ints.has(v)?B.ints.delete(v):B.ints.add(v);renderDash();window.scrollTo(0,y)}
  else if(act==="gen")generateTrip();
  else if(act==="who"){B.who=v;renderDash();window.scrollTo(0,y)}
  else if(act==="open"){gOpen=v;renderDash()}
  else if(act==="ai-send"){aiSend()}
  else if(/^(tr-del|tr-ren|day-rm|st-add|st-rm|st-up|st-dn)$/.test(act)){tripEdit(act,v)}
  else if(act==="train-go"){trainGo(a.dataset.v)}
  else if(act==="flush-stop"){if(window.flushFrom)flushFrom(v);GT="flush";renderDash();window.scrollTo({top:0,behavior:"smooth"})}
  else if(act==="tab-new"){GT="new";renderDash();window.scrollTo({top:0,behavior:"smooth"})}
  else if(act==="cl"){const id=v;toast(PL[id].ic+" "+PL[id].n+" — "+plDesc(id,lang))}
  else if(act==="share-trip")shareTrip();
  else if(act==="share-pass")sharePass();
});
document.addEventListener("input",e=>{if(e.target&&e.target.id==="g-ask")B.ask=e.target.value});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target&&e.target.closest&&e.target.closest("g.pin")){const p=e.target.closest("[data-pick]");if(p){e.preventDefault();p.dispatchEvent(new MouseEvent("click",{bubbles:true}))}}});

function doCheckin(key){
  const [id,di,si]=key.split("|"),tr=user.trips.find(x=>x.id===id);if(!tr)return;
  const day=tr.days[+di],s=day&&day.stops[+si];if(!s||s.done)return;
  s.done=true;user.checkins++;justDone=key;
  if(s.id)visitedOf()[s.id]=Date.now();
  const m=missions();m.ck++;bumpStreak();
  let xp=20;
  if(day.stops.every(x=>x.done)&&!day.bonus){day.bonus=true;xp+=50;giveBadge("day");setTimeout(()=>toast(t().day_bonus),900)}
  if(user.checkins>=5)giveBadge("five");
  const r=s.id&&PL[s.id]?PL[s.id].r:null;
  if(r&&visInRegion(r)>=3&&!stampsOf().includes(r)){
    stampsOf().push(r);xp+=40;giveBadge("stamp");
    celebrate({big:'<div class="bigstamp" style="--c:'+RG[r].c+'">'+RG[r].ic+'</div>',title:g().stampup,sub:regName(r),c:RG[r].c});
  }
  save();checkMissions();award(xp);
  setTimeout(()=>{justDone=null},1200);
}

/* ---------- compartilhar (imagem para Instagram/stories) ---------- */
function loadImg(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src})}
function fitText(ctx,txt,max){if(ctx.measureText(txt).width<=max)return txt;while(txt.length>1&&ctx.measureText(txt+"…").width>max)txt=txt.slice(0,-1);return txt+"…"}
async function drawCard(o){
  const W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d");
  const grad=c.createLinearGradient(0,0,W,H);grad.addColorStop(0,o.c1);grad.addColorStop(1,o.c2);c.fillStyle=grad;c.fillRect(0,0,W,H);
  c.globalAlpha=.12;c.fillStyle="#fff";for(let y=0;y<H;y+=70)for(let x=(y/70%2)*40;x<W;x+=80){c.beginPath();c.arc(x,y,6,0,7);c.fill()}c.globalAlpha=1;
  const F='"Noto Sans JP","Hiragino Sans","Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",system-ui,sans-serif';
  c.fillStyle="#fff";c.font='800 40px '+F;c.fillText("🐝 Hachi Find",70,110);
  c.font='800 82px '+F;let y=250;
  c.fillText(fitText(c,o.title,940),70,y);
  c.font='500 40px '+F;c.globalAlpha=.9;c.fillText(fitText(c,o.sub,940),70,y+66);c.globalAlpha=1;
  y=410;
  o.items.slice(0,8).forEach(it=>{
    c.fillStyle="rgba(255,255,255,.16)";c.beginPath();c.roundRect(70,y,940,104,28);c.fill();
    c.fillStyle="#fff";c.font='400 52px '+F;c.fillText(it.ic,98,y+70);
    c.font='700 38px '+F;c.fillText(fitText(c,it.t,720),178,y+50);
    if(it.s){c.font='400 28px '+F;c.globalAlpha=.8;c.fillText(fitText(c,it.s,720),178,y+88);c.globalAlpha=1}
    if(it.r){c.font='800 36px '+F;c.textAlign="right";c.fillText(it.r,980,y+66);c.textAlign="left"}
    y+=120;
  });
  const av=await loadImg(AVATAR_IMGS[Math.min(lvIdx(user.points),3)]||AVATAR_IMG);
  if(av){const s=300;c.drawImage(av,W-s-40,H-s-120,s,s*(av.height/av.width))}
  c.fillStyle="#fff";c.font='700 34px '+F;c.fillText(o.foot,70,H-110);
  c.font='500 30px '+F;c.globalAlpha=.85;c.fillText(g().sc_by+" "+location.host,70,H-62);c.globalAlpha=1;
  return cv;
}
async function outCard(cv,name){
  const blob=await new Promise(r=>cv.toBlob(r,"image/png"));if(!blob){toast(g().share_fail);return}
  const file=new File([blob],name,{type:"image/png"});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:"Hachi Find"});shared();return}}catch(e){if(e&&e.name==="AbortError")return}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();toast(g().share_saved);shared();
}
function shared(){if(!user.badges.includes("share")){giveBadge("share");award(10)}}
async function shareTrip(){
  const tr=user.trips.find(x=>x.id===gOpen);if(!tr)return;
  try{
    const rs=tr.regions||[tr.region],c=RG[rs[0]]||RG.tokyo,items=[];
    tr.days.forEach((d,di)=>d.stops.forEach(s=>{const p=s.id&&PL[s.id];items.push({ic:p?p.ic:"📍",t:p?p.n:(s.n||""),s:p?p.ja:"",r:s.done?"✓":""})}));
    const cv=await drawCard({c1:c.c,c2:c.c2,title:rs.map(regName).join(" + "),sub:g().sc_trip+" · "+t().days_n(tr.days.length),items,foot:g().lvl+" "+(lvIdx(user.points)+1)+" · "+g().lv[lvIdx(user.points)]});
    await outCard(cv,"hachi-find-roteiro.png");
  }catch(e){toast(g().share_fail)}
}
async function sharePass(){
  try{
    const items=Object.keys(RG).map(r=>({ic:RG[r].ic,t:regName(r),s:visInRegion(r)+"/"+plsOf(r).length+" "+g().collected,r:stampsOf().includes(r)?"🛂":""}));
    const cv=await drawCard({c1:"#0d1426",c2:"#3a2c8a",title:g().sc_pass,sub:user.name+" · 🍯 "+user.points,items,foot:g().lvl+" "+(lvIdx(user.points)+1)+" · "+g().lv[lvIdx(user.points)]});
    await outCard(cv,"hachi-find-passaporte.png");
  }catch(e){toast(g().share_fail)}
}


/* ---------- especialista em turismo: interpretação do pedido, dicas e eventos ---------- */
const nrm=x=>String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const STOPW=new Set(["ramen","alley","kaikan","shrine","temple","park","street","castle","town","station","garden","market","museum","lake","springs","village","bridge","river","mount","stairs","tokyo","osaka","kyoto","sapporo","hokkaido","gunma","kansai","japan","taisha","onsen","stone","historical","radio"]);
const INT_KW={
 food:["ramen","sushi","comer","comida","restaurante","gastronomia","food","eat","restaurant","gyoza","takoyaki","okonomiyaki","soba","udon","tempura","wagyu","comida","食","ラーメン","美食","吃","拉面","comer","cenar"],
 culture:["templo","santuario","santuário","museu","museo","historia","história","castelo","temple","shrine","museum","history","castle","寺","神社","城","博物","寺庙","庙","castillo"],
 nature:["natureza","lago","montanha","parque","trilha","cachoeira","nature","lake","mountain","hike","waterfall","自然","湖","山","公園","公园","naturaleza","montaña"],
 anime:["anime","manga","mangá","akihabara","otaku","cosplay","アニメ","漫画","动漫"],
 shopping:["compras","shopping","loja","lojas","souvenir","lembrancinha","買い物","购物","tiendas","compras"],
 onsen:["onsen","banho","termal","hot spring","温泉","泡温泉","aguas termales"]};
const REG_KW={tokyo:["tokyo","toquio","tóquio","tokio","東京","东京","shibuya","shinjuku","asakusa","akihabara","harajuku"],kansai:["kansai","osaka","kyoto","quioto","kioto","大阪","京都","nara","kobe","uji","fushimi","dotonbori"],hokkaido:["hokkaido","sapporo","otaru","北海道","札幌","niseko"],chubu:["nagoya","名古屋","ghibli","ジブリ","shirakawa","白川","nabana"],fuji:["fuji","富士","kawaguchi","河口湖","chureito"],yokohama:["yokohama","横浜","kamakura","鎌倉","enoshima","江の島","slam dunk"],hiroshima:["hiroshima","広島","広岛","miyajima","宮島","宫岛"],fukuoka:["fukuoka","福岡","福冈","hakata","博多","dazaifu"],okinawa:["okinawa","沖縄","冲绳","naha","那覇","churaumi"]};
function parseAsk(txt){
  const out={favs:new Set(),ints:new Set(),regs:new Set(),days:0,pace:"",who:""},q=" "+nrm(txt)+" ";
  if(q.trim().length<2)return out;
  const dm=String(txt).match(/(\d{1,2})\s*(dias?|days?|noches|d[ií]as|日|天|nights?|noites?)/i)||String(txt).match(/(\d{1,2})\s*泊/);
  if(dm){out.days=Math.min(7,Math.max(1,+dm[1]))}
  else if(/fim de semana|weekend|fin de semana|週末|周末/i.test(txt))out.days=2;
  if(/sem pressa|calm|tranquil|relax|descans|crian[cç]a|kids|children|ni[nñ]os|beb[eê]|idos|senior|elderly|sem andar|pouco andar|のんびり|ゆっくり|子供|子連れ|轻松|慢|孩子|despacio|poco caminar/i.test(txt))out.pace="relaxed";
  else if(/intens|muito|tudo|aproveitar ao m[aá]ximo|packed|as much|busy|fast|詰め込|たくさん|充实|多玩|mucho|todo lo posible/i.test(txt))out.pace="intense";
  if(/moro no jap|vivo no jap|resident|i live in japan|在住|住んでいます|住在日本|vivo en jap/i.test(txt))out.who="res";
  else if(/turista|tourist|visitante|first time|primeira vez|旅行|观光|游客|turismo/i.test(txt))out.who="tour";
  Object.keys(INT_KW).forEach(k=>{if(INT_KW[k].some(w=>q.includes(nrm(w))))out.ints.add(k)});
  Object.keys(REG_KW).forEach(r=>{if(REG_KW[r].some(w=>q.includes(nrm(w))))out.regs.add(r)});
  PL_IDS.forEach(id=>{
    const p=PL[id],full=nrm(p.n);
    if(q.includes(full)||(p.ja&&String(txt).includes(p.ja))){out.favs.add(id);return}
    const toks=full.split(/[^a-z0-9]+/).filter(w=>w.length>=4&&!STOPW.has(w));
    if(toks.some(w=>q.includes(" "+w)||q.includes(w+" ")||q.includes(w)))out.favs.add(id);
  });
  return out;
}
const TP={
 tour:{pt:["Compre um cartão IC (Suica/ICOCA): serve em trens, ônibus e lojas.","Leve dinheiro em ienes: templos, barracas e cidades pequenas muitas vezes não aceitam cartão.","Tire os sapatos onde pedirem e leve o lixo com você: há poucas lixeiras nas ruas.","Mostre o passaporte nas lojas com isenção de imposto (tax-free) e confira o horário do último trem."],
  en:["Get an IC card (Suica/ICOCA) for trains, buses and shops.","Carry yen in cash: temples, stalls and small towns often don't take cards.","Take your shoes off where asked and carry your trash: public bins are rare.","Show your passport at tax-free shops and check the last train time."],
  ja:["ICカード（Suica/ICOCA）があると電車・バス・買い物に便利です。","寺社・屋台・小さな町では現金が必要なことが多いです。","指示のある場所では靴を脱ぎ、ゴミは持ち帰りましょう。","免税店ではパスポートを提示。終電の時間も確認を。"],
  zh:["准备一张交通卡（Suica/ICOCA），可用于电车、巴士和购物。","随身带日元现金：寺庙、小摊和小城镇常常不能刷卡。","按要求脱鞋，垃圾请自行带走，街上垃圾桶很少。","免税店请出示护照，并确认末班车时间。"],
  es:["Consigue una tarjeta IC (Suica/ICOCA) para trenes, buses y tiendas.","Lleva efectivo en yenes: templos, puestos y pueblos pequeños a menudo no aceptan tarjeta.","Quítate los zapatos donde lo pidan y lleva tu basura: hay pocos botes en la calle.","Muestra el pasaporte en tiendas tax-free y revisa el horario del último tren."]},
 res:{pt:["Fins de semana e feriados lotam os pontos turísticos e os estacionamentos: prefira dias úteis ou chegue cedo.","De carro, confira pedágios e ETC; em montanha, veja se a estrada está aberta.","Para onsen e restaurantes famosos, reserve com antecedência.","Dê uma passada em um michi-no-eki (parada de beira de estrada) para comida e produtos locais."],
  en:["Weekends and holidays pack sights and parking lots: go on weekdays or early.","If you drive, check tolls and ETC; on mountain roads, check they're open.","Book ahead for onsen and popular restaurants.","Stop at a michi-no-eki (roadside station) for local food and products."],
  ja:["週末・祝日は観光地も駐車場も混みます。平日か早めの時間がおすすめ。","車なら料金所・ETCを確認し、山道は通行止めがないか事前にチェック。","人気の温泉やレストランは予約を。","道の駅で地元グルメやお土産を楽しみましょう。"],
  zh:["周末和节假日景点与停车场都很拥挤，建议工作日或早点出发。","自驾请确认过路费和 ETC；山路要先确认是否封闭。","热门温泉和餐厅请提前预约。","可顺道去「道之驿」品尝本地美食、买特产。"],
  es:["Fines de semana y feriados llenan atracciones y estacionamientos: ve entre semana o temprano.","Si conduces, revisa peajes y ETC; en montaña, confirma que la ruta esté abierta.","Reserva con tiempo onsen y restaurantes populares.","Pasa por un michi-no-eki (parada de carretera) para comida y productos locales."]},
 reg:{tokyo:{pt:"Tóquio: evite os trens lotados entre 7h30 e 9h30.",en:"Tokyo: avoid packed trains between 7:30 and 9:30.",ja:"東京：7:30〜9:30の通勤ラッシュは避けましょう。",zh:"东京：避开 7:30–9:30 的通勤高峰。",es:"Tokio: evita los trenes llenos entre las 7:30 y las 9:30."},
  kansai:{pt:"Kansai: Quioto lota; vá aos santuários famosos antes das 8h.",en:"Kansai: Kyoto gets crowded; visit the famous shrines before 8 a.m.",ja:"関西：京都は混雑します。有名な神社は8時前が狙い目。",zh:"关西：京都游客很多，著名神社建议 8 点前到。",es:"Kansai: Kioto se llena; visita los santuarios famosos antes de las 8."},
  hokkaido:{pt:"Hokkaido: as distâncias são grandes; no inverno há neve e gelo nas estradas.",en:"Hokkaido: distances are long; in winter expect snow and ice on roads.",ja:"北海道：移動距離が長く、冬は道路が雪や凍結で危険です。",zh:"北海道：距离很远，冬季道路有积雪和结冰。",es:"Hokkaido: las distancias son largas; en invierno hay nieve y hielo en las rutas."},
  chubu:{pt:"Nagoya: o Ghibli Park exige ingresso com hora marcada; compre com antecedência.",en:"Nagoya: Ghibli Park needs timed tickets; book ahead.",ja:"名古屋：ジブリパークは日時指定の予約制。早めに購入を。",zh:"名古屋：吉卜力公园需预约时段，请提前购票。",es:"Nagoya: Ghibli Park requiere entrada con hora; reserva con tiempo."},
  fuji:{pt:"Fuji: o Monte Fuji costuma ficar escondido por nuvens; a manhã e o inverno dão mais chance de vista limpa.",en:"Fuji: the mountain is often in clouds; mornings and winter give the best chance of a clear view.",ja:"富士山：雲に隠れがち。朝と冬のほうが見える確率が高いです。",zh:"富士山：常被云遮住，清晨和冬季更容易看到。",es:"Fuji: suele estar entre nubes; la mañana y el invierno dan más opciones de verlo."},
  yokohama:{pt:"Yokohama e Kamakura: Kamakura lota nos fins de semana; vá cedo e use o trem Enoden.",en:"Yokohama & Kamakura: Kamakura is packed on weekends; go early and take the Enoden train.",ja:"横浜・鎌倉：鎌倉は週末が混雑。早めに行き、江ノ電を利用しましょう。",zh:"横滨与镰仓：周末镰仓人多，请早出发并乘江之电。",es:"Yokohama y Kamakura: Kamakura se llena los fines de semana; ve temprano y usa el tren Enoden."},
  hiroshima:{pt:"Hiroshima: para Miyajima, confira os horários da balsa e a maré (o portal fica no mar na maré alta).",en:"Hiroshima: for Miyajima, check ferry times and the tide (the torii stands in water at high tide).",ja:"広島：宮島はフェリーの時間と潮位を確認（満潮だと大鳥居が海に浮かびます）。",zh:"广岛：去宫岛请查看渡轮时间与潮汐（涨潮时鸟居立于海中）。",es:"Hiroshima: para Miyajima, revisa los horarios del ferry y la marea (con marea alta el torii queda en el agua)."},
  fukuoka:{pt:"Fukuoka: as barraquinhas (yatai) abrem à noite e lotam; chegue cedo.",en:"Fukuoka: yatai stalls open at night and fill up; arrive early.",ja:"福岡：屋台は夜に営業し混み合います。早めの来店を。",zh:"福冈：屋台夜间营业且很拥挤，请早点去。",es:"Fukuoka: los puestos yatai abren de noche y se llenan; llega temprano."},
  okinawa:{pt:"Okinawa: entre junho e outubro há risco de tufão; veja a previsão antes de viajar.",en:"Okinawa: typhoon risk from June to October; check the forecast before you travel.",ja:"沖縄：6〜10月は台風に注意。出発前に予報を確認しましょう。",zh:"冲绳：6–10 月有台风风险，出行前请查看预报。",es:"Okinawa: de junio a octubre hay riesgo de tifones; revisa el pronóstico antes de viajar."}},
 sea:{newyear:{pt:"Fim de ano: de 29/12 a 3/1 muitos comércios e restaurantes fecham.",en:"New Year: from Dec 29 to Jan 3 many shops and restaurants close.",ja:"年末年始：12/29〜1/3は休業する店が多いです。",zh:"年末年初：12/29–1/3 许多商店和餐厅休息。",es:"Fin de año: del 29/12 al 3/1 muchas tiendas y restaurantes cierran."},
  gw:{pt:"Golden Week: trens e pontos turísticos lotados; reserve com antecedência.",en:"Golden Week: trains and sights are packed; book ahead.",ja:"ゴールデンウィーク：電車も観光地も大混雑。早めの予約を。",zh:"黄金周：电车和景点非常拥挤，请提前预订。",es:"Golden Week: trenes y atracciones llenos; reserva con tiempo."},
  obon:{pt:"Obon: o país viaja; reserve hospedagem e trens com antecedência.",en:"Obon: the whole country travels; book lodging and trains ahead.",ja:"お盆：帰省・旅行で混雑。宿と電車は早めに予約を。",zh:"盂兰盆节：全国出行高峰，请提前订住宿和车票。",es:"Obon: todo el país viaja; reserva alojamiento y trenes con tiempo."},
  sakura:{pt:"Época das cerejeiras: confira a previsão de floração e vá cedo.",en:"Cherry blossom season: check the bloom forecast and go early.",ja:"桜の季節：開花予想を確認し、早めの時間に。",zh:"樱花季：先看开花预报，尽量早去。",es:"Temporada de cerezos: revisa el pronóstico de floración y ve temprano."},
  momiji:{pt:"Folhas de outono: o auge muda cada ano; confira a previsão.",en:"Autumn leaves: the peak shifts each year; check the forecast.",ja:"紅葉：見頃は年によって変わります。予想を確認しましょう。",zh:"红叶：最佳时间每年不同，请查看预报。",es:"Hojas de otoño: el pico cambia cada año; revisa el pronóstico."},
  winter:{pt:"Inverno: leve casaco e luvas; escurece cedo, por volta das 16h30.",en:"Winter: bring a coat and gloves; it gets dark around 4:30 p.m.",ja:"冬：防寒対策を。日没は16:30頃です。",zh:"冬季：带好外套和手套，约 16:30 天黑。",es:"Invierno: lleva abrigo y guantes; oscurece hacia las 16:30."},
  summer:{pt:"Verão: calor e umidade fortes; leve água e programe pausas à sombra.",en:"Summer: hot and humid; carry water and plan shaded breaks.",ja:"夏：猛暑と湿気。水分補給と日陰での休憩を。",zh:"夏季：炎热潮湿，带足水并安排阴凉处休息。",es:"Verano: calor y humedad; lleva agua y planea descansos a la sombra."}}};
function seasonKey(){
  const d=new Date(),m=d.getMonth()+1,x=d.getDate();
  if((m===12&&x>=27)||(m===1&&x<=4))return"newyear";
  if((m===4&&x>=27)||(m===5&&x<=6))return"gw";
  if(m===8&&x>=10&&x<=17)return"obon";
  if(m===3&&x>=20||m===4&&x<=12)return"sakura";
  if(m===11)return"momiji";
  if(m===12||m<=2)return"winter";
  if(m>=7&&m<=8)return"summer";
  return"";
}
function tipsHtml(tr){
  const L=g(),who=tr.who==="res"?"res":"tour",rs=tr.regions||[tr.region];
  const list=[];
  (TP[who][lang]||TP[who].en).slice(0,3).forEach(x=>list.push(x));
  rs.forEach(r=>{const x=TP.reg[r];if(x)list.push(x[lang]||x.en)});
  const sk=seasonKey();if(sk)list.push((TP.sea[sk][lang]||TP.sea[sk].en));
  return '<div class="gbox tipbox"><h4>🧑‍🏫 '+L.tips_t+' · '+(who==="res"?L.who_res:L.who_tour)+'</h4><ul>'+list.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>';
}
const EV_REG={tokyo:["tokyo","yokohama","chiba","saitama","ibaraki"],kansai:["osaka","kyoto","kobe"],hokkaido:["sapporo"],chubu:["nagoya"],fuji:[],yokohama:["yokohama"],hiroshima:["hiroshima"],fukuoka:["fukuoka"],okinawa:[]};
function evNear(tr){
  if(typeof EV==="undefined")return"";
  const m=new Date().getMonth()+1,cities=new Set();(tr.regions||[tr.region]).forEach(r=>(EV_REG[r]||[]).forEach(c=>cities.add(c)));
  const list=EV.filter(e=>e[0]===m&&cities.has(e[3])).sort((a,b)=>a[1]-b[1]).slice(0,4);
  if(!list.length)return"";
  return '<div class="gbox"><h4>📅 '+g().ev_near+'</h4>'+list.map(e=>'<p class="evline"><b>'+esc(evDate(e))+'</b> · '+esc((EV_TYPE[e[4]]||{}).ic||"")+" "+esc(lang==="ja"?e[6]:e[5])+' <small>('+esc((EV_CITY_N[e[3]]||{})[lang]||e[3])+')</small></p>').join("")+'<p class="hint">'+esc((EV_TXT[lang]||EV_TXT.en).info)+'</p></div>';
}
function evPanel(){return '<div class="gbox"><h3 id="evTitle"></h3><p class="hint" id="evSub"></p><div id="evBox"></div></div>'}

Object.assign(G.pt,{tb_ev:"Eventos",who_t:"1 · Você é…",who_tour:"🧳 Turista (vim de fora)",who_res:"🏠 Moro no Japão",who_tour_h:"Dicas para quem chegou há pouco: transporte, dinheiro e etiqueta.",who_res_h:"Passeios de fim de semana, de carro ou trem, sem as armadilhas de turista.",s5:"6 · O que você quer no roteiro?",s5h:"Escreva lugares, comidas ou atividades. A IA procura no nosso catálogo e encaixa nos dias.",ph_want:"Ex.: quero ver o Fushimi Inari, comer ramen, ir a um onsen e passar na Akihabara",ask_t:"Seu pedido",ask_got:"Incluí no roteiro:",ask_none:"Não achei lugares específicos no pedido; montei com base nos seus interesses.",tips_t:"Dicas do especialista",ev_near:"Eventos deste mês perto do roteiro"});
Object.assign(G.en,{tb_ev:"Events",who_t:"1 · You are…",who_tour:"🧳 A visitor (from abroad)",who_res:"🏠 I live in Japan",who_tour_h:"Tips for new arrivals: transport, cash and etiquette.",who_res_h:"Weekend trips by car or train, avoiding tourist traps.",s5:"6 · What do you want in your itinerary?",s5h:"Write places, food or activities. The AI looks in our catalog and fits them into the days.",ph_want:"E.g. I want to see Fushimi Inari, eat ramen, go to an onsen and visit Akihabara",ask_t:"Your request",ask_got:"Included in the itinerary:",ask_none:"I couldn't find specific places in your request, so I built it from your interests.",tips_t:"Expert tips",ev_near:"Events this month near your route"});
Object.assign(G.ja,{tb_ev:"イベント",who_t:"1 · あなたは…",who_tour:"🧳 旅行者（海外から）",who_res:"🏠 日本在住",who_tour_h:"到着したばかりの方へ：交通・現金・マナーのヒント。",who_res_h:"車や電車で行く週末おでかけ。観光客向けの落とし穴を避けて。",s5:"6 · プランに入れたいことは？",s5h:"行きたい場所・食べたいもの・やりたいことを書いてください。AIがカタログから探して日程に組み込みます。",ph_want:"例：伏見稲荷に行きたい、ラーメンを食べたい、温泉と秋葉原にも寄りたい",ask_t:"あなたのリクエスト",ask_got:"プランに入れたもの：",ask_none:"具体的な場所が見つからなかったので、興味に合わせて作成しました。",tips_t:"専門家のヒント",ev_near:"今月のルート周辺のイベント"});
Object.assign(G.zh,{tb_ev:"活动",who_t:"1 · 您是…",who_tour:"🧳 游客（来自国外）",who_res:"🏠 住在日本",who_tour_h:"给新到者的提示：交通、现金和礼仪。",who_res_h:"自驾或坐电车的周末出游，避开游客陷阱。",s5:"6 · 想在行程里加入什么？",s5h:"写下想去的地方、想吃的或想做的事，AI 会在我们的目录里查找并安排进行程。",ph_want:"例如：想去伏见稻荷、吃拉面、泡温泉、逛秋叶原",ask_t:"您的需求",ask_got:"已加入行程：",ask_none:"没有找到具体地点，已根据您的兴趣生成行程。",tips_t:"专家提示",ev_near:"本月路线附近的活动"});
Object.assign(G.es,{tb_ev:"Eventos",who_t:"1 · Eres…",who_tour:"🧳 Turista (vengo de fuera)",who_res:"🏠 Vivo en Japón",who_tour_h:"Consejos para recién llegados: transporte, efectivo y etiqueta.",who_res_h:"Escapadas de fin de semana en coche o tren, sin trampas turísticas.",s5:"6 · ¿Qué quieres en tu itinerario?",s5h:"Escribe lugares, comidas o actividades. La IA busca en nuestro catálogo y los encaja en los días.",ph_want:"Ej.: quiero ver Fushimi Inari, comer ramen, ir a un onsen y pasar por Akihabara",ask_t:"Tu pedido",ask_got:"Incluido en el itinerario:",ask_none:"No encontré lugares concretos en tu pedido; lo armé según tus intereses.",tips_t:"Consejos del experto",ev_near:"Eventos de este mes cerca de tu ruta"});

/* ===== Buscador de trens (abre Jorudan / Google Maps já preenchido) ===== */
const TRD={
pt:{tab:"Trens",t:"🚆 Buscar trem",h:"Digite a estação (ou lugar) de saída e de chegada. O resultado abre no Jorudan ou no Google Maps.",from:"Saída",to:"Chegada",ph1:"Ex.: Shinjuku",ph2:"Ex.: Asakusa",day:"Dia",time:"Hora",dep:"Partir às",arr:"Chegar às",jor:"Buscar no Jorudan",gm:"Buscar no Google Maps",swap:"Inverter",err:"Preencha saída e chegada.",hop:"🚆 Como ir",note:"Dica: no Jorudan, nomes em japonês (新宿) dão resultados mais exatos."},
en:{tab:"Trains",t:"🚆 Train search",h:"Enter the departure and arrival station (or place). Results open in Jorudan or Google Maps.",from:"From",to:"To",ph1:"e.g. Shinjuku",ph2:"e.g. Asakusa",day:"Date",time:"Time",dep:"Depart at",arr:"Arrive by",jor:"Search on Jorudan",gm:"Search on Google Maps",swap:"Swap",err:"Fill in both stations.",hop:"🚆 How to get there",note:"Tip: Jorudan gives the most exact results with Japanese names (新宿)."},
ja:{tab:"電車",t:"🚆 電車を検索",h:"出発駅と到着駅（または場所）を入力してください。結果はジョルダンまたはGoogleマップで開きます。",from:"出発",to:"到着",ph1:"例：新宿",ph2:"例：浅草",day:"日付",time:"時刻",dep:"出発",arr:"到着",jor:"ジョルダンで検索",gm:"Googleマップで検索",swap:"入れ替え",err:"出発と到着を入力してください。",hop:"🚆 行き方",note:"ヒント：ジョルダンは日本語の駅名（新宿）だと正確です。"},
zh:{tab:"电车",t:"🚆 查询电车",h:"输入出发站和到达站（或地点），结果将在Jorudan或谷歌地图中打开。",from:"出发",to:"到达",ph1:"例如：新宿",ph2:"例如：浅草",day:"日期",time:"时间",dep:"出发时间",arr:"到达时间",jor:"在Jorudan搜索",gm:"在谷歌地图搜索",swap:"互换",err:"请填写出发站和到达站。",hop:"🚆 怎么去",note:"提示：Jorudan使用日文站名（新宿）结果更准确。"},
es:{tab:"Trenes",t:"🚆 Buscar tren",h:"Escribe la estación (o lugar) de salida y llegada. El resultado se abre en Jorudan o Google Maps.",from:"Salida",to:"Llegada",ph1:"Ej.: Shinjuku",ph2:"Ej.: Asakusa",day:"Día",time:"Hora",dep:"Salir a las",arr:"Llegar a las",jor:"Buscar en Jorudan",gm:"Buscar en Google Maps",swap:"Invertir",err:"Completa salida y llegada.",hop:"🚆 Cómo llegar",note:"Consejo: en Jorudan los nombres en japonés (新宿) dan resultados más exactos."}
};
function TRN(){return TRD[lang]||TRD.en}
function gmTransit(a,b,when){return "https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(a)+"&destination="+encodeURIComponent(b)+"&travelmode=transit"}
function hopHtml(a,b){
  const pa=a.id&&PL[a.id],pb=b.id&&PL[b.id];if(!pa||!pb)return "";
  return '<a class="hop" target="_blank" rel="noopener" href="'+gmTransit(pa.ja||pa.n,pb.ja||pb.n)+'">'+TRN().hop+' · '+esc(pa.n)+' → '+esc(pb.n)+'</a>';
}
function trainHtml(){
  const T=TRN(),d=new Date(),p=n=>String(n).padStart(2,"0");
  const day=d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate()),tm=p(d.getHours())+":"+p(d.getMinutes());
  return '<div class="gbox trbox"><h3>'+T.t+'</h3><p class="hint">'+T.h+'</p>'+
   '<label class="trl"><span>'+T.from+'</span><input id="tr-a" type="text" maxlength="60" placeholder="'+esc(T.ph1)+'" autocomplete="off"></label>'+
   '<button type="button" class="btn ghost trsw" data-act="train-go" data-v="swap">⇅ '+T.swap+'</button>'+
   '<label class="trl"><span>'+T.to+'</span><input id="tr-b" type="text" maxlength="60" placeholder="'+esc(T.ph2)+'" autocomplete="off"></label>'+
   '<div class="trrow"><label class="trl"><span>'+T.day+'</span><input id="tr-d" type="date" value="'+day+'"></label><label class="trl"><span>'+T.time+'</span><input id="tr-t" type="time" value="'+tm+'"></label></div>'+
   '<div class="chips"><button type="button" class="chip" data-act="train-go" data-v="dep" id="tr-dep" aria-pressed="true">'+T.dep+'</button><button type="button" class="chip" data-act="train-go" data-v="arr" id="tr-arr" aria-pressed="false">'+T.arr+'</button></div>'+
   '<p class="err" id="tr-err" hidden>'+T.err+'</p>'+
   '<button type="button" class="btn gen" data-act="train-go" data-v="jor">'+T.jor+'</button>'+
   '<button type="button" class="btn ghost" style="margin-top:8px;width:100%" data-act="train-go" data-v="gm">'+T.gm+'</button>'+
   '<p class="demo" style="margin-top:10px">'+T.note+'</p></div>';
}
function trainGo(v){
  const A=$("tr-a"),B=$("tr-b");if(!A||!B)return;
  if(v==="swap"){const x=A.value;A.value=B.value;B.value=x;return}
  if(v==="dep"||v==="arr"){$("tr-dep").setAttribute("aria-pressed",v==="dep");$("tr-arr").setAttribute("aria-pressed",v==="arr");return}
  const a=A.value.trim(),b=B.value.trim(),er=$("tr-err");
  if(!a||!b){er.hidden=false;return}er.hidden=true;
  if(v==="gm"){window.open(gmTransit(a,b),"_blank","noopener");return}
  const dv=($("tr-d").value||"").split("-"),tv=($("tr-t").value||"00:00").split(":"),arr=$("tr-arr").getAttribute("aria-pressed")==="true";
  const mm=+tv[1]||0;
  const u="https://www.jorudan.co.jp/norikae/cgi/nori.cgi?eki1="+encodeURIComponent(a)+"&eki2="+encodeURIComponent(b)+"&eki3=&Dym="+dv[0]+dv[1]+"&Ddd="+(+dv[2])+"&Dhh="+(+tv[0])+"&Dmn="+Math.floor(mm/10)+"&Dmn2="+(mm%10)+"&Cway="+(arr?1:0)+"&Cfp=1&Czu=2&C7=1&rf=nr";
  window.open(u,"_blank","noopener");
}

/* ===== Chat com a IA (Claude via função do Supabase) ===== */
const AID={
pt:{t:"🐝 Peça ajustes à IA",ph:"Ex.: troque o dia 2 por algo ao ar livre",send:"Enviar",busy:"Pensando…",off:"A IA ainda está sendo ativada. Tente mais tarde.",lim:"Você usou o limite de hoje. Volte amanhã!",err:"Não consegui agora. Tente de novo.",done:"Roteiro atualizado ✓",login:"Entre na sua conta para usar a IA."},
en:{t:"🐝 Ask the AI to adjust",ph:"e.g. swap day 2 for something outdoors",send:"Send",busy:"Thinking…",off:"The AI is still being activated. Try again later.",lim:"You reached today's limit. Come back tomorrow!",err:"Couldn't do it now. Try again.",done:"Itinerary updated ✓",login:"Log in to use the AI."},
ja:{t:"🐝 AIに調整をお願い",ph:"例：2日目を屋外の予定に変えて",send:"送信",busy:"考え中…",off:"AIは準備中です。後でもう一度お試しください。",lim:"本日の上限に達しました。明日また！",err:"今はできませんでした。もう一度お試しください。",done:"旅程を更新しました ✓",login:"AIを使うにはログインしてください。"},
zh:{t:"🐝 让AI调整行程",ph:"例如：把第2天换成户外活动",send:"发送",busy:"思考中…",off:"AI尚在开通中，请稍后再试。",lim:"今日次数已用完，明天再来！",err:"暂时无法完成，请重试。",done:"行程已更新 ✓",login:"请登录后使用AI。"},
es:{t:"🐝 Pide ajustes a la IA",ph:"Ej.: cambia el día 2 por algo al aire libre",send:"Enviar",busy:"Pensando…",off:"La IA aún se está activando. Inténtalo más tarde.",lim:"Llegaste al límite de hoy. ¡Vuelve mañana!",err:"No pude ahora. Inténtalo de nuevo.",done:"Itinerario actualizado ✓",login:"Inicia sesión para usar la IA."}
};
const AIN=()=>AID[lang]||AID.en;
let aiState={busy:false,msg:""};
function aiBoxHtml(tr){
  const A=AIN();
  return '<div class="gbox aibox"><h4>'+A.t+'</h4><div class="airow"><input id="ai-in" type="text" maxlength="300" placeholder="'+esc(A.ph)+'" autocomplete="off"><button type="button" class="btn" data-act="ai-send">'+A.send+'</button></div><p class="hint" id="ai-out" aria-live="polite">'+esc(aiState.msg)+'</p></div>';
}
function aiOut(m){aiState.msg=m;const o=$("ai-out");if(o)o.textContent=m}
async function aiSend(){
  const A=AIN(),inp=$("ai-in");if(!inp||aiState.busy)return;
  const msg=inp.value.trim();if(!msg)return;
  const tr=user.trips.find(x=>x.id===gOpen);if(!tr)return;
  if(typeof sbToken!=="function")return aiOut(A.err);
  const tok=await sbToken();if(!tok)return aiOut(A.login);
  const regs=tr.regions||[tr.region];
  const catalog=PL_IDS.filter(id=>regs.includes(PL[id].r)).map(id=>({id,n:PL[id].n,t:PL[id].i,m:PL[id].m,lat:PL[id].ll[0],lon:PL[id].ll[1],r:PL[id].r}));
  const days=tr.days.map(d=>d.stops.filter(s=>s.id&&PL[s.id]).map(s=>s.id));
  aiState.busy=true;aiOut(A.busy);
  try{
    const r=await fetch(SB_URL+"/functions/v1/roteiro-ai",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY,Authorization:"Bearer "+tok},body:JSON.stringify({message:msg,lang,days,catalog})});
    if(r.status===503||r.status===404)return aiOut(A.off);
    if(r.status===429)return aiOut(A.lim);
    if(!r.ok)return aiOut(A.err);
    const j=await r.json();let note=String(j.reply||"");
    if(Array.isArray(j.days)&&j.days.length){
      const done=new Set();tr.days.forEach(d=>d.stops.forEach(s=>{if(s.done&&s.id)done.add(s.id)}));
      const nd=j.days.map(ids=>ids.filter(id=>PL[id]).slice(0,5)).filter(a=>a.length).map(ids=>({region:PL[ids[0]].r,bonus:false,stops:ids.map((id,k)=>({id,time:TIMES[ids.length][k],done:done.has(id)}))}));
      if(nd.length){tr.days=nd;tr.short=false;save();aiState.msg=(note+" "+A.done).trim();renderDash();return}
    }
    aiOut(note||A.err);
  }catch(e){aiOut(A.err)}finally{aiState.busy=false}
}
