{
const ROOT=document.documentElement.dataset.root;
/* ▼ 設定：ここだけ書き換えれば使えます。
   BLOG は投資ブログへの案内です。url がブログ、post が「浮いたお金」の下に出す記事です。
   PARTNERS に書いたものだけが、各事業部の下に表示されます。書き方の例：
   kotei:[{url:"https://自分のブログ/記事/",title:"記事のタイトル",text:"ひとこと説明",pr:true}]
   アフィリエイトリンクを含むものは pr:true にすると「PR」と表示されます。 */
const BLOG={name:"投資夫婦の資産形成術",url:"https://mimikaki.org/",
 post:{url:"https://mimikaki.org/tsumitate-investment-contribution-power/",title:"積立投資は入金力で差がつく"}};
const PARTNERS={denki:[],kaden:[],kotei:[
 {url:"https://mimikaki.org/rakuten-shareholder-benefit-povo-low-cost-mobile/",title:"スマホ代が月100円ほどになった、わが家の2回線の使い方",text:"楽天の株主優待とpovoの組み合わせです。株を持つ必要があるので、条件とリスクも書いています。",pr:false},
 {url:"https://mimikaki.org/insurance-public-coverage-who-needs/",title:"保険に入る意味はある？",text:"公的保障でどこまで足りるかと、保険が必要な人・いらない人をまとめています。",pr:false}]};
/* ▲ 設定ここまで */

const KEY="meoto-group-v2",RATE=31,SUBS=1000,BULB=(54-7.5)*5*365/1000*RATE;
const PH={big:["大手4キャリア",4427],online:["オンライン専用プラン",3141],sub:["サブブランド",2718],mvno:["格安SIM（MVNO）",1681]};
const EL=[["1人",7337],["2人",12144],["3人",13915],["4人",13928],["5人",15665],["6人以上",17322]];
const K=[
 {"id":"reizouko","n":"冷蔵庫","y":"2016〜2017年","c":200000,"cs":[100000,150000,200000,300000],"s":[["451〜550L（3〜4人）",279.0,267.0,128,224],["551L〜（4人以上）",310.0,281.0,83,84]]},
 {"id":"tv","n":"テレビ","y":"2021〜2022年","c":100000,"cs":[50000,100000,150000,200000],"s":[["32V型前後",64.0,60.0,45,63],["40〜45V型",118.0,96.0,65,126],["48〜52V型",156.0,115.0,65,98],["55V型前後",180.0,133.0,78,145],["65V型前後",222.5,160.0,82,157],["70V型以上",276.0,196.5,59,230]]},
 {"id":"toilet","n":"温水洗浄便座","y":"2016〜2017年","c":30000,"cs":[20000,30000,50000,80000],"s":[["貯湯式",246.0,203.0,67,32],["瞬間式",113.0,110.5,26,60]]},
 {"id":"aircon","n":"エアコン","y":"2019〜2020年","c":150000,"cs":[80000,100000,150000,250000],"s":[["2.2kW（6畳用）",717.0,717.0,71,431],["2.5kW（8畳用）",815.0,815.0,73,412],["2.8kW（10畳用）",913.0,913.0,89,472],["3.6kW（12畳用）",1098.0,1362.0,37,250],["4.0kW（14畳用）",1401.0,1484.0,93,452],["5.6kW（18畳用）",1926.0,2118.0,61,367],["6.3kW以上（20畳以上）",2316.0,2383.0,85,548]]},
 {"id":"rice","n":"炊飯器","y":"2016〜2017年","c":20000,"cs":[10000,20000,40000,80000],"s":[["3合炊き前後（〜0.72L）",49.9,48.1,26,107],["5.5合炊き前後（0.8〜1.0L）",84.9,83.4,75,185],["1升炊き前後（1.3L〜）",133.6,135.0,44,59]]},
 {"id":"led","n":"電球（白熱→LED）","y":"白熱電球","c":1000,"cs":[500,1000,2000],"s":[["1個（60W形・1日5時間）",98.55,13.69,0,0]]}
];
const FX=["スマホ（ひとり目）","スマホ（ふたり目）","自宅のネット回線","保険","その他"];
const init=()=>({p1:"big",p2:"big",to:"sub",pp:1,cut:1,bulb:0,sb:1,sim:false,kd:0,ks:0,kc:K[0].c,kon:false,fx:FX.map(()=>["",""])});
let st=init();
try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(s&&Array.isArray(s.fx)&&s.fx.length===FX.length&&K[s.kd]&&K[s.kd].s[s.ks]&&PH[s.p1]&&PH[s.to]&&EL[s.pp])st={...st,...s}}catch(e){}
/* このページにない部品は、空の箱で受け流す */
const none=()=>document.createElement("div").appendChild(document.createElement("i"));
const $=id=>document.getElementById(id)||none(),all=q=>[...document.querySelectorAll(q)];
const pos=v=>{const x=parseFloat(v);return isFinite(x)&&x>0?x:0};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const yen=v=>(v<0?"−":"")+"¥"+Math.abs(Math.round(v)).toLocaleString("ja-JP");
const man=v=>v<1e4?yen(v):(v/1e4).toLocaleString("ja-JP",{maximumFractionDigits:v<1e5?1:0})+"万円";
let el={diff:0,price:31,alt:28};

