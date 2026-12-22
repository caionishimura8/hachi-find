/* Eventos do mês nas grandes cidades do Japão
   Datas APROXIMADAS: são eventos anuais e as datas mudam de um ano para o outro.
   Formato: [mês, dia inicial, dia final (0 = um dia), cidade, tipo, nome EN, nome JA] */
const EV_CITIES=["tokyo","yokohama","osaka","kyoto","kobe","nagoya","hiroshima","fukuoka","sapporo","sendai","chiba","saitama","ibaraki","niigata"];
const EV_CITY_N={
 tokyo:{pt:"Tóquio",en:"Tokyo",ja:"東京",zh:"东京",es:"Tokio"},yokohama:{pt:"Yokohama",en:"Yokohama",ja:"横浜",zh:"横滨",es:"Yokohama"},
 osaka:{pt:"Osaka",en:"Osaka",ja:"大阪",zh:"大阪",es:"Osaka"},kyoto:{pt:"Quioto",en:"Kyoto",ja:"京都",zh:"京都",es:"Kioto"},
 kobe:{pt:"Kobe",en:"Kobe",ja:"神戸",zh:"神户",es:"Kobe"},nagoya:{pt:"Nagoia",en:"Nagoya",ja:"名古屋",zh:"名古屋",es:"Nagoya"},
 hiroshima:{pt:"Hiroshima",en:"Hiroshima",ja:"広島",zh:"广岛",es:"Hiroshima"},fukuoka:{pt:"Fukuoka",en:"Fukuoka",ja:"福岡",zh:"福冈",es:"Fukuoka"},
 sapporo:{pt:"Sapporo",en:"Sapporo",ja:"札幌",zh:"札幌",es:"Sapporo"},sendai:{pt:"Sendai",en:"Sendai",ja:"仙台",zh:"仙台",es:"Sendai"},
 chiba:{pt:"Chiba",en:"Chiba",ja:"千葉",zh:"千叶",es:"Chiba"},saitama:{pt:"Saitama",en:"Saitama",ja:"埼玉",zh:"埼玉",es:"Saitama"},
 ibaraki:{pt:"Ibaraki",en:"Ibaraki",ja:"茨城",zh:"茨城",es:"Ibaraki"},niigata:{pt:"Niigata",en:"Niigata",ja:"新潟",zh:"新潟",es:"Niigata"}};
const EV_TYPE={
 matsuri:{ic:"🏮",pt:"Festival",en:"Festival",ja:"祭り",zh:"祭典",es:"Festival"},illum:{ic:"✨",pt:"Iluminação",en:"Illumination",ja:"イルミネーション",zh:"灯光秀",es:"Iluminación"},
 fireworks:{ic:"🎆",pt:"Fogos",en:"Fireworks",ja:"花火",zh:"烟花",es:"Fuegos artificiales"},flowers:{ic:"🌸",pt:"Flores",en:"Flowers",ja:"花",zh:"赏花",es:"Flores"},
 momiji:{ic:"🍁",pt:"Folhas de outono",en:"Autumn leaves",ja:"紅葉",zh:"红叶",es:"Hojas de otoño"},snow:{ic:"❄️",pt:"Neve",en:"Snow",ja:"雪",zh:"雪",es:"Nieve"},
 food:{ic:"🍜",pt:"Gastronomia",en:"Food",ja:"グルメ",zh:"美食",es:"Gastronomía"},culture:{ic:"🎎",pt:"Cultura",en:"Culture",ja:"文化",zh:"文化",es:"Cultura"},
 market:{ic:"🎄",pt:"Feira de Natal",en:"Christmas market",ja:"クリスマスマーケット",zh:"圣诞市集",es:"Mercado navideño"},
 concert:{ic:"🎸",pt:"Shows e festivais",en:"Concerts & festivals",ja:"ライブ・フェス",zh:"演唱会与音乐节",es:"Conciertos y festivales"},
 music:{ic:"🎷",pt:"Música",en:"Music",ja:"音楽",zh:"音乐",es:"Música"},
 sports:{ic:"🏃",pt:"Esporte",en:"Sports",ja:"スポーツ",zh:"体育",es:"Deporte"}};
