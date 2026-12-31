/* ===== Medição (GA4). Cole o ID de medição (G-XXXXXXXXXX) em GA_ID para ativar. Sem ID, nada é carregado nem enviado. ===== */
const GA_ID="G-XDMML1CFSL";
window.dataLayer=window.dataLayer||[];
function hfTrack(name,params){
  if(!GA_ID)return;
  try{if(typeof window.gtag==="function")window.gtag("event",name,Object.assign({lang:window.__hl||""},params||{}))}catch(e){}
}
if(GA_ID&&/^G-[A-Z0-9]{6,14}$/.test(GA_ID)){
  window.gtag=function(){window.dataLayer.push(arguments)};
  const g=document.createElement("script");g.async=true;g.src="https://www.googletagmanager.com/gtag/js?id="+GA_ID;document.head.appendChild(g);
  window.gtag("js",new Date());window.gtag("config",GA_ID,{anonymize_ip:true});
}
/* Hachi Find: partes compartilhadas entre as páginas (idiomas, menu, logo, listas) */
const LANGS=[{c:"pt",f:"🇧🇷",n:"Português"},{c:"en",f:"🇺🇸",n:"English"},{c:"ja",f:"🇯🇵",n:"日本語"},{c:"zh",f:"🇨🇳",n:"中文"},{c:"es",f:"🇪🇸",n:"Español"}];
const HTML_LANG={pt:"pt-BR",en:"en",ja:"ja",zh:"zh-CN",es:"es"};
const CATS={
  eletricista:{t:"s",ic:"⚡",bg:"#f6b800",pt:"Eletricista",en:"Electrician",ja:"電気工事",zh:"电工",es:"Electricista"},
  encanador:{t:"s",ic:"🔧",bg:"#2fb7ea",pt:"Encanador",en:"Plumber",ja:"水道工事",zh:"水管工",es:"Fontanero"},
  mecanico:{t:"s",ic:"🚗",bg:"#ff7b54",pt:"Mecânico",en:"Auto repair",ja:"自動車整備",zh:"汽车维修",es:"Mecánico"},
  reformas:{t:"s",ic:"🏗️",bg:"#e9892f",pt:"Reformas e obras",en:"Renovation & building",ja:"リフォーム・建設",zh:"装修与施工",es:"Reformas y obras"},
  limpeza:{t:"s",ic:"🧹",bg:"#22b8a8",pt:"Limpeza",en:"Cleaning",ja:"清掃",zh:"清洁服务",es:"Limpieza"},
  mudanca:{t:"s",ic:"🚚",bg:"#5b5fcf",pt:"Mudança e transporte",en:"Moving & delivery",ja:"引越し・運送",zh:"搬家与运输",es:"Mudanzas y transporte"},
  traducao:{t:"s",ic:"🌐",bg:"#3f6ee8",pt:"Tradução e documentos",en:"Translation & paperwork",ja:"翻訳・行政書士",zh:"翻译与文书",es:"Traducción y trámites"},
  investimento:{t:"s",ic:"📈",bg:"#2f9e44",pt:"Investimentos",en:"Investments",ja:"投資",zh:"投资",es:"Inversiones"},
  contabilidade:{t:"s",ic:"🧾",bg:"#12b886",pt:"Contabilidade e impostos",en:"Accounting & tax",ja:"会計・税務",zh:"会计与税务",es:"Contabilidad e impuestos"},
  beleza:{t:"s",ic:"💇",bg:"#ff7fa5",pt:"Beleza",en:"Beauty",ja:"美容",zh:"美容美发",es:"Belleza"},
  barbeiro:{t:"s",ic:"💈",bg:"#1d3557",pt:"Barbeiro",en:"Barber",ja:"理容室・バーバー",zh:"理发店",es:"Barbero"},
  dentista:{t:"s",ic:"🦷",bg:"#4cc9f0",pt:"Dentista",en:"Dentist",ja:"歯科",zh:"牙科",es:"Dentista"},
  advogado:{t:"s",ic:"⚖️",bg:"#6c584c",pt:"Advogado e vistos",en:"Lawyer & visas",ja:"弁護士・ビザ",zh:"律师与签证",es:"Abogado y visas"},
  seguros:{t:"s",ic:"🛡️",bg:"#0b7285",pt:"Seguros",en:"Insurance",ja:"保険",zh:"保险",es:"Seguros"},
  jardinagem:{t:"s",ic:"🌿",bg:"#40916c",pt:"Jardinagem e paisagismo",en:"Gardening & landscaping",ja:"造園・庭仕事",zh:"园艺与绿化",es:"Jardinería"},
  infantil:{t:"s",ic:"🧒",bg:"#f77f00",pt:"Escola e cuidado infantil",en:"Childcare & kids",ja:"保育・こども",zh:"托育与儿童",es:"Cuidado infantil"},
  confeitaria:{t:"p",ic:"🎂",bg:"#e5989b",pt:"Doces e confeitaria",en:"Cakes & sweets",ja:"ケーキ・お菓子",zh:"蛋糕与甜点",es:"Pasteles y dulces"},
  manicure:{t:"s",ic:"💅",bg:"#c9184a",pt:"Manicure e unhas",en:"Nails & manicure",ja:"ネイル",zh:"美甲",es:"Manicura y uñas"},
  tatuagem:{t:"s",ic:"🖋️",bg:"#343a40",pt:"Tatuagem e piercing",en:"Tattoo & piercing",ja:"タトゥー・ピアス",zh:"纹身与穿孔",es:"Tatuajes y piercing"},
  saude:{t:"s",ic:"🩺",bg:"#ef4f73",pt:"Saúde e clínicas",en:"Health & clinics",ja:"医療・クリニック",zh:"健康与诊所",es:"Salud y clínicas"},
  aulas:{t:"s",ic:"🎓",bg:"#9b5de5",pt:"Aulas e cursos",en:"Lessons & courses",ja:"教室・レッスン",zh:"课程与培训",es:"Clases y cursos"},
  ti:{t:"s",ic:"💻",bg:"#00a6e8",pt:"Informática e sites",en:"IT & websites",ja:"IT・ウェブ制作",zh:"电脑与网站",es:"Informática y webs"},
  eventos:{t:"s",ic:"🎉",bg:"#ee5bb2",pt:"Festas e eventos",en:"Parties & events",ja:"イベント・パーティー",zh:"活动与派对",es:"Fiestas y eventos"},
  fotografia:{t:"s",ic:"📷",bg:"#7b3fc4",pt:"Foto e vídeo",en:"Photo & video",ja:"写真・動画",zh:"摄影与视频",es:"Foto y vídeo"},
  restaurante:{t:"s",ic:"🍽️",bg:"#ff9f1c",pt:"Restaurantes",en:"Restaurants",ja:"飲食",zh:"餐厅",es:"Restaurantes"},
  cafe:{t:"s",ic:"☕",bg:"#a0693b",pt:"Cafeterias",en:"Cafés",ja:"カフェ",zh:"咖啡馆",es:"Cafeterías"},
  imoveis:{t:"s",ic:"🏠",bg:"#3a86ff",pt:"Imobiliária",en:"Real estate",ja:"不動産",zh:"房产中介",es:"Inmobiliaria"},
  hospedagem:{t:"s",ic:"🏨",bg:"#3a9ad9",pt:"Hospedagem e turismo",en:"Lodging & tours",ja:"宿泊・観光",zh:"住宿与旅游",es:"Alojamiento y turismo"},
  academia:{t:"s",ic:"🏋️",bg:"#e85d04",pt:"Academia e esportes",en:"Gyms & sports",ja:"ジム・スポーツ",zh:"健身与运动",es:"Gimnasio y deportes"},
  trabalho:{t:"s",ic:"💼",bg:"#5c677d",pt:"Emprego e agências",en:"Jobs & staffing",ja:"求人・人材派遣",zh:"招聘与派遣",es:"Empleo y agencias"},
  mercado:{t:"p",ic:"🛒",bg:"#37b24d",pt:"Mercado e alimentos",en:"Groceries & food",ja:"食料品・スーパー",zh:"超市与食品",es:"Supermercado y alimentos"},
  carros:{t:"p",ic:"🚙",bg:"#e63946",pt:"Carros e motos",en:"Cars & motorcycles",ja:"自動車・バイク",zh:"汽车与摩托车",es:"Autos y motos"},
  eletronicos:{t:"p",ic:"📱",bg:"#4361ee",pt:"Eletrônicos e celulares",en:"Electronics & phones",ja:"家電・スマホ",zh:"电子产品与手机",es:"Electrónica y celulares"},
  moveis:{t:"p",ic:"🛋️",bg:"#b9722c",pt:"Móveis e casa",en:"Furniture & home",ja:"家具・生活用品",zh:"家具与家居",es:"Muebles y hogar"},
  moda:{t:"p",ic:"👗",bg:"#ff5d8f",pt:"Moda e acessórios",en:"Fashion & accessories",ja:"ファッション",zh:"服饰与配件",es:"Moda y accesorios"},
  cosmeticos:{t:"p",ic:"💄",bg:"#d62839",pt:"Cosméticos",en:"Cosmetics",ja:"コスメ",zh:"化妆品",es:"Cosméticos"},
  pets:{t:"p",ic:"🐶",bg:"#f2a900",pt:"Pets",en:"Pets",ja:"ペット",zh:"宠物",es:"Mascotas"},
  presentes:{t:"p",ic:"🎁",bg:"#8338ec",pt:"Presentes e artesanato",en:"Gifts & crafts",ja:"ギフト・ハンドメイド",zh:"礼品与手工艺",es:"Regalos y artesanía"}
};
const CITIES={
  ota:{pt:"Ota",en:"Ota",ja:"太田市",zh:"太田市"},
  isesaki:{pt:"Isesaki",en:"Isesaki",ja:"伊勢崎市",zh:"伊势崎市"},
  takasaki:{pt:"Takasaki",en:"Takasaki",ja:"高崎市",zh:"高崎市"},
  maebashi:{pt:"Maebashi",en:"Maebashi",ja:"前橋市",zh:"前桥市"},
  oizumi:{pt:"Oizumi",en:"Oizumi",ja:"大泉町",zh:"大泉町"}
};
const BEE='<svg class="bee" viewBox="0 10 200 150" width="44" height="33" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"><path d="M92 48C88 34 80 28 70 22"/><path d="M108 48C112 34 120 28 130 22"/></g><circle cx="68" cy="21" r="6" fill="currentColor"/><circle cx="132" cy="21" r="6" fill="currentColor"/><path d="M100 72C130 32 180 32 180 72C180 112 130 112 100 72C70 32 20 32 20 72C20 112 70 112 100 72Z" fill="none" stroke="currentColor" stroke-width="20"/><path d="M48.75 102C65 102 85 92 100 72C130 32 180 32 180 72C180 112 130 112 100 72" fill="none" stroke="#f4b400" stroke-width="20"/><path d="M83 62C83 40 117 40 117 62L100 70Z" fill="currentColor"/><path d="M72 118Q100 104 128 118" fill="none" stroke="#f4b400" stroke-width="9" stroke-linecap="round"/><path d="M84 128Q100 121 116 128L100 152Z" fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg>';