/* questions: key, title, note, options */
const phones=[["big","大手（ドコモ・au・ソフトバンク・楽天）"],["online","オンライン専用"],["sub","サブブランド"],["mvno","格安SIM"]];
const Q={
 p1:()=>["スマホ（ひとり目）","今の契約",phones],
 p2:()=>["スマホ（ふたり目）","今の契約",[...phones,["none","いない"]]],
 to:()=>["乗り換えるなら","",[["online","オンライン専用"],["sub","サブブランド"],["mvno","格安SIM"]]],
 pp:()=>["世帯の人数","電気代の平均に使います",EL.map((e,i)=>[i,e[0]])],
 cut:()=>["電気の単価をいくら下げられそう？","1kWhあたり",[[0,"変えない"],[1,"1円"],[2,"2円"],[3,"3円"]]],
 bulb:()=>["白熱電球が残っている数","",[[0,"ない"],[1,"1個"],[3,"3個"],[5,"5個"]]],
 sb:()=>["使っていないサブスク","1つ月1,000円で計算",[[0,"ない"],[1,"1つ"],[2,"2つ"],[3,"3つ"]]],
 kd:()=>["買い替える家電","",K.map((k,i)=>[i,k.n])],
 ks:()=>["サイズ・種類","",K[st.kd].s.map((s,i)=>[i,s[0]])],
 kc:()=>["買い替え費用","仮の金額",K[st.kd].cs.map(c=>[c,c<1e4?c.toLocaleString()+"円":c/1e4+"万円"])]
};
function chips(only){all("[data-ch]").forEach((b,j)=>{const k=b.dataset.ch;if(only&&!only.includes(k))return;const q=Q[k]();
 b.innerHTML=`<fieldset><legend>${q[0]}${q[1]?`<small>${q[1]}</small>`:""}</legend><div class="ch">${q[2].map((o,i)=>`<label><input type="radio" id="c-${j}-${i}" name="c-${j}" data-k="${k}" value="${o[0]}">${o[1]}</label>`).join("")}</div></fieldset>`})}
const sync=()=>{all("[data-k]").forEach(e=>e.checked=e.value===String(st[e.dataset.k]));$("kon").checked=st.kon;if(document.activeElement!==$("kcIn"))$("kcIn").value=st.kc};

function phone(i){
 const x=st.fx[i],k=st[i?"p2":"p1"];
 if(x[0]!==""&&x[1]!=="")return Math.max(0,pos(x[0])-pos(x[1]))*12;
 return k==="none"?0:Math.max(0,PH[k][1]-PH[st.to][1])*12;
}
function saves(){
 const a=phone(0),b=phone(1),sub=st.sb*SUBS*12,oth=[2,3,4].reduce((t,i)=>t+Math.max(0,pos(st.fx[i][0])-(st.fx[i][1]===""?pos(st.fx[i][0]):pos(st.fx[i][1])))*12,0);
 const x=K[st.kd].s[st.ks],kd=Math.max(0,x[1]-x[2])*RATE,led=st.bulb*BULB;
 const e=st.sim?Math.max(0,el.diff):EL[st.pp][1]*12/RATE*st.cut;
 return {a,b,sub,oth,kotei:a+b+sub+oth,denki:e,kd,led,kaden:led+(st.kon&&K[st.kd].id!=="led"?kd:0)};
}
const bars=(L,mx)=>L.map(b=>`<${b.h?`a href="${b.h}"`:"div style=display:block"}${b.v===mx&&mx?' class="hi"':""}><div><b>${b.n}</b><span class="num">${yen(b.v)}</span></div><i style="--w:${mx?b.v/mx*100:0}%"></i>${b.t?`<small>${b.t}</small>`:""}</${b.h?"a":"div"}>`).join("");
function pay(svg,s,c,ky,pb){
  const W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;
  const X=Math.max(ky,Math.min(30,isFinite(pb)?Math.ceil(pb*1.15):ky)),L=58,R=12,T=26,B=26,top=Math.max(1,c*1.1,s*X);
  const x=y=>L+(W-L-R)*y/X,yy=v=>H-B-(H-T-B)*v/top,ys=X<=4?1:X<=12?2:5;let ax="";
  for(let y=0;y<=X;y+=ys)ax+=`<text x="${x(y)}" y="${H-6}" text-anchor="${y===X?"end":"middle"}" fill="#e4f1f0">${y}年</text>`;
  const kx=x(ky),end=kx>W*.62;
  svg.innerHTML=`<path d="M${x(0)} ${yy(0)}L${x(X)} ${yy(s*X)}V${yy(0)}Z" fill="#8fd8d1"/><path d="M${L} ${yy(c)}H${W-R}" stroke="#ffd23f" stroke-width="4"/><path d="M${L} ${yy(0)}H${W-R}" stroke="#fff" stroke-opacity=".5"/><path d="M${kx} ${T-6}V${yy(0)}" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/><text x="${kx+(end?-6:6)}" y="14" text-anchor="${end?"end":"start"}" fill="#fff">${ky}年使った時点</text><text x="${L-8}" y="${yy(c)+4}" text-anchor="end" fill="#ffd23f">${c>=1e4?(c/1e4).toLocaleString("ja-JP",{maximumFractionDigits:1})+"万":Math.round(c).toLocaleString()}</text>`+ax;
}


