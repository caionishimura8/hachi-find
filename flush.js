/* Flush: banheiros públicos perto de você (dados do OpenStreetMap via Overpass).
   A localização é usada só nesta busca, no navegador; o Hachi Find não guarda. */
(function(){
const TXT={
pt:{sub:"Banheiros públicos perto de você",gps:"Usar minha localização",stops:"Ou perto de uma parada do seu roteiro",notrip:"Crie um roteiro para escolher uma parada.",radius:"Raio",busy:"Procurando banheiros…",found:n=>n+(n===1?" banheiro encontrado":" banheiros encontrados"),none:"Nenhum banheiro cadastrado neste raio. Aumente o raio ou veja as dicas abaixo.",err:"Não foi possível buscar agora. Tente de novo em instantes.",denied:"Sem acesso à localização. Permita no navegador ou escolha uma parada do roteiro.",unsup:"Este navegador não tem localização. Escolha uma parada do roteiro.",walk:"Ir a pé",free:"Grátis",paid:"Pago",wheel:"Acessível",baby:"Trocador",cust:"Só clientes",name:"Banheiro público",gm:"Abrir no Google Maps",tipt:"Dicas no Japão",t1:"Estações de trem, lojas de conveniência, shoppings e parques costumam ter banheiro. Nas lojas, peça com educação.",t2:"Leve um lencinho: muitos banheiros não têm toalha de papel nem secador.",t3:"Onde fica o banheiro?",src:"Dados © colaboradores do OpenStreetMap. Sua localização é usada só nesta busca e não é guardada.",from_gps:"Perto de você",from_stop:"Perto de ",retry:"Buscar de novo"},
en:{sub:"Public toilets near you",gps:"Use my location",stops:"Or near a stop on your itinerary",notrip:"Create an itinerary to pick a stop.",radius:"Radius",busy:"Looking for toilets…",found:n=>n+(n===1?" toilet found":" toilets found"),none:"No toilets mapped in this radius. Increase the radius or see the tips below.",err:"Could not search right now. Please try again in a moment.",denied:"No access to your location. Allow it in the browser or pick a stop from your itinerary.",unsup:"This browser has no location. Pick a stop from your itinerary.",walk:"Walk there",free:"Free",paid:"Paid",wheel:"Accessible",baby:"Changing table",cust:"Customers only",name:"Public toilet",gm:"Open in Google Maps",tipt:"Tips for Japan",t1:"Train stations, convenience stores, malls and parks usually have restrooms. In shops, ask politely.",t2:"Carry a small hand towel: many restrooms have no paper towels or dryers.",t3:"Where is the restroom?",src:"Data © OpenStreetMap contributors. Your location is used only for this search and is not stored.",from_gps:"Near you",from_stop:"Near ",retry:"Search again"},
ja:{sub:"近くの公共トイレ",gps:"現在地を使う",stops:"または旅程のスポットの近く",notrip:"旅程を作成するとスポットを選べます。",radius:"範囲",busy:"トイレを探しています…",found:n=>n+"件見つかりました",none:"この範囲にトイレが登録されていません。範囲を広げるか、下のヒントをご覧ください。",err:"今は検索できません。しばらくしてからもう一度お試しください。",denied:"位置情報を使えません。ブラウザで許可するか、旅程のスポットを選んでください。",unsup:"このブラウザは位置情報に対応していません。旅程のスポットを選んでください。",walk:"徒歩で行く",free:"無料",paid:"有料",wheel:"バリアフリー",baby:"おむつ交換台",cust:"お客様専用",name:"公共トイレ",gm:"Googleマップで開く",tipt:"日本でのヒント",t1:"駅、コンビニ、商業施設、公園にはたいていトイレがあります。お店では一言お願いしましょう。",t2:"ハンカチを持ち歩くと安心です。ペーパータオルやドライヤーがないトイレも多いです。",t3:"トイレはどこですか？",src:"データ © OpenStreetMap contributors。位置情報はこの検索にのみ使われ、保存されません。",from_gps:"現在地の近く",from_stop:"周辺：",retry:"再検索"},
zh:{sub:"附近的公共厕所",gps:"使用我的位置",stops:"或在行程景点附近",notrip:"创建行程后即可选择景点。",radius:"范围",busy:"正在查找厕所…",found:n=>"找到 "+n+" 个厕所",none:"此范围内没有已标记的厕所。请扩大范围或查看下方提示。",err:"暂时无法搜索，请稍后再试。",denied:"无法获取位置。请在浏览器中允许，或选择行程中的景点。",unsup:"此浏览器不支持定位。请选择行程中的景点。",walk:"步行前往",free:"免费",paid:"收费",wheel:"无障碍",baby:"尿布台",cust:"仅限顾客",name:"公共厕所",gm:"在谷歌地图中打开",tipt:"日本小贴士",t1:"车站、便利店、商场和公园通常都有厕所。在店里请礼貌询问。",t2:"带一块小毛巾：很多厕所没有擦手纸或烘干机。",t3:"洗手间在哪里？",src:"数据 © OpenStreetMap 贡献者。您的位置仅用于本次搜索，不会被保存。",from_gps:"您附近",from_stop:"附近：",retry:"重新搜索"},
es:{sub:"Baños públicos cerca de ti",gps:"Usar mi ubicación",stops:"O cerca de una parada de tu itinerario",notrip:"Crea un itinerario para elegir una parada.",radius:"Radio",busy:"Buscando baños…",found:n=>n+(n===1?" baño encontrado":" baños encontrados"),none:"No hay baños registrados en este radio. Aumenta el radio o mira los consejos de abajo.",err:"No se pudo buscar ahora. Inténtalo de nuevo en un momento.",denied:"Sin acceso a tu ubicación. Permítelo en el navegador o elige una parada del itinerario.",unsup:"Este navegador no tiene ubicación. Elige una parada del itinerario.",walk:"Ir a pie",free:"Gratis",paid:"De pago",wheel:"Accesible",baby:"Cambiador",cust:"Solo clientes",name:"Baño público",gm:"Abrir en Google Maps",tipt:"Consejos en Japón",t1:"Las estaciones de tren, tiendas de conveniencia, centros comerciales y parques suelen tener baño. En las tiendas, pregunta con educación.",t2:"Lleva un pañuelo: muchos baños no tienen toallas de papel ni secador.",t3:"¿Dónde está el baño?",src:"Datos © colaboradores de OpenStreetMap. Tu ubicación se usa solo en esta búsqueda y no se guarda.",from_gps:"Cerca de ti",from_stop:"Cerca de ",retry:"Buscar de nuevo"}};
const X=()=>TXT[lang]||TXT.en;
const EP=["https://overpass-api.de/api/interpreter","https://overpass.kumi.systems/api/interpreter"];
const RADII=[300,500,1000,2000];
const FS={st:"idle",ll:null,label:"",r:500,items:[],err:"",from:null};
let map=null;

if(!document.getElementById("flCss")){const s=document.createElement("style");s.id="flCss";s.textContent=
".fl{--fc:#087f65;--fl:#e6e9ef;background:#fff;border:1px solid var(--fl);border-radius:20px;padding:18px}"+
".fl h3{margin:0 0 2px;font-size:22px;display:flex;align-items:center;gap:8px}.fl .fsub{margin:0 0 14px;color:#5b6475;font-size:14.5px}"+
".fl .flgo{width:100%;min-height:52px;border:0;border-radius:14px;background:var(--fc);color:#fff;font:inherit;font-weight:800;font-size:16px;cursor:pointer}"+
".fl .flgo:disabled{opacity:.6}.fl h4{margin:16px 0 8px;font-size:13px;letter-spacing:.02em;color:#5b6475;font-weight:700}"+
".fl .flch{display:flex;flex-wrap:wrap;gap:8px}.fl .flc{border:1px solid var(--fl);background:#fff;color:#0d1426;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;min-height:38px}"+
".fl .flc[aria-pressed=true]{background:#e8f5f1;border-color:var(--fc);color:#065a48}"+
".fl .flmsg{margin:14px 0 0;padding:12px 14px;border-radius:14px;background:#f6f7f9;color:#37404f;font-size:14.5px}.fl .flmsg.bad{background:#fff3f1;color:#8a2a1f}"+
".fl .flmap{height:210px;border-radius:16px;overflow:hidden;margin-top:14px;border:1px solid var(--fl)}"+
".fl .flhd{margin:16px 0 8px;font-weight:800;font-size:15px}.fl .flls{display:grid;gap:10px;margin:0;padding:0;list-style:none}"+
".fl .fli{display:flex;gap:12px;align-items:center;border:1px solid var(--fl);border-radius:16px;padding:12px}"+
".fl .fld{min-width:62px;text-align:center;font-weight:800;color:var(--fc);font-size:17px;line-height:1.1}.fl .fld small{display:block;font-size:11px;font-weight:600;color:#5b6475}"+
".fl .flb{flex:1;min-width:0}.fl .flb b{display:block;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
".fl .fltg{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}.fl .fltg span{background:#f1f3f6;border-radius:8px;padding:3px 8px;font-size:12px;font-weight:600;color:#37404f}"+
".fl .flw{flex:0 0 auto;text-decoration:none;border:1px solid var(--fc);color:var(--fc);border-radius:12px;padding:9px 12px;font-weight:700;font-size:13.5px;background:#fff}"+
".fl .fltips{margin:0;padding:0 0 0 18px;color:#37404f;font-size:14.5px;line-height:1.5}.fl .fltips li{margin:6px 0}"+
".fl .flph{margin-top:10px;padding:12px;border-radius:14px;background:#e8f5f1;color:#065a48}.fl .flph b{display:block;font-size:17px}.fl .flph small{opacity:.8}"+
".fl .flsrc{margin:14px 0 0;font-size:12px;color:#7a8394}.fl .flgm{display:inline-block;margin-top:10px;color:var(--fc);font-weight:700;font-size:14px}"+
".flmk{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#087f65;color:#fff;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3);font-size:15px}"+
".flme{width:16px;height:16px;border-radius:50%;background:#2563eb;border:3px solid #fff;box-shadow:0 0 0 4px rgba(37,99,235,.25)}";
document.head.appendChild(s)}

const rad=d=>d*Math.PI/180;
function dist(a,b){const R=6371000,dl=rad(b[0]-a[0]),dn=rad(b[1]-a[1]),x=Math.sin(dl/2)**2+Math.cos(rad(a[0]))*Math.cos(rad(b[0]))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))}
const fmt=m=>m<1000?Math.round(m/10)*10+" m":(m/1000).toFixed(1)+" km";