const EV_TXT={
 pt:{t:"📅 Eventos do mês no Japão",s:"Festivais, iluminações, flores e outros eventos nas grandes cidades.",all:"Todas as cidades",more:"Ver mais eventos",less:"Ver menos",none:"Nenhum evento listado para este mês nesta cidade.",info:"Datas aproximadas: são eventos anuais e podem mudar. Confirme no site oficial antes de ir.",det:"Buscar detalhes",prev:"Mês anterior",next:"Próximo mês"},
 en:{t:"📅 Events this month in Japan",s:"Festivals, illuminations, flowers and more in Japan's big cities.",all:"All cities",more:"Show more events",less:"Show less",none:"No events listed for this month in this city.",info:"Dates are approximate: these are annual events and can change. Check the official site before you go.",det:"Search details",prev:"Previous month",next:"Next month"},
 ja:{t:"📅 今月の日本のイベント",s:"主要都市のお祭り、イルミネーション、花などの情報です。",all:"すべての都市",more:"もっと見る",less:"閉じる",none:"この月・この都市のイベントは登録されていません。",info:"日程はおおよその目安です（毎年開催の行事で、変更される場合があります）。お出かけ前に公式サイトでご確認ください。",det:"詳細を検索",prev:"前の月",next:"次の月"},
 zh:{t:"📅 日本本月活动",s:"日本各大城市的祭典、灯光秀、赏花等活动。",all:"所有城市",more:"查看更多活动",less:"收起",none:"该城市本月暂无活动。",info:"日期为大致时间：这些是每年举办的活动，可能会有变动。出发前请在官方网站确认。",det:"搜索详情",prev:"上个月",next:"下个月"},
 es:{t:"📅 Eventos del mes en Japón",s:"Festivales, iluminaciones, flores y más en las grandes ciudades.",all:"Todas las ciudades",more:"Ver más eventos",less:"Ver menos",none:"No hay eventos listados para este mes en esta ciudad.",info:"Las fechas son aproximadas: son eventos anuales y pueden cambiar. Confirma en el sitio oficial antes de ir.",det:"Buscar detalles",prev:"Mes anterior",next:"Mes siguiente"}};