function draw(){
 const s=saves(),S=s.kotei+s.denki+s.kaden,c=K[st.kd],x=c.s[st.ks],cost=pos(st.kc);
 all('[data-o="sum"]').forEach(e=>e.textContent=yen(S));
 $("ten").innerHTML=S?`そのまま10年貯めると <b class="num">${man(S*10)}</b> になります。`:"今の契約がもう安いか、見直す項目が選ばれていません。";
 const kt=[s.a+s.b?"スマホ "+yen(s.a+s.b):"",s.sub?"サブスク "+yen(s.sub):"",s.oth?"そのほか "+yen(s.oth):""].filter(Boolean).join("、");
 const et=st.sim?`電力事業部の計算（単価${el.price}円から${el.alt}円）`:st.cut?`${EL[st.pp][0]}世帯の平均で、単価を${st.cut}円下げた場合`:"単価は変えない設定です";
 const dt=[st.bulb?`電球${st.bulb}個をLEDに`:"",st.kon&&c.id!=="led"?c.n+"の買い替え":""].filter(Boolean).join("、")||"見直す家電が選ばれていません";
 const T=[{n:"固定費事業部",v:s.kotei,t:kt||"見直す項目が選ばれていません",h:ROOT+"kotei/"},{n:"電力事業部",v:s.denki,t:et,h:ROOT+"denki/"},{n:"家電事業部",v:s.kaden,t:dt,h:ROOT+"kaden/"}];
 $("bars").innerHTML=bars(T,Math.max(...T.map(t=>t.v)));
 /* fixed costs */
 $("fBig").textContent=yen(s.kotei);
 const F=[{n:"スマホ（ひとり目）",v:s.a},{n:"スマホ（ふたり目）",v:s.b},{n:"サブスク",v:s.sub},{n:"そのほか",v:s.oth}].filter((f,i)=>i<1||f.v||(i===1&&st.p2!=="none"));
 $("fBars").innerHTML=bars(F,Math.max(...F.map(f=>f.v)));
 st.fx.forEach((f,i)=>{const d=$("fd"+i);if(d)d.textContent=f[0]!==""&&f[1]!==""?yen(Math.max(0,pos(f[0])-pos(f[1]))*12):"−"});
 /* electricity */
 $("uMsg").innerHTML=st.sim?`連結決算には、ここで計算した差額 <b class="num">${yen(Math.max(0,el.diff))}</b> を使っています。`:`ここで計算した差額は1年で <b class="num">${yen(Math.max(0,el.diff))}</b> です。連結決算には、今は世帯人数の平均を使っています。`;
 $("uBtn").textContent=st.sim?"平均での計算に戻す":"この結果を決算に使う";
 /* appliances */
 $("kon").parentNode.hidden=c.id==="led";
 const pb=s.kd?cost/s.kd:Infinity,Y=c.id==="led"?5:10,bal=s.kd*Y-cost;
 $("kBig").innerHTML=!cost?"−":!s.kd?"取れません":pb>99?"99年以上":pb<1?Math.max(0,Math.ceil(pb*12))+"<small>か月</small>":pb.toFixed(1)+"<small>年</small>";
 $("kMsg").innerHTML=!cost?"<p>買い替え費用を選ぶか入力すると、何年で元が取れるかが出ます。</p>":s.kd?`<p>電気代の差は1年で <b class="num">${yen(s.kd)}</b>。${Y}年使うと、差し引き <b class="num">${yen(Math.abs(bal))}</b> の${bal>=0?"プラス":"マイナス"}です。</p><p>${bal>=0?"電気代だけで元が取れる買い替えです。":"電気代のためだけに急いで買い替えるのは損です。壊れたときや、容量を変えたいときに選ぶのが合っています。"}</p>`:"<p>このサイズでは、最近の機種のほうが電気代が安いとは言えません。新しさより、機種ごとの消費電力量を見比べて選ぶのが合っています。</p>";
 $("kNote").textContent=c.id==="led"?"54Wの白熱電球と7.5WのLEDの比較です（31円/kWh）。連結決算には、トップの「白熱電球が残っている数」を選ぶと入ります。":`${c.y}に掲載された${x[3]}機種（中央値 ${x[1]}kWh）と、2025〜2026年に掲載された${x[4]}機種（${x[2]}kWh）の比較です（31円/kWh）。これより古い家電は、差がもっと大きいことがあります。`;
 pay($("cK"),s.kd,cost,Y,pb);
 try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
}