async function query(ll,r){
  const key="hf-fl:"+ll[0].toFixed(3)+","+ll[1].toFixed(3)+":"+r;
  try{const c=JSON.parse(sessionStorage.getItem(key)||"null");if(c&&Date.now()-c.t<600000)return c.d}catch(e){}
  const q='[out:json][timeout:20];nwr["amenity"="toilets"](around:'+r+','+ll[0].toFixed(5)+','+ll[1].toFixed(5)+');out center tags 120;';
  let last;
  for(const ep of EP){
    try{
      const res=await fetch(ep,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"data="+encodeURIComponent(q),signal:AbortSignal.timeout(16000)});
      if(!res.ok)throw new Error("http "+res.status);
      const js=await res.json(),d=js.elements||[];
      try{sessionStorage.setItem(key,JSON.stringify({t:Date.now(),d}))}catch(e){}
      return d;
    }catch(e){last=e}
  }
  throw last;
}
function parse(els,ll){
  const seen=new Set(),out=[];
  for(const e of els){
    const t=e.tags||{},la=e.lat??(e.center&&e.center.lat),lo=e.lon??(e.center&&e.center.lon);
    if(la==null||lo==null)continue;
    if(t.access==="private"||t.access==="no")continue;
    const k=la.toFixed(5)+","+lo.toFixed(5);if(seen.has(k))continue;seen.add(k);
    const nm=(lang==="ja"?t["name:ja"]||t.name:lang==="en"?t["name:en"]||t.name:t["name:"+lang]||t["name:en"]||t.name)||t.operator||"";
    out.push({ll:[la,lo],d:dist(ll,[la,lo]),name:nm,fee:t.fee,wc:t.wheelchair,baby:t.changing_table&&t.changing_table!=="no",cust:t.access==="customers",hrs:t.opening_hours||""});
  }
  return out.sort((a,b)=>a.d-b.d).slice(0,30);
}
function currentStops(){
  const trs=(typeof user!=="undefined"&&user&&user.trips)||[];
  const tr=trs.find(x=>x.id===(typeof gOpen!=="undefined"?gOpen:null))||trs[0];if(!tr)return[];
  const ids=[];(tr.days||[]).forEach(d=>(d.stops||[]).forEach(s=>{if(s.id&&typeof PL!=="undefined"&&PL[s.id]&&!ids.includes(s.id))ids.push(s.id)}));
  return ids;
}
async function search(ll,label,via){
  FS.ll=ll;FS.label=label;FS.st="busy";FS.err="";render();
  try{hfTrack("flush_search",{via:via,r:FS.r})}catch(e){}
  try{FS.items=parse(await query(ll,FS.r),ll);FS.st="ok"}catch(e){FS.st="err";FS.err=X().err}
  render();
}
function useGps(){
  if(!navigator.geolocation){FS.st="err";FS.err=X().unsup;render();return}
  FS.st="busy";render();
  navigator.geolocation.getCurrentPosition(p=>search([p.coords.latitude,p.coords.longitude],X().from_gps,"gps"),()=>{FS.st="err";FS.err=X().denied;render()},{enableHighAccuracy:true,timeout:12000,maximumAge:60000});
}
function drawMap(){
  const box=document.getElementById("flMap");if(map){try{map.remove()}catch(e){}map=null}
  if(!box||!window.L||!FS.ll)return;
  try{
    map=L.map(box,{scrollWheelZoom:false,dragging:!L.Browser.mobile,attributionControl:true});
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(map);
    const pts=[FS.ll];
    L.marker(FS.ll,{icon:L.divIcon({className:"",html:'<div class="flme"></div>',iconSize:[16,16],iconAnchor:[8,8]}),interactive:false}).addTo(map);
    FS.items.forEach(it=>{pts.push(it.ll);L.marker(it.ll,{icon:L.divIcon({className:"",html:'<div class="flmk">🚻</div>',iconSize:[30,30],iconAnchor:[15,15]})}).addTo(map)});
    if(pts.length===1)map.setView(FS.ll,16);else map.fitBounds(pts,{padding:[28,28],maxZoom:17});
    setTimeout(()=>map&&map.invalidateSize(),60);
  }catch(e){box.remove()}
}
function render(){
  const root=document.getElementById("flBox");if(!root)return;
  const T=X(),stops=currentStops();
  let h='<h3>🚻 Flush</h3><p class="fsub">'+esc(T.sub)+'</p>'+
   '<button type="button" class="flgo" data-fl="gps"'+(FS.st==="busy"?" disabled":"")+'>📍 '+esc(T.gps)+'</button>'+
   '<h4>'+esc(T.stops)+'</h4>'+(stops.length?'<div class="flch">'+stops.map(id=>'<button type="button" class="flc" data-fl="stop" data-id="'+id+'" aria-pressed="'+(FS.from===id)+'">'+esc(PL[id].ic+" "+PL[id].n)+'</button>').join("")+'</div>':'<p class="fsub" style="margin:0">'+esc(T.notrip)+'</p>')+
   '<h4>'+esc(T.radius)+'</h4><div class="flch">'+RADII.map(r=>'<button type="button" class="flc" data-fl="r" data-r="'+r+'" aria-pressed="'+(FS.r===r)+'">'+(r<1000?r+" m":(r/1000)+" km")+'</button>').join("")+'</div>';
  if(FS.st==="busy")h+='<p class="flmsg">⏳ '+esc(T.busy)+'</p>';
  if(FS.st==="err")h+='<p class="flmsg bad">'+esc(FS.err)+'</p>'+(FS.ll?'<button type="button" class="flc" style="margin-top:10px" data-fl="retry">↻ '+esc(T.retry)+'</button>':'');
  if(FS.st==="ok"){
    h+='<div class="flhd">'+esc(FS.label)+' · '+esc(T.found(FS.items.length))+'</div>';
    if(FS.items.length){
      h+='<div class="flmap" id="flMap"></div><ul class="flls">'+FS.items.map(it=>{
        const tg=[];
        if(it.fee==="no")tg.push("🆓 "+T.free);else if(it.fee==="yes")tg.push("💴 "+T.paid);
        if(it.wc==="yes"||it.wc==="designated")tg.push("♿ "+T.wheel);
        if(it.baby)tg.push("👶 "+T.baby);
        if(it.cust)tg.push("🏪 "+T.cust);
        if(it.hrs)tg.push("🕒 "+it.hrs.slice(0,40));
        const url="https://www.google.com/maps/dir/?api=1&travelmode=walking&destination="+it.ll[0]+","+it.ll[1];
        return '<li class="fli"><div class="fld">'+fmt(it.d)+'</div><div class="flb"><b>'+esc(it.name||T.name)+'</b>'+(tg.length?'<div class="fltg">'+tg.map(x=>'<span>'+esc(x)+'</span>').join("")+'</div>':'')+'</div><a class="flw" target="_blank" rel="noopener" href="'+url+'">'+esc(T.walk)+'</a></li>';
      }).join("")+'</ul>';
    }else h+='<p class="flmsg">'+esc(T.none)+'</p>';
    h+='<a class="flgm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(lang==="ja"?"公衆トイレ":"public toilet")+'&query_place_id=&center='+FS.ll[0]+','+FS.ll[1]+'">🗺️ '+esc(T.gm)+'</a>';
  }
  h+='<h4>'+esc(T.tipt)+'</h4><ul class="fltips"><li>'+esc(T.t1)+'</li><li>'+esc(T.t2)+'</li></ul><div class="flph"><small>'+esc(T.t3)+'</small><b>お手洗いはどこですか？</b><small>Otearai wa doko desu ka?</small></div>'+
   '<p class="flsrc">'+esc(T.src)+'</p>';
  root.innerHTML=h;
  if(FS.st==="ok"&&FS.items.length)drawMap();
}
window.flushPanel=()=>'<div class="fl" id="flBox"></div>';
window.flushRender=()=>{render()};
window.flushFrom=id=>{if(typeof PL!=="undefined"&&PL[id]){FS.from=id;FS.r=Math.max(FS.r,500);window._flAuto=id}};
window.flushAuto=()=>{const id=window._flAuto;if(!id)return;window._flAuto=null;if(typeof PL!=="undefined"&&PL[id])search(PL[id].ll.slice(),X().from_stop+PL[id].n,"stop")};
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-fl]");if(!b||!document.getElementById("flBox"))return;
  const k=b.dataset.fl;
  if(k==="gps"){FS.from=null;useGps()}
  else if(k==="stop"){const id=b.dataset.id;FS.from=id;search(PL[id].ll.slice(),X().from_stop+PL[id].n,"stop")}
  else if(k==="r"){FS.r=+b.dataset.r;if(FS.ll&&FS.st!=="busy")search(FS.ll,FS.label,"radius");else render()}
  else if(k==="retry"&&FS.ll)search(FS.ll,FS.label,"retry");
});
})();