const EV=[
 [1,1,28,"tokyo","concert","Big band and artist tours at Tokyo Dome (check the schedule)","東京ドーム ライブ"],
 [1,1,28,"osaka","concert","Big band and artist tours at Kyocera Dome Osaka (check the schedule)","京セラドーム大阪 ライブ"],
 [2,1,28,"tokyo","concert","Big band and artist tours at Tokyo Dome (check the schedule)","東京ドーム ライブ"],
 [2,1,28,"osaka","concert","Big band and artist tours at Kyocera Dome Osaka (check the schedule)","京セラドーム大阪 ライブ"],
 [3,1,28,"tokyo","concert","Big band and artist tours at Tokyo Dome (check the schedule)","東京ドーム ライブ"],
 [3,1,28,"osaka","concert","Big band and artist tours at Kyocera Dome Osaka (check the schedule)","京セラドーム大阪 ライブ"],
 [4,1,28,"tokyo","concert","Big band and artist tours at Tokyo Dome (check the schedule)","東京ドーム ライブ"],
 [4,1,28,"osaka","concert","Big band and artist tours at Kyocera Dome Osaka (check the schedule)","京セラドーム大阪 ライブ"],
 [5,1,28,"tokyo","concert","Big band and artist tours at Tokyo Dome (check the schedule)","東京ドーム ライブ"],
 [5,1,28,"osaka","concert","Big band and artist tours at Kyocera Dome Osaka (check the schedule)","京セラドーム大阪 ライブ"],
 [6,1,28,"tokyo","concert","Big band and artist tours at Tokyo Dome (check the schedule)","東京ドーム ライブ"],
 [6,1,28,"osaka","concert","Big band and artist tours at Kyocera Dome Osaka (check the schedule)","京セラドーム大阪 ライブ"],
 [7,1,28,"tokyo","concert","Big band and artist tours at Tokyo Dome (check the schedule)","東京ドーム ライブ"],
 [7,1,28,"osaka","concert","Big band and artist tours at Kyocera Dome Osaka (check the schedule)","京セラドーム大阪 ライブ"],
 [8,1,28,"tokyo","concert","Big band and artist tours at Tokyo Dome (check the schedule)","東京ドーム ライブ"],
 [8,1,28,"osaka","concert","Big band and artist tours at Kyocera Dome Osaka (check the schedule)","京セラドーム大阪 ライブ"],
 [9,1,28,"tokyo","concert","Big band and artist tours at Tokyo Dome (check the schedule)","東京ドーム ライブ"],
 [9,1,28,"osaka","concert","Big band and artist tours at Kyocera Dome Osaka (check the schedule)","京セラドーム大阪 ライブ"],
 [10,1,28,"tokyo","concert","Big band and artist tours at Tokyo Dome (check the schedule)","東京ドーム ライブ"],
 [10,1,28,"osaka","concert","Big band and artist tours at Kyocera Dome Osaka (check the schedule)","京セラドーム大阪 ライブ"],
 [11,1,28,"tokyo","concert","Big band and artist tours at Tokyo Dome (check the schedule)","東京ドーム ライブ"],
 [11,1,28,"osaka","concert","Big band and artist tours at Kyocera Dome Osaka (check the schedule)","京セラドーム大阪 ライブ"],
 [12,1,28,"tokyo","concert","Big band and artist tours at Tokyo Dome (check the schedule)","東京ドーム ライブ"],
 [12,1,28,"osaka","concert","Big band and artist tours at Kyocera Dome Osaka (check the schedule)","京セラドーム大阪 ライブ"],
 [7,24,26,"niigata","concert","Fuji Rock Festival (Naeba)","フジロックフェスティバル"],
 [8,2,11,"ibaraki","concert","Rock in Japan Festival (Hitachinaka)","ROCK IN JAPAN FESTIVAL"],
 [8,1,4,"tokyo","concert","Tokyo Idol Festival (Odaiba)","TOKYO IDOL FESTIVAL"],
 [8,14,16,"sapporo","concert","Rising Sun Rock Festival (Ishikari)","RISING SUN ROCK FESTIVAL"],
 [8,15,17,"tokyo","concert","Summer Sonic Tokyo (Chiba)","サマーソニック 東京"],
 [8,15,17,"osaka","concert","Summer Sonic Osaka (Maishima)","サマーソニック 大阪"],
 [8,25,27,"saitama","concert","Animelo Summer Live (Saitama Super Arena)","アニサマ"],
 [9,20,22,"tokyo","concert","Ultra Japan (Odaiba)","ULTRA JAPAN"],
 [12,27,31,"chiba","concert","Countdown Japan (Makuhari Messe)","COUNTDOWN JAPAN"],
 [12,31,0,"tokyo","concert","NHK Kohaku Uta Gassen (NHK Hall)","NHK紅白歌合戦"],
 [1,1,3,"tokyo","matsuri","Hatsumode at Meiji Jingu","明治神宮 初詣"],
 [1,2,0,"tokyo","culture","New Year Greeting at the Imperial Palace","皇居 新年一般参賀"],
 [1,6,0,"tokyo","culture","Tokyo Fire Brigade New Year Parade (Dezomeshiki)","東京消防出初式"],
 [1,3,0,"fukuoka","matsuri","Tamaseseri at Hakozaki Shrine","箱崎宮 玉せせり"],
 [1,9,11,"osaka","matsuri","Toka Ebisu at Imamiya Ebisu Shrine","今宮戎神社 十日戎"],
 [1,14,0,"sendai","matsuri","Dontosai at Osaki Hachimangu","大崎八幡宮 どんと祭"],
 [1,1,31,"tokyo","illum","Marunouchi Illumination","丸の内イルミネーション"],
 [2,4,11,"sapporo","snow","Sapporo Snow Festival","さっぽろ雪まつり"],
 [2,3,0,"tokyo","matsuri","Setsubun at Zojoji and Sensoji","節分 増上寺・浅草寺"],
 [2,2,4,"kyoto","matsuri","Setsubun Festival at Yoshida Shrine","吉田神社 節分祭"],
 [2,8,28,"tokyo","flowers","Yushima Tenjin Plum Festival","湯島天神 梅まつり"],
 [2,25,0,"kyoto","flowers","Plum Blossom Festival at Kitano Tenmangu","北野天満宮 梅花祭"],
 [2,15,28,"yokohama","culture","Chinese New Year in Yokohama Chinatown","横浜中華街 春節"],
 [3,1,0,"tokyo","sports","Tokyo Marathon","東京マラソン"],
 [3,8,0,"nagoya","sports","Nagoya Women's Marathon","名古屋ウィメンズマラソン"],
 [3,20,31,"tokyo","flowers","Cherry blossoms at Chidorigafuchi and Ueno Park","千鳥ヶ淵・上野公園 桜"],
 [3,1,15,"fukuoka","flowers","Plum blossoms at Dazaifu Tenmangu","太宰府天満宮 梅"],
 [3,25,31,"yokohama","flowers","Cherry blossoms at Sankeien Garden","三溪園 桜"],
 [3,25,31,"hiroshima","flowers","Cherry blossoms at Hiroshima Castle","広島城 桜"],
 [4,1,10,"kyoto","flowers","Cherry blossoms at Maruyama Park and Philosopher's Path","円山公園・哲学の道 桜"],
 [4,1,30,"kyoto","culture","Miyako Odori","都をどり"],
 [4,8,14,"osaka","flowers","Cherry Blossom Passage at the Mint Bureau","造幣局 桜の通り抜け"],
 [4,1,10,"tokyo","flowers","Cherry blossoms at Shinjuku Gyoen","新宿御苑 桜"],
 [5,3,5,"hiroshima","matsuri","Hiroshima Flower Festival","ひろしまフラワーフェスティバル"],
 [5,3,4,"fukuoka","matsuri","Hakata Dontaku","博多どんたく"],
 [5,15,0,"kyoto","matsuri","Aoi Matsuri","葵祭"],
 [5,15,17,"tokyo","matsuri","Sanja Matsuri in Asakusa","三社祭"],
 [5,16,17,"sendai","matsuri","Sendai Aoba Festival","仙台・青葉まつり"],
 [5,16,17,"kobe","matsuri","Kobe Festival","神戸まつり"],
 [5,20,31,"sapporo","flowers","Sapporo Lilac Festival","さっぽろライラックまつり"],
 [6,10,14,"sapporo","matsuri","YOSAKOI Soran Festival","YOSAKOIソーラン祭り"],
 [6,7,17,"tokyo","matsuri","Sanno Festival (even years)","山王祭（偶数年）"],
 [6,1,30,"tokyo","flowers","Hydrangeas at Hakusan Shrine","白山神社 あじさい祭"],
 [6,1,30,"kyoto","flowers","Hydrangeas at Mimuroto-ji","三室戸寺 あじさい"],
 [6,1,30,"yokohama","flowers","Hydrangeas at Hakkeijima Sea Paradise","横浜・八景島 あじさい"],
 [7,1,31,"kyoto","matsuri","Gion Matsuri","祇園祭"],
 [7,1,15,"fukuoka","matsuri","Hakata Gion Yamakasa","博多祇園山笠"],
 [7,24,25,"osaka","matsuri","Tenjin Matsuri","天神祭"],
 [7,25,0,"tokyo","fireworks","Sumida River Fireworks","隅田川花火大会"],
 [7,13,16,"tokyo","matsuri","Mitama Matsuri at Yasukuni Shrine","みたままつり"],
 [7,17,31,"sapporo","food","Sapporo Summer Festival Beer Garden","さっぽろ夏まつり ビアガーデン"],
 [7,18,20,"nagoya","matsuri","Nagoya Minato Matsuri","名古屋みなと祭"],
 [8,6,8,"sendai","matsuri","Sendai Tanabata Festival","仙台七夕まつり"],
 [8,6,0,"hiroshima","culture","Peace Memorial Ceremony and Lantern Floating","平和記念式典・とうろう流し"],
 [8,16,0,"kyoto","matsuri","Gozan Okuribi (Daimonji bonfires)","五山送り火"],
 [8,1,0,"osaka","fireworks","Naniwa Yodogawa Fireworks","なにわ淀川花火大会"],
 [8,1,0,"kobe","fireworks","Minato Kobe Fireworks","みなと神戸海上花火大会"],
 [8,22,23,"tokyo","matsuri","Koenji Awa Odori","東京高円寺阿波おどり"],
 [8,1,31,"sapporo","food","Odori Park Beer Garden","大通ビアガーデン"],
 [9,12,13,"sendai","music","Jozenji Street Jazz Festival","定禅寺ストリートジャズフェスティバル"],
 [9,12,18,"fukuoka","matsuri","Hojoya at Hakozaki Shrine","箱崎宮 放生会"],
 [9,13,14,"osaka","matsuri","Kishiwada Danjiri Festival","岸和田だんじり祭"],
 [9,20,28,"kyoto","culture","Moon-viewing at Daikakuji","大覚寺 観月の夕べ"],
 [9,11,30,"sapporo","food","Sapporo Autumn Fest","さっぽろオータムフェスト"],
 [10,22,0,"kyoto","matsuri","Jidai Matsuri","時代祭"],
 [10,17,18,"nagoya","matsuri","Nagoya Festival","名古屋まつり"],
 [10,31,0,"tokyo","culture","Halloween in Shibuya","渋谷ハロウィン"],
 [10,25,31,"tokyo","culture","Tokyo International Film Festival","東京国際映画祭"],
 [11,2,4,"fukuoka","matsuri","Hakata Okunchi","博多おくんち"],
 [11,15,30,"kyoto","momiji","Autumn leaves at Tofuku-ji and Kiyomizu-dera","東福寺・清水寺 紅葉"],
 [11,15,30,"tokyo","momiji","Ginkgo Festival at Jingu Gaien","神宮外苑 いちょう祭り"],
 [11,15,0,"tokyo","culture","Shichi-Go-San at Meiji Jingu","七五三"],
 [11,15,30,"osaka","momiji","Autumn leaves at Minoo Park","箕面公園 紅葉"],
 [11,15,30,"osaka","illum","Midosuji Illumination","御堂筋イルミネーション"],
 [11,20,30,"yokohama","market","Christmas Market at Red Brick Warehouse","横浜赤レンガ倉庫 クリスマスマーケット"],
 [11,20,30,"sapporo","market","Munich Christmas Market in Sapporo","ミュンヘン・クリスマス市 in Sapporo"],
 [11,15,30,"nagoya","market","Christmas Market in Hisaya-odori Park","ナゴヤ クリスマスマーケット"],
 [11,15,30,"tokyo","illum","Roppongi Hills and Tokyo Midtown Illuminations","六本木ヒルズ・東京ミッドタウン イルミネーション"],
 [12,1,25,"tokyo","market","Christmas Market at Roppongi Hills","六本木ヒルズ クリスマスマーケット"],
 [12,3,14,"kobe","illum","Kobe Luminarie","神戸ルミナリエ"],
 [12,1,25,"osaka","illum","Osaka Hikari Renaissance","大阪・光のルネサンス"],
 [12,1,25,"osaka","market","Umeda Sky Building German Christmas Market","梅田スカイビル ドイツ・クリスマスマーケット"],
 [12,12,31,"sendai","illum","SENDAI Hikari no Pageant","SENDAI光のページェント"],
 [12,1,25,"sapporo","illum","Sapporo White Illumination","さっぽろホワイトイルミネーション"],
 [12,1,31,"hiroshima","illum","Hiroshima Dreamination","ひろしまドリミネーション"],
 [12,12,21,"kyoto","illum","Arashiyama Hanatoro","嵐山花灯路"],
 [12,17,19,"tokyo","culture","Hagoita-ichi at Sensoji","浅草寺 羽子板市"],
 [12,15,16,"tokyo","food","Setagaya Boro-ichi","世田谷ボロ市"],
 [12,31,0,"tokyo","culture","Joya no Kane at Zojoji","増上寺 除夜の鐘"],
 [12,1,25,"fukuoka","illum","Hakata Station Illumination","博多駅 イルミネーション"],
 [12,1,25,"yokohama","illum","Yokohama Minato Mirai Illumination","横浜みなとみらい イルミネーション"]
];
const EVS={m:new Date().getMonth()+1,city:"all",all:false};
function evLoc(){return (typeof HTML_LANG!=="undefined"&&HTML_LANG[lang])||"en"}
function evDate(e){
  const loc=evLoc(),y=new Date().getFullYear(),a=new Date(y,e[0]-1,e[1]),b=new Date(y,e[0]-1,e[2]||e[1]);
  try{const f=new Intl.DateTimeFormat(loc,{month:"short",day:"numeric"});return "~ "+(e[2]&&e[2]!==e[1]?(f.formatRange?f.formatRange(a,b):f.format(a)+" – "+f.format(b)):f.format(a))}catch(x){return "~ "+e[0]+"/"+e[1]}
}
function evRender(){
  const host=document.getElementById("evBox");if(!host)return;
  const X=EV_TXT[lang]||EV_TXT.en,loc=evLoc(),mName=new Date(2026,EVS.m-1,1).toLocaleDateString(loc,{month:"long"});
  let list=EV.filter(e=>e[0]===EVS.m&&(EVS.city==="all"||e[3]===EVS.city)).sort((a,b)=>a[1]-b[1]);
  const total=list.length,shown=EVS.all?list:list.slice(0,6);
  const esc2=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  host.innerHTML='<div class="evnav"><button type="button" class="evarr" data-ev="prev" aria-label="'+esc2(X.prev)+'">‹</button><b class="evmonth">'+esc2(mName)+'</b><button type="button" class="evarr" data-ev="next" aria-label="'+esc2(X.next)+'">›</button></div>'
   +'<div class="evchips" role="group">'+['all'].concat(EV_CITIES).map(c=>'<button type="button" class="chip" data-evc="'+c+'" aria-pressed="'+(EVS.city===c)+'">'+esc2(c==="all"?X.all:EV_CITY_N[c][lang]||EV_CITY_N[c].en)+'</button>').join("")+'</div>'
   +(total?'<div class="evlist">'+shown.map(e=>{const T2=EV_TYPE[e[4]],nm=lang==="ja"?e[6]:e[5],sub=lang==="ja"?"":e[6];
      return '<article class="evc"><div class="evic" aria-hidden="true">'+T2.ic+'</div><div class="evb"><div class="evd">'+esc2(evDate(e))+'</div><h3>'+esc2(nm)+'</h3>'+(sub?'<div class="evja">'+esc2(sub)+'</div>':'')
        +'<div class="evm"><span class="tag">'+esc2(EV_CITY_N[e[3]][lang]||EV_CITY_N[e[3]].en)+'</span><span class="tag">'+esc2(T2[lang]||T2.en)+'</span><a href="https://www.google.com/search?q='+encodeURIComponent(e[6]+" "+new Date().getFullYear())+'" target="_blank" rel="noopener noreferrer">'+esc2(X.det)+' ↗</a></div></div></article>'}).join("")+'</div>'
      +(total>6?'<button type="button" class="btn ghost evmore" data-ev="more">'+esc2(EVS.all?X.less:X.more+" ("+(total-6)+")")+'</button>':'')
     :'<p class="evnone">'+esc2(X.none)+'</p>')
   +'<p class="evinfo">ℹ️ '+esc2(X.info)+'</p>';
  const h=document.getElementById("evTitle"),s=document.getElementById("evSub");if(h)h.textContent=X.t;if(s)s.textContent=X.s;
}
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-ev]"),c=e.target.closest("[data-evc]");
  if(a){const k=a.dataset.ev;if(k==="prev")EVS.m=EVS.m===1?12:EVS.m-1;if(k==="next")EVS.m=EVS.m===12?1:EVS.m+1;if(k==="more")EVS.all=!EVS.all;else EVS.all=false;evRender()}
  if(c){EVS.city=c.dataset.evc;EVS.all=false;evRender()}
});