const fxRows=()=>{$("fx").innerHTML=FX.map((f,i)=>`<tr><td>${f}</td>${[0,1].map(j=>`<td><input id="f${i}${j}" type="number" inputmode="numeric" min="0" step="100" data-f="${i},${j}" value="${esc(st.fx[i][j])}" aria-label="${f} ${j?"見直し後":"今"}の月額"></td>`).join("")}<td class="num" id="fd${i}"></td></tr>`).join("")};
document.addEventListener("input",e=>{
 const t=e.target;
 if(t.dataset.f){const [i,j]=t.dataset.f.split(",");st.fx[i][j]=t.value;return draw()}
 if(t.id==="kon"){st.kon=t.checked;return draw()}
 if(t.id==="kcIn"){st.kc=t.value;sync();return draw()}
 const k=t.dataset.k;if(!k)return;
 st[k]=["p1","p2","to"].includes(k)?t.value:+t.value;
 if(k==="cut"||k==="pp")st.sim=false;
 if(k==="kd"){st.ks=0;st.kc=K[st.kd].c;chips(["ks","kc"])}
 sync();draw();
});
$("uBtn").onclick=()=>{st.sim=!st.sim;draw()};
$("reset").onclick=()=>{st=init();chips(["ks","kc"]);fxRows();el={diff:0,price:31,alt:28};try{localStorage.removeItem("denki-sim-v5")}catch(e){}$("ds-reset").click();sync();draw()};

/* the electricity tool reports its result here */
if(st.el&&isFinite(st.el.diff)&&isFinite(st.el.price)&&isFinite(st.el.alt))el=st.el;
document.addEventListener("dsim",e=>{el=st.el=e.detail;draw()});
if(window.dsimLast)el=st.el=window.dsimLast;

/* sister blog, partners and source tables */
const lk=(u,t)=>u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`:`<b>${esc(t)}</b>`,bl=lk(BLOG.url,BLOG.name);
all("[data-blog]").forEach(e=>e.innerHTML="この金額を毎月の積立に足すと、どう変わる？ 姉妹ブログの「"+lk(BLOG.post.url,BLOG.post.title)+"」で書いています。");
all("[data-blog2]").forEach(e=>e.innerHTML="投資の話は、姉妹ブログ「"+bl+"」にまとめています。");
let ads=false;
all("[data-pt]").forEach(b=>{const L=PARTNERS[b.dataset.pt].filter(x=>x.url);b.hidden=!L.length;ads=ads||L.some(x=>x.pr);b.innerHTML="<h3>姉妹ブログの記事</h3>"+L.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener${x.pr?" sponsored":""}"><b>${esc(x.title)}</b>${x.pr?"<em>PR</em>":""}<br>${esc(x.text||"")}</a>`).join("")});
$("ad").hidden=!ads;
$("tP").innerHTML=Object.values(PH).map(p=>`<tr><td>${p[0]}</td><td class="num">${yen(p[1])}</td></tr>`).join("");
$("tE").innerHTML=EL.map(p=>`<tr><td>${p[0]}</td><td class="num">${yen(p[1])}</td></tr>`).join("");
$("bOne").textContent=yen(BULB);
$("tK").innerHTML=K.filter(k=>k.id!=="led").map(k=>k.s.map(x=>{const d=(x[1]-x[2])*RATE;return `<tr><td>${k.n} ${x[0]}<br><small>以前は${k.y}掲載</small></td><td class="num">${x[1]}kWh</td><td class="num">${x[2]}kWh</td><td class="num">${Math.round(d)===0?"同じ":d>0?yen(d)+"安い":yen(-d)+"高い"}</td></tr>`}).join("")).join("");

let lastW=0;
const wo=new ResizeObserver(es=>{const w=es[0].contentRect.width;if(w!==lastW){lastW=w;draw()}});wo.observe(document.body);
chips();fxRows();sync();draw();
}