function esc(t){return String(t).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]))}
function lsGet(k,def){try{const v=localStorage.getItem(k);return v===null?def:JSON.parse(v)}catch(e){return def}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
const SEO={"para-empresas": {"pt": ["Para empresas · Hachi Find", "Receba pedidos de clientes estrangeiros sem barreira de idioma. Taxa única de ¥11.000 (税込), sem mensalidade."], "en": ["For businesses · Hachi Find", "Get inquiries from foreign customers without the language barrier. One-time ¥11,000 fee (tax included), no monthly fee."], "ja": ["企業の皆さまへ · Hachi Find", "外国人のお客様からの問い合わせを、言語の壁なく受け取る。掲載料は一回のみ11,000円（税込）、月額費用なし。"], "zh": ["企业专区 · Hachi Find", "无语言障碍地接收外国客户咨询。一次性登记费11,000日元（含税），无月费。"], "es": ["Para empresas · Hachi Find", "Recibe consultas de clientes extranjeros sin barrera de idioma. Cuota única de ¥11.000 (impuestos incluidos), sin mensualidad."]}, "index": {"pt": ["Hachi Find — Empresas e serviços no Japão no seu idioma", "Encontre empresas no Japão e envie mensagem no seu idioma. A IA traduz e faz a ponte com a empresa."], "en": ["Hachi Find — Businesses and services in Japan, in your language", "Find businesses in Japan and message them in your language. AI translates and bridges the gap with the business."], "ja": ["Hachi Find｜日本の企業・サービスを、あなたの言語で", "日本在住の外国人の方が自国語で企業を探し、メッセージで問い合わせできるプラットフォーム。AIが翻訳して企業との橋渡しをします。"], "zh": ["Hachi Find — 用您的语言找到日本的商家与服务", "用您的语言查找日本商家并发送消息，AI 负责翻译并与商家沟通。"], "es": ["Hachi Find — Empresas y servicios en Japón, en tu idioma", "Encuentra empresas en Japón y escríbeles en tu idioma. La IA traduce y hace de puente con la empresa."]}, "roteiro": {"pt": ["Roteiros com IA para o Japão | Hachi Find", "Crie roteiros de viagem pelo Japão com IA — grátis, com cadastro rápido — e ajuste do seu jeito."], "en": ["AI trip planner for Japan | Hachi Find", "Build a Japan itinerary with AI — free, quick sign-up — and adjust it your way."], "ja": ["日本旅行のAIプランナー｜Hachi Find", "AIで日本の旅程を作成（無料・要登録）。自分好みに調整できます。"], "zh": ["日本 AI 行程规划 | Hachi Find", "用 AI 创建日本行程——免费，需快速注册——并按您的喜好调整。"], "es": ["Itinerarios con IA para Japón | Hachi Find", "Crea itinerarios por Japón con IA — gratis, con registro rápido — y ajústalos a tu manera."]}, "empresa": {"pt": ["Cadastro de empresa e planos | Hachi Find", "Cadastre sua empresa e receba pedidos de clientes em vários idiomas, já traduzidos."], "en": ["Business sign-up and plans | Hachi Find", "Register your business and receive customer requests in several languages, already translated."], "ja": ["企業登録とプラン｜Hachi Find", "企業を登録し、さまざまな言語のお客様からの問い合わせを翻訳済みで受け取れます。"], "zh": ["商家登记与套餐 | Hachi Find", "登记您的公司，接收多语言客户的已翻译需求。"], "es": ["Registro de empresa y planes | Hachi Find", "Registra tu empresa y recibe pedidos de clientes en varios idiomas, ya traducidos."]}, "sobre": {"pt": ["Sobre a Hachi Find", "Quem opera a Hachi Find e como a plataforma funciona."], "en": ["About Hachi Find", "Who runs Hachi Find and how the platform works."], "ja": ["Hachi Findについて", "Hachi Findの運営者とプラットフォームの仕組み。"], "zh": ["关于 Hachi Find", "Hachi Find 的运营者与平台运作方式。"], "es": ["Sobre Hachi Find", "Quién opera Hachi Find y cómo funciona la plataforma."]}, "contato": {"pt": ["Contato | Hachi Find", "Fale com a equipe da Hachi Find."], "en": ["Contact | Hachi Find", "Get in touch with the Hachi Find team."], "ja": ["お問い合わせ｜Hachi Find", "Hachi Findチームへのお問い合わせ。"], "zh": ["联系我们 | Hachi Find", "联系 Hachi Find 团队。"], "es": ["Contacto | Hachi Find", "Habla con el equipo de Hachi Find."]}, "termos": {"pt": ["Termos de uso | Hachi Find", "Termos de uso da plataforma Hachi Find."], "en": ["Terms of use | Hachi Find", "Terms of use of the Hachi Find platform."], "ja": ["利用規約｜Hachi Find", "Hachi Findの利用規約。"], "zh": ["使用条款 | Hachi Find", "Hachi Find 平台使用条款。"], "es": ["Términos de uso | Hachi Find", "Términos de uso de la plataforma Hachi Find."]}, "privacidade": {"pt": ["Política de privacidade | Hachi Find", "Como a Hachi Find trata os seus dados."], "en": ["Privacy policy | Hachi Find", "How Hachi Find handles your data."], "ja": ["プライバシーポリシー｜Hachi Find", "Hachi Findの個人情報の取り扱いについて。"], "zh": ["隐私政策 | Hachi Find", "Hachi Find 如何处理您的数据。"], "es": ["Política de privacidad | Hachi Find", "Cómo trata Hachi Find tus datos."]}};
function setSeo(lang){
  try{
    const page=(location.pathname.split("/").pop()||"index.html").replace(".html","")||"index",D=SEO[page];if(!D)return;
    const v=D[lang]||D.en,mk=(sel,attr,val)=>{let e=document.querySelector(sel);if(!e){e=document.createElement(sel.startsWith("link")?"link":"meta");const m=/\[(\w+)="([^"]+)"\]/.exec(sel);e.setAttribute(m[1],m[2]);document.head.appendChild(e)}e.setAttribute(attr,val)};
    document.title=v[0];document.documentElement.lang={pt:"pt-BR",en:"en",ja:"ja",zh:"zh-CN",es:"es"}[lang]||"en";
    mk('meta[name="description"]',"content",v[1]);mk('meta[property="og:title"]',"content",v[0]);mk('meta[property="og:description"]',"content",v[1]);
    mk('meta[property="og:image"]',"content","https://hachifind.com/og-image.png");mk('meta[property="og:type"]',"content","website");mk('meta[name="twitter:card"]',"content","summary_large_image");
  }catch(e){}
}
function pickLang(supported){
  try{const pm=/^\/(pt|en|ja|zh|es)\//.exec(location.pathname);if(pm&&supported.includes(pm[1])){localStorage.setItem("hf-lang",pm[1]);return pm[1]}}catch(e){}
  try{const q=new URLSearchParams(location.search).get("lang");if(q&&supported.includes(q)){localStorage.setItem("hf-lang",q);return q}}catch(e){}
  try{const s=localStorage.getItem("hf-lang");if(s&&supported.includes(s))return s}catch(e){}
  const list=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""]);
  for(const l of list){const c=String(l).toLowerCase().slice(0,2);if(supported.includes(c))return c}
  return "en";
}
function saveLang(l){
  try{localStorage.setItem("hf-lang",l)}catch(e){}
  hfTrack("language_change",{to:l});
  try{const m=/^\/(pt|en|ja|zh|es)\/(.*)$/.exec(location.pathname);if(m&&m[1]!==l){location.replace("/"+l+"/"+m[2]+location.search+location.hash)}}catch(e){}
}
document.addEventListener("click",e=>{
  const a=e.target.closest&&e.target.closest("a[href]");if(!a)return;
  {const u=a.getAttribute("href")||"";if(/wa\.me|whatsapp/.test(u))hfTrack("click_whatsapp");else if(/^tel:/.test(u))hfTrack("click_phone");else if(/^mailto:/.test(u))hfTrack("click_email");else if(/line\.me/.test(u))hfTrack("click_line")}
  const h=a.getAttribute("href"),m=/^\/(pt|en|ja|zh|es)\//.exec(location.pathname);
  if(!m||!h||/^(https?:|mailto:|tel:|#|\/|data:|javascript:)/.test(h)||/\.(png|jpe?g|webp|pdf|xml|txt)(\?|#|$)/i.test(h))return;
  a.setAttribute("href","/"+m[1]+"/"+h);
},true);

function closeMenus(){
  document.querySelectorAll(".langmenu .lm-list").forEach(l=>l.hidden=true);
  document.querySelectorAll(".lm-btn").forEach(b=>b.setAttribute("aria-expanded","false"));
}
function buildLangMenu(el){
  el.classList.add("langmenu");
  el.innerHTML='<button type="button" class="lm-btn" aria-haspopup="true" aria-expanded="false" aria-label="Language"><span class="lm-flag"></span><span class="lm-code"></span><span aria-hidden="true">▾</span></button><div class="lm-list" role="menu" hidden>'+
    LANGS.map(l=>'<button type="button" role="menuitem" data-lang="'+l.c+'"><span>'+l.f+'</span>'+l.n+'</button>').join("")+'</div>';
  const btn=el.querySelector(".lm-btn"),list=el.querySelector(".lm-list");
  btn.addEventListener("click",e=>{e.stopPropagation();const open=list.hidden;closeMenus();list.hidden=!open;btn.setAttribute("aria-expanded",String(open))});
  list.addEventListener("click",()=>closeMenus());
}
function markLang(lang){
  window.__hl=lang;markMenu(lang);setSeo(lang);
  document.documentElement.lang=HTML_LANG[lang]||lang;
  const L=LANGS.find(x=>x.c===lang)||LANGS[1];
  document.querySelectorAll(".langmenu").forEach(m=>{
    m.querySelector(".lm-flag").textContent=L.f;
    m.querySelector(".lm-code").textContent=L.c.toUpperCase();
    m.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-current",String(b.dataset.lang===lang)));
  });
}

/* ===== Menu escondido (hambúrguer) ===== */
const MENU_TXT={
 pt:{"inbox": "Mensagens", "forbiz": "Para empresas", "menu": "Menu", "close": "Fechar", "home": "Início", "cats": "Categorias", "map": "Mapa do Japão", "biz": "Todas as empresas", "trips": "Roteiros com IA", "reg": "Cadastro e planos", "plans": "Cadastro e planos", "g4": "Informações", "about": "Sobre o Hachi Find", "contact": "Contato", "terms": "Termos de uso", "privacy": "Privacidade", "cls": "Classificados", "g1": "Procurar", "g2": "Viagem", "g3": "Para empresas", "t_home": "Início", "t_find": "Buscar", "t_cls": "Classificados", "t_trips": "Roteiros", "t_more": "Menu", "n_biz": "Para empresas"},
 en:{"inbox": "Messages", "forbiz": "For businesses", "menu": "Menu", "close": "Close", "home": "Home", "cats": "Categories", "map": "Map of Japan", "biz": "All businesses", "trips": "AI trip planner", "reg": "Sign-up & plans", "plans": "Sign-up & plans", "g4": "Information", "about": "About Hachi Find", "contact": "Contact", "terms": "Terms of use", "privacy": "Privacy", "cls": "Classifieds", "g1": "Find", "g2": "Travel", "g3": "For businesses", "t_home": "Home", "t_find": "Find", "t_cls": "Classifieds", "t_trips": "Trips", "t_more": "Menu", "n_biz": "For businesses"},
 ja:{"inbox": "メッセージ", "forbiz": "企業の方へ", "menu": "メニュー", "close": "閉じる", "home": "ホーム", "cats": "カテゴリ", "map": "日本地図", "biz": "企業一覧", "trips": "AI旅行プラン", "reg": "企業登録・料金プラン", "plans": "企業登録・料金プラン", "g4": "情報", "about": "Hachi Findについて", "contact": "お問い合わせ", "terms": "利用規約", "privacy": "プライバシー", "cls": "中古品の掲示板", "g1": "探す", "g2": "旅行", "g3": "企業の方へ", "t_home": "ホーム", "t_find": "探す", "t_cls": "掲示板", "t_trips": "旅程", "t_more": "メニュー", "n_biz": "企業の方へ"},
 zh:{"inbox": "消息", "forbiz": "企业专区", "menu": "菜单", "close": "关闭", "home": "首页", "cats": "类别", "map": "日本地图", "biz": "全部商家", "trips": "AI 行程规划", "reg": "登记与套餐", "plans": "登记与套餐", "g4": "信息", "about": "关于 Hachi Find", "contact": "联系我们", "terms": "使用条款", "privacy": "隐私政策", "cls": "二手闲置", "g1": "查找", "g2": "旅行", "g3": "面向商家", "t_home": "首页", "t_find": "查找", "t_cls": "二手", "t_trips": "行程", "t_more": "菜单", "n_biz": "面向商家"},
 es:{"inbox": "Mensajes", "forbiz": "Para empresas", "menu": "Menú", "close": "Cerrar", "home": "Inicio", "cats": "Categorías", "map": "Mapa de Japón", "biz": "Todas las empresas", "trips": "Itinerarios con IA", "reg": "Registro y planes", "plans": "Registro y planes", "g4": "Información", "about": "Sobre Hachi Find", "contact": "Contacto", "terms": "Términos de uso", "privacy": "Privacidad", "cls": "Clasificados", "g1": "Buscar", "g2": "Viaje", "g3": "Para empresas", "t_home": "Inicio", "t_find": "Buscar", "t_cls": "Clasificados", "t_trips": "Rutas", "t_more": "Menú", "n_biz": "Para empresas"}
};
const MENU_GROUPS=[["g1",[["🏠","index.html","home"],["🧩","index.html#cats","cats"],["🗺️","index.html#map","map"],["🏢","index.html#results","biz"]]],["g2",[["✨","roteiro.html","trips"]]],["g3",[["💬","inbox.html","inbox"],["📝","empresa.html","reg"]]],["g4",[["ℹ️","sobre.html","about"],["✉️","contato.html","contact"],["📄","termos.html","terms"],["🔒","privacidade.html","privacy"]]]];
const TABS=[["🏠","index.html","t_home"],["🔎","index.html#cats","t_find"],["✨","roteiro.html","t_trips"]];
const NAVS=[["index.html#cats","t_find"],["roteiro.html","t_trips"],["empresa.html","n_biz"]];
const SITE={owner:"Caio Cesar Nishimura",phone:"070-3892-8808",wa:"817038928808",email:"info@hachifind.com",addr:"75-1 Uzura, Ōra-machi, Ōra-gun, Gunma 370-0601",addr_ja:"〒370-0601 群馬県邑楽郡邑楽町鵜島75-1",ig:"hachifind",updated:"2026-12-22"};
function buildFooter(){
  if(document.querySelector(".sitefoot")||document.body.dataset.nofooter)return;
  const f=document.createElement("footer");f.className="sitefoot";
  f.innerHTML='<div class="wrap wide"><nav class="sf-links" aria-label="Info"><a href="sobre.html" data-fk="about"></a><a href="para-empresas.html" data-fk="forbiz"></a><a href="contato.html" data-fk="contact"></a><a href="termos.html" data-fk="terms"></a><a href="privacidade.html" data-fk="privacy"></a><a href="https://instagram.com/hachifind" target="_blank" rel="noopener me" aria-label="Instagram @hachifind"><svg class="ig" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><defs><linearGradient id="igg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FFC107"/><stop offset=".45" stop-color="#F5393F"/><stop offset="1" stop-color="#9B36B7"/></linearGradient></defs><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="url(#igg)" stroke-width="2.2"/><circle cx="12" cy="12" r="4.4" fill="none" stroke="url(#igg)" stroke-width="2.2"/><circle cx="17.4" cy="6.6" r="1.4" fill="url(#igg)"/></svg> @hachifind</a></nav><p class="sf-own"></p></div>';
  const t=document.querySelector(".tabbar");document.body.insertBefore(f,t||null);
}
function markFooter(lang){
  const T=MENU_TXT[lang]||MENU_TXT.en,f=document.querySelector(".sitefoot");if(!f)return;
  f.querySelectorAll("[data-fk]").forEach(a=>a.textContent=T[a.dataset.fk]);
  const o={pt:"Responsável",en:"Operator",ja:"運営責任者",zh:"负责人",es:"Responsable"}[lang]||"Operator";
  f.querySelector(".sf-own").textContent="© 2026 Hachi Find";
}
function hfUser(){try{const s=JSON.parse(localStorage.getItem("hf-sb")||"null");if(!s||!(s.access_token||s.email||s.user))return null;const u=JSON.parse(localStorage.getItem("hf-user")||"null");return {name:(u&&u.name)||s.email||(s.user&&s.user.email)||""}}catch(e){return null}}
const ST_TXT={pt:{on:"Online",in:"Login",hi:"Você está online"},en:{on:"Online",in:"Log in",hi:"You are online"},ja:{on:"オンライン",in:"ログイン",hi:"オンライン中"},zh:{on:"在线",in:"登录",hi:"您在线"},es:{on:"En línea",in:"Login",hi:"Estás en línea"}};
function buildStatus(){
  const hr=document.querySelector(".top .hdr-r");if(!hr||hr.querySelector(".ustat"))return;
  const a=document.createElement("a");a.className="ustat";a.href="roteiro.html#login";hr.insertBefore(a,hr.firstChild);
}
function markStatus(lang){
  const a=document.querySelector(".ustat");if(!a)return;
  const T=ST_TXT[lang]||ST_TXT.en,u=hfUser();
  if(u){{const tl=document.getElementById("tabLogin");if(tl){tl.href="roteiro.html";tl.querySelector("i").innerHTML='<img class="tabbee" src="tab-bee.png" alt="" width="26" height="28">';tl.querySelector("span").textContent=String(u.name||T.on).split(/[ @]/)[0].slice(0,10)}}document.querySelectorAll(".mn-login").forEach(x=>x.hidden=true);a.href="roteiro.html";const n=String(u.name||"").split(/[ @]/)[0].slice(0,14).replace(/[<>&"]/g,"");a.className="ustat on";a.title=T.hi;a.innerHTML='<i class="dot" aria-hidden="true"></i><span><b>'+T.on+'</b>'+(n?'<em class="un"> · '+n+'</em>':'')+'</span>'}
  else{{const tl=document.getElementById("tabLogin");if(tl){tl.href="roteiro.html#login";tl.querySelector("i").textContent="🔑";tl.querySelector("span").textContent=T.in}}a.href="roteiro.html#login";a.className="ustat off";document.querySelectorAll(".mn-login").forEach(x=>{x.hidden=false;x.textContent="🔑 "+T.in+" · "+({pt:"salve seus roteiros",en:"save your trips",ja:"旅程を保存",zh:"保存行程",es:"guarda tus rutas"}[lang]||"")});a.title=T.in;a.innerHTML='<i class="dot" aria-hidden="true"></i><span>'+T.in+'</span>'}
}
function closeDrawer(){const m=document.querySelector(".mn-root");if(!m)return;m.classList.remove("open");m.querySelector(".mn-btn").setAttribute("aria-expanded","false");document.body.classList.remove("mn-lock")}
function buildMenu(el){
  const page=(location.pathname.split("/").pop()||"index.html");
  el.classList.add("mn-root");
  el.innerHTML='<button type="button" class="mn-btn" aria-expanded="false" aria-controls="mnPanel"><span></span><span></span><span></span></button><div class="mn-ov"></div><nav class="mn-panel" id="mnPanel" aria-label="Menu"><div class="mn-top"><strong class="mn-title"></strong><button type="button" class="mn-x">✕</button></div><div class="mn-list">'+
    MENU_GROUPS.map(g=>'<div class="mn-grp" data-mg="'+g[0]+'"></div>'+g[1].map(m=>'<a href="'+m[1]+'" data-mk="'+m[2]+'"'+(m[1]===page?' aria-current="page"':'')+'><i>'+m[0]+'</i><span></span></a>').join("")).join("")+'<button type="button" class="mn-inst" data-inst data-inst-b hidden></button></div><div class="mn-foot">'+avatarHtml(3,70)+'<span>Hachi Find</span></div></nav>';
  const open=()=>{el.classList.add("open");el.querySelector(".mn-btn").setAttribute("aria-expanded","true");document.body.classList.add("mn-lock")};
  el.querySelector(".mn-btn").addEventListener("click",e=>{e.stopPropagation();el.classList.contains("open")?closeDrawer():open()});
  {const lg=document.createElement("a");lg.className="mn-login";lg.href="roteiro.html#login";lg.hidden=true;el.querySelector(".mn-list").insertBefore(lg,el.querySelector(".mn-list").firstChild)}
  el.querySelector(".mn-ov").addEventListener("click",closeDrawer);
  el.querySelector(".mn-x").addEventListener("click",closeDrawer);
  el.querySelector(".mn-list").addEventListener("click",e=>{if(e.target.closest("a"))closeDrawer()});
}
function markMenu(lang){
  try{hfInstallRefresh(lang)}catch(e){}
  const T=MENU_TXT[lang]||MENU_TXT.en;
  document.querySelectorAll(".mn-root").forEach(m=>{
    m.querySelector(".mn-btn").setAttribute("aria-label",T.menu);m.querySelector(".mn-title").textContent=T.menu;m.querySelector(".mn-x").setAttribute("aria-label",T.close);
    m.querySelectorAll("[data-mk]").forEach(a=>a.querySelector("span").textContent=T[a.dataset.mk]);
    m.querySelectorAll("[data-mg]").forEach(g=>g.textContent=T[g.dataset.mg]);
  });
  document.querySelectorAll("[data-tk]").forEach(e=>{const t=e.querySelector("span");(t||e).textContent=T[e.dataset.tk]});
  markFooter(lang);markStatus(lang);
}
function buildNav(){
  const page=(location.pathname.split("/").pop()||"index.html");
  const cur=h=>h.split("#")[0]===page&&!(page==="index.html"&&h.includes("#"));
  const hr=document.querySelector(".top .hdr-r");
  if(hr&&!document.querySelector(".hnav")){const n=document.createElement("nav");n.className="hnav";n.setAttribute("aria-label","Hachi Find");n.innerHTML=NAVS.map(x=>'<a href="'+x[0]+'" data-tk="'+x[1]+'"'+(x[0].split("#")[0]===page&&!x[0].includes("#")?' aria-current="page"':'')+'></a>').join("");hr.parentNode.insertBefore(n,hr)}
  if(!document.querySelector(".tabbar")){
    const t=document.createElement("nav");t.className="tabbar";t.setAttribute("aria-label","Hachi Find");
    t.innerHTML=TABS.map(x=>'<a href="'+x[1]+'" data-tk="'+x[2]+'"'+(cur(x[1])?' aria-current="page"':'')+'><i>'+x[0]+'</i><span></span></a>').join("")+'<a href="roteiro.html#login" id="tabLogin"><i>🔑</i><span>Login</span></a>';
    document.body.appendChild(t);document.body.classList.add("hastab");
  }
}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawer()});
function initChrome(){
  document.querySelectorAll("[data-logomark]").forEach(e=>e.innerHTML=BEE);
  document.querySelectorAll("[data-langmenu]").forEach(buildLangMenu);
  document.querySelectorAll("[data-menu]").forEach(buildMenu);
  buildStatus();buildNav();buildFooter();
  if(window.__hl)markLang(window.__hl);
}
document.addEventListener("click",closeMenus);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenus()});

/* 47 províncias (prefeituras) do Japão: [slug, inglês, japonês, chinês] */
const PS=[["hokkaido","Hokkaido","北海道","北海道"],["aomori","Aomori","青森県","青森县"],["iwate","Iwate","岩手県","岩手县"],["miyagi","Miyagi","宮城県","宫城县"],["akita","Akita","秋田県","秋田县"],["yamagata","Yamagata","山形県","山形县"],["fukushima","Fukushima","福島県","福岛县"],
["ibaraki","Ibaraki","茨城県","茨城县"],["tochigi","Tochigi","栃木県","栃木县"],["gunma","Gunma","群馬県","群马县"],["saitama","Saitama","埼玉県","埼玉县"],["chiba","Chiba","千葉県","千叶县"],["tokyo","Tokyo","東京都","东京都"],["kanagawa","Kanagawa","神奈川県","神奈川县"],
["niigata","Niigata","新潟県","新潟县"],["toyama","Toyama","富山県","富山县"],["ishikawa","Ishikawa","石川県","石川县"],["fukui","Fukui","福井県","福井县"],["yamanashi","Yamanashi","山梨県","山梨县"],["nagano","Nagano","長野県","长野县"],["gifu","Gifu","岐阜県","岐阜县"],["shizuoka","Shizuoka","静岡県","静冈县"],["aichi","Aichi","愛知県","爱知县"],
["mie","Mie","三重県","三重县"],["shiga","Shiga","滋賀県","滋贺县"],["kyoto","Kyoto","京都府","京都府"],["osaka","Osaka","大阪府","大阪府"],["hyogo","Hyogo","兵庫県","兵库县"],["nara","Nara","奈良県","奈良县"],["wakayama","Wakayama","和歌山県","和歌山县"],
["tottori","Tottori","鳥取県","鸟取县"],["shimane","Shimane","島根県","岛根县"],["okayama","Okayama","岡山県","冈山县"],["hiroshima","Hiroshima","広島県","广岛县"],["yamaguchi","Yamaguchi","山口県","山口县"],
["tokushima","Tokushima","徳島県","德岛县"],["kagawa","Kagawa","香川県","香川县"],["ehime","Ehime","愛媛県","爱媛县"],["kochi","Kochi","高知県","高知县"],
["fukuoka","Fukuoka","福岡県","福冈县"],["saga","Saga","佐賀県","佐贺县"],["nagasaki","Nagasaki","長崎県","长崎县"],["kumamoto","Kumamoto","熊本県","熊本县"],["oita","Oita","大分県","大分县"],["miyazaki","Miyazaki","宮崎県","宫崎县"],["kagoshima","Kagoshima","鹿児島県","鹿儿岛县"],
["okinawa","Okinawa","沖縄県","冲绳县"]];
const PREF={};PS.forEach(p=>PREF[p[0]]={en:p[1],pt:({tokyo:"Tóquio",kyoto:"Quioto"})[p[0]]||p[1],ja:p[2],zh:p[3],es:({tokyo:"Tokio",kyoto:"Kioto"})[p[0]]||p[1]});
function prefName(slug,lang){return PREF[slug]?PREF[slug][lang]:""}
const REGIONS=[
 {k:"hokkaido",c:"#35c1f1",n:{pt:"Hokkaido",en:"Hokkaido",ja:"北海道",zh:"北海道"},prefs:["hokkaido"]},
 {k:"tohoku",c:"#66d17a",n:{pt:"Tohoku",en:"Tohoku",ja:"東北",zh:"东北"},prefs:["aomori","iwate","miyagi","akita","yamagata","fukushima"]},
 {k:"kanto",c:"#f4b400",n:{pt:"Kanto",en:"Kanto",ja:"関東",zh:"关东"},prefs:["ibaraki","tochigi","gunma","saitama","chiba","tokyo","kanagawa"]},
 {k:"chubu",c:"#ff8fb1",n:{pt:"Chubu",en:"Chubu",ja:"中部",zh:"中部"},prefs:["niigata","toyama","ishikawa","fukui","yamanashi","nagano","gifu","shizuoka","aichi"]},
 {k:"kansai",c:"#ff7b54",n:{pt:"Kansai",en:"Kansai",ja:"関西",zh:"关西"},prefs:["mie","shiga","kyoto","osaka","hyogo","nara","wakayama"]},
 {k:"chugoku",c:"#b388eb",n:{pt:"Chugoku",en:"Chugoku",ja:"中国",zh:"中国地方"},prefs:["tottori","shimane","okayama","hiroshima","yamaguchi"]},
 {k:"shikoku",c:"#2ec4b6",n:{pt:"Shikoku",en:"Shikoku",ja:"四国",zh:"四国"},prefs:["tokushima","kagawa","ehime","kochi"]},
 {k:"kyushu",c:"#ef476f",n:{pt:"Kyushu",en:"Kyushu",ja:"九州",zh:"九州"},prefs:["fukuoka","saga","nagasaki","kumamoto","oita","miyazaki","kagoshima"]},
 {k:"okinawa",c:"#118ab2",n:{pt:"Okinawa",en:"Okinawa",ja:"沖縄",zh:"冲绳"},prefs:["okinawa"]}
];

REGIONS.forEach(r=>r.n.es=r.n.en);

/* ===== Planos de anúncio ===== */
const PLAN_PRICE={1:0,2:3300,3:9900};   /* por mês */
const SETUP_FEE={1:11000,2:11000,3:11000};                        /* taxa de cadastro única, todos os planos */
const PLAN_FREE={};                     /* plano 1: primeiro mês grátis */
const PLAN_TXT={
 pt:{once:"uma única vez, 税込",zero:"Sem mensalidade",free:"1º mês grátis para testar",setup:"+ taxa de cadastro única (税込) de",title:"Planos para anunciar",sub:"Escolha como sua empresa aparece para quem procura no Hachi Find.",per:"/mês",tbd:"Preço a definir",best:"Mais completo",choose:"Quero este plano",
  name:["Néctar","Mel","Rainha"],
  feat:[["Empresa na lista e nas buscas","Perfil completo com logo, redes e contatos","Pedidos de clientes já traduzidos"],["Tudo do plano Néctar","Até 4 fotos extras do negócio ou produto","Endereço com mapa de localização","Curtidas, comentários e contador de visitas","Preferência na indicação da IA nos roteiros e conversas","Aviso de novos contatos por LINE"],["Tudo do plano Mel","Destaque no topo da página da categoria","Vaga no banner da página principal"]],
  badge:["","🐝 Preferencial da IA","⭐ Destaque"],ad:"Patrocinado"},
 en:{once:"one-time, tax included",zero:"No monthly fee",free:"First month free to try",setup:"+ one-time sign-up fee (tax incl.) of",title:"Advertising plans",sub:"Choose how your business appears to people searching on Hachi Find.",per:"/month",tbd:"Price to be set",best:"Most complete",choose:"Choose this plan",
  name:["Nectar","Honey","Queen"],
  feat:[["Business listed and searchable","Full profile with logo, social links and contacts","Customer requests already translated"],["Everything in Nectar","Up to 4 extra photos of the business or product","Address with location map","Likes, comments and a visit counter","Priority in AI recommendations in itineraries and chats","New-contact alerts via LINE"],["Everything in Honey","Top spot on the category page","A slot in the home page banner"]],
  badge:["","🐝 AI preferred","⭐ Spotlight"],ad:"Sponsored"},
 ja:{once:"1回のみ（税込）",zero:"月額無料",free:"最初の1か月は無料でお試し",setup:"＋初回登録料（1回のみ・税込）",title:"掲載プラン",sub:"Hachi Findで探している人に、あなたの企業をどう見せるか選べます。",per:"/月",tbd:"価格は未定",best:"いちばん充実",choose:"このプランにする",
  name:["ネクター","ハニー","クイーン"],
  feat:[["企業一覧・検索に掲載","ロゴ・SNS・連絡先を載せた詳細ページ","お客様の依頼を翻訳して受信"],["ネクターの内容すべて","お店・商品の写真を最大4枚追加","住所と地図を表示","いいね・コメント・訪問数カウンター","旅程やチャットでのAIおすすめで優先表示","LINEで新着連絡の通知"],["ハニーの内容すべて","カテゴリページの最上部に表示","ホームのバナーに掲載"]],
  badge:["","🐝 AIおすすめ優先","⭐ 注目"],ad:"スポンサー"},
 zh:{once:"一次性，含税",zero:"无月费",free:"首月免费试用",setup:"＋一次性注册费（含税）",title:"广告套餐",sub:"选择您的公司在 Hachi Find 上的展示方式。",per:"/月",tbd:"价格待定",best:"最完整",choose:"选择此套餐",
  name:["花蜜","蜂蜜","蜂后"],
  feat:[["公司列入列表并可被搜索","含标志、社交账号和联系方式的完整页面","客户需求已翻译"],["包含花蜜套餐的全部内容","最多再添加 4 张店铺或产品照片","显示地址和位置地图","点赞、评论和访问量统计","在行程和对话的 AI 推荐中优先","通过 LINE 通知新联系"],["包含蜂蜜套餐的全部内容","在类别页面置顶","首页横幅展示位"]],
  badge:["","🐝 AI 优先推荐","⭐ 置顶"],ad:"赞助"},
 es:{once:"pago único, impuestos incl.",zero:"Sin mensualidad",free:"Primer mes gratis para probar",setup:"+ cuota de alta única (impuestos incl.) de",title:"Planes para anunciar",sub:"Elige cómo aparece tu empresa ante quien busca en Hachi Find.",per:"/mes",tbd:"Precio por definir",best:"El más completo",choose:"Quiero este plan",
  name:["Néctar","Miel","Reina"],
  feat:[["Empresa en la lista y en las búsquedas","Perfil completo con logo, redes y contactos","Pedidos de clientes ya traducidos"],["Todo lo del plan Néctar","Hasta 4 fotos extra del negocio o producto","Dirección con mapa de ubicación","Me gusta, comentarios y contador de visitas","Preferencia en las recomendaciones de la IA en itinerarios y chats","Aviso de nuevos contactos por LINE"],["Todo lo del plan Miel","Destaque en la parte superior de la categoría","Espacio en el banner de la página principal"]],
  badge:["","🐝 Preferida por la IA","⭐ Destacada"],ad:"Patrocinado"}
};
const MODE_TXT={
 pt:{f:"Tipo de atendimento",in:"Presencial",online:"Online",both:"Presencial e online",all:"Online · todo o Japão",pill:"💻 Online",hint:"Online: atende por internet em todo o Japão e não aparece nos filtros de cada província."},
 en:{f:"Type of service",in:"In person",online:"Online",both:"In person and online",all:"Online · all of Japan",pill:"💻 Online",hint:"Online: serves customers over the internet across Japan and is not listed under each prefecture."},
 ja:{f:"対応方法",in:"対面",online:"オンライン",both:"対面とオンライン",all:"オンライン・日本全国",pill:"💻 オンライン",hint:"オンライン：日本全国にネットで対応し、各都道府県の絞り込みには表示されません。"},
 zh:{f:"服务方式",in:"线下",online:"线上",both:"线下和线上",all:"线上 · 全日本",pill:"💻 线上",hint:"线上：通过网络服务全日本，不会出现在各都道府县的筛选中。"},
 es:{f:"Tipo de atención",in:"Presencial",online:"Online",both:"Presencial y online",all:"Online · todo Japón",pill:"💻 Online",hint:"Online: atiende por internet en todo Japón y no aparece en el filtro de cada prefectura."}};
const modeT=lang=>MODE_TXT[lang]||MODE_TXT.en;
function planBadge(plan,lang){return plan>=2?(PLAN_TXT[lang]||PLAN_TXT.en).badge[plan-1]:""}
function setupTxt(p,lang){if(p===1)return (PLAN_TXT[lang]||PLAN_TXT.en).zero;return (PLAN_TXT[lang]||PLAN_TXT.en).setup+" ¥"+SETUP_FEE[p].toLocaleString("en-US")}
function freeTxt(p,lang){return PLAN_FREE[p]?(PLAN_TXT[lang]||PLAN_TXT.en).free:""}
function priceTxt(p,lang){const T=PLAN_TXT[lang]||PLAN_TXT.en;if(p===1)return "¥"+SETUP_FEE[1].toLocaleString("en-US")+" "+T.once;return PLAN_PRICE[p]?"¥"+PLAN_PRICE[p].toLocaleString("en-US")+" "+T.per:(PLAN_PRICE[p]===0?T.zero:T.tbd)}

/* ===== Empresas de exemplo (fictícias) + cadastradas neste aparelho ===== */
const D=(pt,en,ja,zh,es)=>({pt,en,ja,zh,es});
const SAMPLES=[
{id:1,plan:3,contacts:{line:1,wa:1},name:"Exemplo Elétrica Shinjuku",cat:"eletricista",pref:"tokyo",cityName:"Shinjuku",langs:["PT","JA"],d:D("Instalação e reparo elétrico residencial.","Residential electrical installation and repair.","住宅の電気工事・修理。","住宅电气安装与维修。","Instalación y reparación eléctrica residencial.")},
{id:2,plan:2,contacts:{wa:1},name:"Exemplo Auto Nagoya",cat:"mecanico",pref:"aichi",cityName:"Nagoya",langs:["PT","EN","JA"],d:D("Revisão, pneus e inspeção (shaken).","Servicing, tires and shaken inspection.","点検、タイヤ、車検。","保养、轮胎和车检（shaken）。","Revisión, neumáticos e inspección (shaken).")},
{id:3,plan:1,contacts:{line:1,email:1},name:"Exemplo Documentos Osaka",cat:"traducao",pref:"osaka",cityName:"Osaka",langs:["PT","EN","JA","ZH"],d:D("Tradução, visto e documentos da prefeitura.","Translation, visas and city-office paperwork.","翻訳、ビザ、役所の手続き。","翻译、签证和市政厅文件办理。","Traducción, visados y trámites del ayuntamiento.")},
{id:4,plan:1,contacts:{line:1},name:"Exemplo Imóveis Yokohama",cat:"imoveis",pref:"kanagawa",cityName:"Yokohama",langs:["PT","JA"],d:D("Aluguel de apartamentos para estrangeiros.","Apartment rentals for foreign residents.","外国人向け賃貸物件。","面向外国居民的公寓出租。","Alquiler de apartamentos para extranjeros.")},
{id:5,plan:2,contacts:{wa:1,line:1},name:"Exemplo Beauty Fukuoka",cat:"beleza",pref:"fukuoka",cityName:"Fukuoka",langs:["PT","EN"],d:D("Cabelo, unhas e estética.","Hair, nails and aesthetics.","ヘア、ネイル、エステ。","美发、美甲和美容。","Peluquería, uñas y estética.")},
{id:6,plan:1,contacts:{wa:1},name:"Exemplo Sabor Sapporo",cat:"restaurante",pref:"hokkaido",cityName:"Sapporo",langs:["PT","JA"],d:D("Comida brasileira, marmitas e encomendas.","Brazilian food, takeaway and orders.","ブラジル料理、お弁当、予約注文。","巴西美食、外卖和预订。","Comida brasileña, viandas y encargos.")},
{id:7,plan:3,contacts:{wa:1,line:1},name:"Exemplo Mercado Brasil Hamamatsu",cat:"mercado",pref:"shizuoka",cityName:"Hamamatsu",langs:["PT","JA"],d:D("Produtos brasileiros: pão de queijo, guaraná e carnes.","Brazilian products: cheese bread, guaraná and meats.","ブラジル食品：ポン・デ・ケージョ、ガラナ、お肉。","巴西食品：奶酪面包、瓜拉纳和肉类。","Productos brasileños: pan de queso, guaraná y carnes.")},
{id:8,plan:2,contacts:{line:1},name:"Exemplo Café Kyoto",cat:"cafe",pref:"kyoto",cityName:"Kyoto",langs:["JA","EN"],d:D("Café artesanal e doces perto da estação.","Specialty coffee and sweets near the station.","駅近のスペシャルティコーヒーとスイーツ。","车站附近的精品咖啡和甜点。","Café de especialidad y dulces cerca de la estación.")},
{id:9,plan:3,contacts:{line:1,email:1},name:"Exemplo Café Shibuya",cat:"cafe",pref:"tokyo",cityName:"Shibuya",langs:["JA","EN","ZH","PT"],d:D("Cafeteria com wi-fi e cardápio em vários idiomas.","Café with wi-fi and a multilingual menu.","Wi-Fi完備、多言語メニューのカフェ。","提供 Wi-Fi 和多语言菜单的咖啡馆。","Cafetería con wifi y carta en varios idiomas.")},
{id:10,plan:1,contacts:{line:1},name:"Exemplo Café Namba",cat:"cafe",pref:"osaka",cityName:"Osaka",langs:["JA","EN"],d:D("Café tradicional kissaten com bolo e café na hora.","Traditional kissaten with cake and fresh coffee.","ケーキと淹れたてコーヒーの昔ながらの喫茶店。","提供蛋糕和现磨咖啡的传统喫茶店。","Kissaten tradicional con pastel y café recién hecho.")},
{id:11,plan:2,contacts:{line:1,wa:1},name:"Exemplo Ramen Sapporo",cat:"restaurante",pref:"hokkaido",cityName:"Sapporo",langs:["JA","EN"],d:D("Ramen de missô com cardápio em inglês.","Miso ramen with an English menu.","英語メニューのある味噌ラーメン。","有英文菜单的味噌拉面。","Ramen de miso con carta en inglés.")},
{id:12,plan:1,contacts:{email:1},name:"Exemplo Hotel Kyoto",cat:"hospedagem",pref:"kyoto",cityName:"Kyoto",langs:["JA","EN","ZH"],d:D("Pousada perto de templos, café da manhã japonês.","Guesthouse near temples, Japanese breakfast.","お寺の近くの宿。和朝食付き。","靠近寺庙的旅馆，含日式早餐。","Posada cerca de templos, desayuno japonés.")}
];
function normCo(c){
  const o=Object.assign({},c);
  if(!o.pref)o.pref="tokyo";
  if(!o.cityName)o.cityName=(CITIES[o.city]&&CITIES[o.city].en)||"";
  o.plan=o.plan||1;
  if(!CATS[o.cat])o.cat="restaurante";
  o.langs=o.langs||["PT"];o.contacts=o.contacts||{};
  return o;
}
let REMOTE_COS=[];let COS_LOADED=false;
const SHOW_SAMPLES=false; /* troque para false quando houver empresas reais suficientes */
function allCompanies(){
  const mine=(lsGet("hf-companies",[])||[]).slice().reverse().map(normCo);
  const real=mine.concat(REMOTE_COS.map(normCo));
  return real.length?real:(SHOW_SAMPLES?SAMPLES.map(normCo):[]); /* exemplos só aparecem enquanto não há empresa real */
}
function regionOfPref(slug){const r=REGIONS.find(r=>r.prefs.includes(slug));return r?r.k:""}
function planSort(a,b){return (b.plan||1)-(a.plan||1)}

/* ===== Busca de categoria por texto livre (usada na busca e na IA do roteiro) ===== */
const KW={
 manicure:["manicure","manicura","unhas","unha","nail","nails","nail salon","gel","ネイル","ネイリスト","美甲","uñas","uñas acrílicas"],
 barbeiro:["barbeiro","barbearia","barber","barbershop","corte masculino","理容","床屋","バーバー","理发","barbería","barbero"],
 dentista:["dentista","odontologia","dentist","dental","歯科","歯医者","牙科","牙医","dentista"],
 advogado:["advogado","advogados","visto","vistos","lawyer","attorney","visa","弁護士","ビザ","律师","签证","abogado","visas"],
 seguros:["seguro","seguros","insurance","保険","保险","seguro de carro"],
 jardinagem:["jardinagem","jardineiro","paisagismo","gardening","gardener","landscaping","造園","庭","园艺","jardinería","jardinero"],
 infantil:["creche","escola infantil","babá","baba","childcare","daycare","nursery","kids","保育","保育園","托儿所","托育","guardería","cuidado infantil"],
 confeitaria:["bolo","bolos","doces","confeitaria","brigadeiro","cake","cakes","sweets","bakery","ケーキ","お菓子","蛋糕","甜点","pastel","pasteles","dulces"],
 tatuagem:["tatuagem","tatuagens","tatuador","tattoo","tattoos","tattooist","piercing","タトゥー","刺青","入れ墨","ピアス","纹身","刺青","穿孔","tatuaje","tatuajes","tatuador"],
 cafe:["cafe","café","cafeteria","coffee","coffee shop","kissaten","喫茶","咖啡"],
 investimento:["investimento","investimentos","consórcio","consorcio","investir","investment","invest","finanças","finanzas","投資","资产","投资","理财","inversión","inversiones","ademicon"],
 restaurante:["restaurante","restaurant","comer","comida","jantar","almoço","almoco","lunch","dinner","ramen","sushi","ご飯","レストラン","餐厅","cenar","comer"],
 hospedagem:["hotel","pousada","hostel","hospedagem","onde ficar","where to stay","宿","ホテル","旅馆","酒店","alojamiento","hospedaje"],
 saude:["médico","medico","doctor","hospital","clínica","clinica","dentista","dentist","病院","医院","医生"],
 traducao:["tradutor","tradução","translator","visto","visa","ビザ","签证","trámite"],
 trabalho:["emprego","trabalho","job","work","haken","派遣","求人","工作","empleo"],
 mercado:["supermercado","mercado","grocery","supermarket","スーパー","超市"],
 beleza:["cabelo","salão","salao","hair","nails","unhas","美容院","美发","peluquería"]
};
const STOP=new Set(["para","uma","quero","preciso","with","want","need","that","this","find","onde","tem","gostaria","como","para","algo","quiero","necesito","busco","looking"]);
function matchCats(text){
  text=String(text||"").toLowerCase().trim();if(!text)return[];
  const toks=text.split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>=4&&!STOP.has(w));
  const out=[];
  Object.keys(CATS).forEach(k=>{
    const names=["pt","en","ja","zh","es"].map(l=>CATS[k][l]).concat(KW[k]||[]).map(n=>n.toLowerCase());
    if(names.some(n=>text.includes(n)||toks.some(w=>n.includes(w))))out.push(k);
  });
  return out;
}

/* ===== Avatar provisório: abelha estilo anime (troque pelo seu personagem em AVATAR_IMG) ===== */
const AVATAR_IMGS=["avatar1.png","avatar2.png","avatar3.png","avatar.png"];   /* uma pose por nível; troque os arquivos para mudar o personagem */
const AVATAR_IMG="avatar.png";
function avatarHtml(level,size){
  size=size||84;level=level||0;
  if(AVATAR_IMG)return '<img src="'+esc(AVATAR_IMGS[Math.min(level,3)]||AVATAR_IMG)+'" alt="Hachi-chan" width="'+size+'" height="'+size+'" style="object-fit:contain;display:block" onerror="this.onerror=null;this.src=\''+AVATAR_IMG+'\'">';
  const crown=level>=3?'<path d="M45 22L49 10L55 18L60 8L65 18L71 10L75 22Z" fill="#ffd54a" stroke="#0d1426" stroke-width="2" stroke-linejoin="round"/>':'';
  const spark=level>=1?'<path d="M14 30l2.5 6 6 2.5-6 2.5L14 47l-2.5-6-6-2.5 6-2.5z" fill="#fff6c9"/>':'';
  const spark2=level>=2?'<path d="M104 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff6c9"/>':'';
  return '<svg viewBox="0 0 120 132" width="'+size+'" height="'+Math.round(size*1.1)+'" role="img" aria-label="Hachi-chan" style="display:block">'+
  '<ellipse cx="26" cy="66" rx="19" ry="30" transform="rotate(-24 26 66)" fill="#e2f4ff" fill-opacity=".92" stroke="#9fd3f2" stroke-width="2.5"/>'+
  '<ellipse cx="94" cy="66" rx="19" ry="30" transform="rotate(24 94 66)" fill="#e2f4ff" fill-opacity=".92" stroke="#9fd3f2" stroke-width="2.5"/>'+
  '<path d="M38 96Q60 88 82 96L88 122Q60 131 32 122Z" fill="#f4b400"/>'+
  '<path d="M36 106Q60 114 84 106" fill="none" stroke="#0d1426" stroke-width="5.5" stroke-linecap="round"/>'+
  '<path d="M34 117Q60 125 86 117" fill="none" stroke="#0d1426" stroke-width="5.5" stroke-linecap="round"/>'+
  '<ellipse cx="60" cy="56" rx="36" ry="35" fill="#f4b400"/>'+
  '<ellipse cx="60" cy="61" rx="28.5" ry="26" fill="#ffe6cf"/>'+
  '<path d="M27 60C24 32 42 21 60 21C78 21 96 32 93 60C89 47 81 41 73 43C68 36 61 36 57 43C47 39 35 45 27 60Z" fill="#f4b400"/>'+
  '<path d="M42 27Q60 19 78 27" fill="none" stroke="#0d1426" stroke-width="4.5" stroke-linecap="round"/>'+
  (crown||'<path d="M48 22Q43 8 34 5M72 22Q77 8 86 5" fill="none" stroke="#0d1426" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="5" r="4.2" fill="#f4b400" stroke="#0d1426" stroke-width="2"/><circle cx="86" cy="5" r="4.2" fill="#f4b400" stroke="#0d1426" stroke-width="2"/>')+
  '<ellipse cx="47" cy="63" rx="6.8" ry="9" fill="#0d1426"/><ellipse cx="73" cy="63" rx="6.8" ry="9" fill="#0d1426"/>'+
  '<ellipse cx="47" cy="67" rx="4.2" ry="3.4" fill="#6f84e6" fill-opacity=".85"/><ellipse cx="73" cy="67" rx="4.2" ry="3.4" fill="#6f84e6" fill-opacity=".85"/>'+
  '<circle cx="49.5" cy="59.5" r="2.8" fill="#fff"/><circle cx="75.5" cy="59.5" r="2.8" fill="#fff"/><circle cx="45" cy="67.5" r="1.3" fill="#fff"/><circle cx="71" cy="67.5" r="1.3" fill="#fff"/>'+
  '<ellipse cx="36" cy="73" rx="5" ry="3" fill="#ff8fa8" fill-opacity=".6"/><ellipse cx="84" cy="73" rx="5" ry="3" fill="#ff8fa8" fill-opacity=".6"/>'+
  '<path d="M55 74Q60 83 65 74Z" fill="#e5586b"/>'+spark+spark2+'</svg>';
}

/* ===== Classificados (itens pessoais usados, válidos só no mês) ===== */
const CLS_MODE="month";   /* "month" = até o último dia do mês em que foi publicado; "30days" = 30 dias corridos */
const CAT_SVG={"eletricista": "<path d=\"M13 2 4 14h7l-1 8 9-12h-7z\"/>", "encanador": "<path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.2-.6-.6-2.2z\"/>", "mecanico": "<path d=\"M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM7 19v2M17 19v2\"/><circle cx=\"7.5\" cy=\"13\" r=\".8\"/><circle cx=\"16.5\" cy=\"13\" r=\".8\"/>", "reformas": "<path d=\"M3 21h18M5 21V9l7-5 7 5v12M10 21v-6h4v6\"/>", "limpeza": "<path d=\"M14 3l3 3M5 21l4-12 6 6zM9 9l6 6\"/><path d=\"M19 12l.5 1.5L21 14l-1.5.5L19 16l-.5-1.5L17 14l1.5-.5z\"/>", "mudanca": "<path d=\"M2 6h12v11H2zM14 10h4l4 4v3h-8z\"/><circle cx=\"6\" cy=\"18\" r=\"2\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/>", "traducao": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18\"/>", "investimento": "<path d=\"M3 3v18h18M7 15l4-4 3 3 5-6M15 8h4v4\"/>", "contabilidade": "<path d=\"M6 2h12v20l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6\"/>", "beleza": "<path d=\"M6 3l12 12M6 15L18 3\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"18\" r=\"3\"/>", "barbeiro": "<rect x=\"8\" y=\"3\" width=\"8\" height=\"18\" rx=\"2\"/><path d=\"M8 8l8 3M8 13l8 3\"/>", "dentista": "<path d=\"M8 3c-3 0-5 2-5 5 0 3 2 4 2 8 0 3 1 5 2 5s1-4 2-6c.5-1 1-1 1-1s.5 0 1 1c1 2 1 6 2 6s2-2 2-5c0-4 2-5 2-8 0-3-2-5-5-5-1.500 0-2 .5-3 .5S9.500 3 8 3z\" transform=\"translate(1.500 0) scale(.9)\"/>", "advogado": "<path d=\"M12 3v18M5 21h14M5 7h14M5 7l-3 8a3.500 3.500 0 0 0 6 0zM19 7l-3 8a3.500 3.500 0 0 0 6 0z\"/>", "seguros": "<path d=\"M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>", "jardinagem": "<path d=\"M12 21v-9M12 12C12 7 8 5 4 5c0 4 3 7 8 7zM12 14c0-4 3-6 8-6 0 4-3 6-8 6z\"/>", "infantil": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M5 21c0-4 3-7 7-7s7 3 7 7\"/>", "confeitaria": "<path d=\"M4 20h16v-6H4zM6 14V9h12v5M12 9V5M12 3v1.500\"/>", "manicure": "<path d=\"M9 21V10a3 3 0 0 1 6 0v11zM9 14h6M12 4V2M7 5 5.500 3.500M17 5l1.500-1.500\"/>", "tatuagem": "<path d=\"M17 3l4 4-11 11-5 1 1-5zM14 6l4 4\"/>", "saude": "<path d=\"M6 3v6a4 4 0 0 0 8 0V3M10 13v3a4 4 0 0 0 8 0v-2\"/><circle cx=\"18\" cy=\"12\" r=\"2\"/>", "aulas": "<path d=\"M2 9l10-5 10 5-10 5zM6 11v5c0 1.500 3 3 6 3s6-1.500 6-3v-5\"/>", "ti": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M2 20h20M9 20l.5-4M15 20l-.5-4\"/>", "eventos": "<path d=\"M4 20l5-14 9 9zM14 4l1 2M18 8l2-1M17 3v1M20 11h1\"/>", "fotografia": "<path d=\"M3 8h4l2-3h6l2 3h4v12H3z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/>", "restaurante": "<path d=\"M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 21V3c-3 2-4 6-4 9h4\"/>", "cafe": "<path d=\"M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 9h2a2.500 2.500 0 0 1 0 5h-2M8 3v2M12 3v2\"/>", "imoveis": "<path d=\"M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6\"/>", "hospedagem": "<path d=\"M3 20V6M3 14h18v6M21 14v-2a3 3 0 0 0-3-3h-7v5\"/><circle cx=\"7\" cy=\"11\" r=\"2\"/>", "academia": "<path d=\"M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12\"/>", "trabalho": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18\"/>", "mercado": "<path d=\"M3 4h2l2.500 11h11L20 7H6\"/><circle cx=\"9\" cy=\"19\" r=\"1.500\"/><circle cx=\"17\" cy=\"19\" r=\"1.500\"/>", "carros": "<path d=\"M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM7 19v2M17 19v2\"/><circle cx=\"7.500\" cy=\"13\" r=\".8\"/><circle cx=\"16.500\" cy=\"13\" r=\".8\"/>", "eletronicos": "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>", "moveis": "<path d=\"M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM6 18v2M18 18v2\"/>", "moda": "<path d=\"M9 3l-6 4 3 4 2-1v11h8V10l2 1 3-4-6-4a3 3 0 0 1-6 0z\"/>", "cosmeticos": "<path d=\"M9 3h6v6H9zM8 9h8v12H8zM8 14h8\"/>", "pets": "<circle cx=\"6\" cy=\"10\" r=\"2\"/><circle cx=\"10\" cy=\"5.500\" r=\"2\"/><circle cx=\"14\" cy=\"5.500\" r=\"2\"/><circle cx=\"18\" cy=\"10\" r=\"2\"/><path d=\"M7 17c0-3 2.500-5 5-5s5 2 5 5c0 2-2 3-5 3s-5-1-5-3z\"/>", "presentes": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\"/><path d=\"M5 12v9h14v-9M12 8v13M12 8C9 8 8 4 10.500 4 12 4 12 6 12 8zM12 8c3 0 4-4 1.500-4C12 4 12 6 12 8z\"/>"};
function catIc(k){return CATS[k]?CATS[k].ic:""}
const CLS_CATS={
 eletronicos:{ic:"📱",bg:"#4361ee",pt:"Eletrônicos e celulares",en:"Electronics & phones",ja:"家電・スマホ",zh:"电子产品与手机",es:"Electrónica y celulares"},
 casa:{ic:"🛋️",bg:"#b9722c",pt:"Casa e móveis",en:"Home & furniture",ja:"家具・生活用品",zh:"家居与家具",es:"Casa y muebles"},
 moda:{ic:"👗",bg:"#ff5d8f",pt:"Roupas e acessórios",en:"Clothes & accessories",ja:"衣類・アクセサリー",zh:"服饰与配件",es:"Ropa y accesorios"},
 bebe:{ic:"🍼",bg:"#2ec4b6",pt:"Bebês e crianças",en:"Baby & kids",ja:"ベビー・キッズ",zh:"婴幼儿与儿童",es:"Bebés y niños"},
 esportes:{ic:"🚲",bg:"#37b24d",pt:"Esportes e bicicletas",en:"Sports & bikes",ja:"スポーツ・自転車",zh:"运动与自行车",es:"Deportes y bicicletas"},
 hobbies:{ic:"🎮",bg:"#9b5de5",pt:"Games, livros e hobbies",en:"Games, books & hobbies",ja:"ゲーム・本・趣味",zh:"游戏、图书与爱好",es:"Juegos, libros y hobbies"},
 veiculos:{ic:"🚗",bg:"#e63946",pt:"Carros, motos e peças",en:"Cars, bikes & parts",ja:"車・バイク・パーツ",zh:"汽车、摩托车与配件",es:"Autos, motos y piezas"},
 outros:{ic:"📦",bg:"#5c677d",pt:"Outros",en:"Other",ja:"その他",zh:"其他",es:"Otros"}
};
const CLS_COND={
 new:{pt:"Novo",en:"New",ja:"新品",zh:"全新",es:"Nuevo"},
 likenew:{pt:"Seminovo",en:"Like new",ja:"ほぼ新品",zh:"几乎全新",es:"Seminuevo"},
 good:{pt:"Bom estado",en:"Good",ja:"良好",zh:"状况良好",es:"Buen estado"},
 worn:{pt:"Com desgaste",en:"Worn",ja:"使用感あり",zh:"有使用痕迹",es:"Con desgaste"}
};
function clsExpires(ts){const d=new Date(ts);return CLS_MODE==="30days"?ts+30*864e5:new Date(d.getFullYear(),d.getMonth()+1,1).getTime()-1}
function tx(v,lang){return typeof v==="string"?v:(v&&(v[lang]||v.en||v.pt))||""}
const SAMPLE_ADS=[
{id:"s1",cat:"bebe",price:3000,cond:"good",pref:"aichi",cityName:"Nagoya",title:D("Bicicleta infantil 16 polegadas","Kids' bike, 16 inch","子ども用自転車 16インチ","儿童自行车 16寸","Bicicleta infantil 16 pulgadas"),desc:D("Com rodinhas, bem conservada. Retirada em mãos.","With training wheels, well kept. Pick-up only.","補助輪付き、きれいな状態。手渡しのみ。","带辅助轮，保养良好。仅限当面自取。","Con ruedines, bien conservada. Solo recogida en mano."),contact:{line:"exemplo"}},
{id:"s2",cat:"casa",price:8000,cond:"likenew",pref:"tokyo",cityName:"Setagaya",title:D("Geladeira 2 portas, 2019","Refrigerator, 2 doors, 2019","冷蔵庫 2ドア 2019年製","双门冰箱 2019 年款","Refrigerador de 2 puertas, 2019"),desc:D("Funcionando perfeitamente. Preciso retirar até o fim do mês.","Works perfectly. Must be collected by the end of the month.","問題なく動作します。今月中の引き取り希望。","运转正常，需在本月底前取走。","Funciona perfectamente. Debe recogerse antes de fin de mes."),contact:{wa:"819012345678"}},
{id:"s3",cat:"hobbies",price:22000,cond:"good",pref:"tokyo",cityName:"Shinjuku",title:D("Nintendo Switch com 2 jogos","Nintendo Switch with 2 games","Nintendo Switch ソフト2本付き","任天堂 Switch 附 2 款游戏","Nintendo Switch con 2 juegos"),desc:D("Acompanha dock, carregador e 2 controles.","Includes dock, charger and 2 controllers.","ドック・充電器・コントローラー2個付き。","含底座、充电器和 2 个手柄。","Incluye dock, cargador y 2 mandos."),contact:{email:"exemplo@example.com"}},
{id:"s4",cat:"bebe",price:0,cond:"worn",pref:"osaka",cityName:"Osaka",title:D("Carrinho de bebê (doação)","Baby stroller (free)","ベビーカー（無料でお譲りします）","婴儿推车（免费赠送）","Carrito de bebé (donación)"),desc:D("Usado, funciona bem. Doação para quem buscar.","Used, works well. Free to whoever picks it up.","使用済みですが問題なく使えます。取りに来られる方へ。","二手，功能正常。免费送给上门自取的人。","Usado, funciona bien. Gratis para quien lo recoja."),contact:{line:"exemplo"}},
{id:"s5",cat:"eletronicos",price:35000,cond:"good",pref:"osaka",cityName:"Osaka",title:D("iPhone 12, 128 GB","iPhone 12, 128 GB","iPhone 12 128GB","iPhone 12，128GB","iPhone 12, 128 GB"),desc:D("Sem SIM lock, com capa e película.","SIM-free, with case and screen protector.","SIMフリー、ケースとフィルム付き。","无锁机，附保护壳和贴膜。","Libre de operador, con funda y protector."),contact:{wa:"819012345678"}},
{id:"s6",cat:"moda",price:2500,cond:"likenew",pref:"hokkaido",cityName:"Sapporo",title:D("Jaqueta de inverno, tamanho M","Winter jacket, size M","冬用ジャケット Mサイズ","冬季夹克 M 码","Chaqueta de invierno, talla M"),desc:D("Muito quente, usada uma temporada.","Very warm, worn for one season.","とても暖かい。1シーズン着用。","非常保暖，只穿过一季。","Muy abrigada, usada una temporada."),contact:{email:"exemplo@example.com"}}
];
function clsLoad(){
  const now=Date.now();let mine=lsGet("hf-ads",[])||[];
  const alive=mine.filter(a=>a.expires>now);
  if(alive.length!==mine.length){try{localStorage.setItem("hf-ads",JSON.stringify(alive))}catch(e){}}
  const exp=clsExpires(now);
  return alive.map(a=>Object.assign({mine:true},a)).sort((a,b)=>b.created-a.created).concat(SAMPLE_ADS.map(a=>Object.assign({sample:true,created:now,expires:exp},a)));
}


/* ===== bandeiras (SVG, funcionam em qualquer sistema) e ícones de redes sociais ===== */
const FLAG_NAME={PT:"Português",EN:"English",JA:"日本語",ZH:"中文",ES:"Español"};
const FLAG_SVG={
 PT:'<rect width="24" height="16" fill="#009c3b"/><path d="M12 2 22 8 12 14 2 8z" fill="#ffdf00"/><circle cx="12" cy="8" r="3.3" fill="#002776"/><path d="M8.9 7.2q3.2-.9 6.3 1.1" stroke="#fff" stroke-width=".7" fill="none"/>',
 EN:'<rect width="24" height="16" fill="#fff"/>'+[0,2,4,6,8,10,12].map(i=>'<rect y="'+(i*1.2308)+'" width="24" height="1.2308" fill="#b22234"/>').join("")+'<rect width="10.5" height="8.6" fill="#3c3b6e"/><g fill="#fff"><circle cx="2" cy="2" r=".55"/><circle cx="5.2" cy="2" r=".55"/><circle cx="8.4" cy="2" r=".55"/><circle cx="3.6" cy="4.3" r=".55"/><circle cx="6.8" cy="4.3" r=".55"/><circle cx="2" cy="6.6" r=".55"/><circle cx="5.2" cy="6.6" r=".55"/><circle cx="8.4" cy="6.6" r=".55"/></g>',
 JA:'<rect width="24" height="16" fill="#fff"/><circle cx="12" cy="8" r="4.6" fill="#bc002d"/>',
 ZH:'<rect width="24" height="16" fill="#de2910"/><g fill="#ffde00"><path d="m5 2.2.95 2.9H9L6.5 6.9l.95 2.9L5 8l-2.45 1.8.95-2.9L1 5.1h3.05z"/><circle cx="10.3" cy="2.6" r=".7"/><circle cx="12" cy="4.6" r=".7"/><circle cx="12" cy="7" r=".7"/><circle cx="10.3" cy="9" r=".7"/></g>',
 ES:'<rect width="24" height="16" fill="#c60b1e"/><rect y="4" width="24" height="8" fill="#ffc400"/>'
};
function flagSvg(l){
  l=String(l).toUpperCase();if(!FLAG_SVG[l])return "";
  return '<span class="flg" role="img" aria-label="'+FLAG_NAME[l]+'" title="'+FLAG_NAME[l]+'"><svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><defs><clipPath id="fc-'+l+'"><rect width="24" height="16" rx="2.5"/></clipPath></defs><g clip-path="url(#fc-'+l+')">'+FLAG_SVG[l]+'</g><rect width="24" height="16" rx="2.5" fill="none" stroke="rgba(0,0,0,.22)"/></svg></span>';
}
function flagsHtml(langs){return '<span class="flags">'+(langs||[]).map(flagSvg).join("")+'</span>'}
const SOC_ICON={
 ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
 fb:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.9c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.2 15.7 2 14.6 2 12.2 2 10.5 3.5 10.5 6.2v2.3H8v3.3h2.5V22H14V11.8h2.6l.4-3.3z"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>',
 line:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5s5.800-3.400 7.900-5.800C21.300 14.500 22 12.800 22 11c0-4.400-4.500-8-10-8zM8.200 13.300H6.200c-.3 0-.5-.2-.5-.5V9.200c0-.3.2-.5.5-.5s.5.200.5.500v3.100h1.500c.3 0 .5.200.5.500s-.2.500-.5.500zm2 0c0 .3-.2.500-.5.500s-.5-.2-.5-.5V9.200c0-.3.2-.5.5-.5s.5.200.5.500v4.100zm5 0c0 .2-.1.400-.3.500h-.2c-.2 0-.3-.1-.4-.2l-2-2.800v2.500c0 .3-.2.500-.5.500s-.5-.2-.5-.5V9.200c0-.2.1-.4.3-.5h.2c.2 0 .3.100.4.200l2 2.800V9.200c0-.3.2-.5.5-.5s.5.200.5.500v4.100zm3.200-2.300c.3 0 .5.200.5.500s-.2.500-.5.500h-1.500v1h1.500c.3 0 .5.200.5.500s-.2.500-.5.500h-2c-.3 0-.5-.2-.5-.5V9.200c0-.3.2-.5.5-.5h2c.3 0 .5.200.5.500s-.2.500-.5.500h-1.500v1h1.500z"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
 web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.2 3 3.2 15 0 18M12 3c-3.2 3-3.2 15 0 18"/></svg>'
};
function socKind(l){const t=(String(l.label||"")+" "+String(l.url||"")).toLowerCase();return /instagram/.test(t)?"ig":/facebook|fb\.com/.test(t)?"fb":/wa\.me|whatsapp/.test(t)?"wa":/line\.me|lin\.ee/.test(t)?"line":"web"}
function socHtml(links,withLabel){
  if(!links||!links.length)return "";
  return '<div class="socs">'+links.map(l=>{const k=socKind(l);
    return '<a class="soc '+k+(withLabel?' lbl':'')+'" href="'+esc(l.url)+'" target="_blank" rel="noopener noreferrer nofollow" aria-label="'+esc(l.label)+'" title="'+esc(l.label)+'">'+SOC_ICON[k]+(withLabel?'<span>'+esc(l.label)+'</span>':'')+'</a>'}).join("")+'</div>';
}

/* ===== Instalar como app (PWA) ===== */
const INST_T={pt:{b:"Instalar o app",t:"Instale o Hachi Find",s:"Abra direto da tela inicial, como um app.",ios:"No iPhone: toque em Compartilhar e depois em “Adicionar à Tela de Início”."},en:{b:"Install the app",t:"Install Hachi Find",s:"Open it from your home screen, like an app.",ios:"On iPhone: tap Share, then “Add to Home Screen”."},ja:{b:"アプリをインストール",t:"Hachi Findをインストール",s:"ホーム画面からアプリのようにすぐ開けます。",ios:"iPhone：共有ボタン →「ホーム画面に追加」をタップしてください。"},zh:{b:"安装应用",t:"安装 Hachi Find",s:"像应用一样从主屏幕直接打开。",ios:"iPhone：点按“分享”，再选择“添加到主屏幕”。"},es:{b:"Instalar la app",t:"Instala Hachi Find",s:"Ábrela desde la pantalla de inicio, como una app.",ios:"En iPhone: toca Compartir y luego “Añadir a pantalla de inicio”."}};
let hfDeferred=null,hfInstLang="pt";
const hfStandalone=()=>{try{return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}catch(e){return false}};
const hfIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
function hfInstallRefresh(lang){
  if(lang)hfInstLang=lang;const T=INST_T[hfInstLang]||INST_T.en,can=!hfStandalone()&&!!(hfDeferred||hfIOS());
  document.querySelectorAll("[data-inst]").forEach(el=>{el.hidden=!can});
  document.querySelectorAll("[data-inst-b]").forEach(el=>el.textContent="📲 "+T.b);
  document.querySelectorAll("[data-inst-t]").forEach(el=>el.textContent=T.t);
  document.querySelectorAll("[data-inst-s]").forEach(el=>el.textContent=T.s);
}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();hfDeferred=e;hfInstallRefresh()});
window.addEventListener("appinstalled",()=>{hfDeferred=null;hfInstallRefresh();try{hfTrack("app_installed")}catch(e){}});
document.addEventListener("click",async e=>{
  const b=e.target.closest("[data-inst-b]");if(!b)return;
  try{hfTrack("install_click")}catch(x){}
  if(hfDeferred){const d=hfDeferred;hfDeferred=null;try{d.prompt();await d.userChoice}catch(x){}hfInstallRefresh();return}
  if(hfIOS()){let t=document.getElementById("hfInstToast");if(!t){t=document.createElement("div");t.id="hfInstToast";t.style.cssText="position:fixed;left:12px;right:12px;bottom:84px;z-index:99999;background:#0D1426;color:#fff;border-radius:16px;padding:14px 16px;font:600 14.5px/1.4 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.3)";document.body.appendChild(t)}
    t.textContent=(INST_T[hfInstLang]||INST_T.en).ios;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>{t.hidden=true},9000)}
});
if("serviceWorker" in navigator&&location.protocol==="https:")window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").catch(()=>{})});
