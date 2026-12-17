{
const ROOT=document.documentElement.dataset.root;
/* ▼ 設定：ここだけ書き換えれば使えます。
   BLOG は投資ブログへの案内です。url がブログ、post が「浮いたお金」の下に出す記事です。
   PARTNERS に書いたものだけが、各事業部の計算結果のすぐ下に表示されます。書き方の例：
   kotei:[{url:"https://広告のリンク/",title:"サービス名",text:"ひとこと説明",pr:true}]
   アフィリエイトリンクを含むものは pr:true にすると「PR」と表示されます。 */
const BLOG={name:"投資夫婦の資産形成術",url:"https://mimikaki.org/",
 post:{url:"https://mimikaki.org/tsumitate-investment-contribution-power/",title:"積立投資は入金力で差がつく"}};
const PARTNERS={denki:[],kaden:[],hoken:[],kuruma:[],jutaku:[],gas:[],shokuhi:[],subsc:[],zei:[],kotei:[]};
/* ▲ 設定ここまで */

const KEY="meoto-group-v3",RATE=31,SUBS=1000,BULB=(54-7.5)*5*365/1000*RATE;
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
const FX=["スマホ（ひとり目）","スマホ（ふたり目）","自宅のネット回線"];
/* 家計調査2025年の食費（合計, うち外食）と、ふるさと納税の上限の目安（千円） */
const FOOD=[[44659, 9761], [79340, 10805], [92240, 14899], [103384, 20472], [112019, 21459], [123241, 20382]],TAX={"300": [28, 19, 19, 15, 11, 7], "400": [42, 33, 33, 29, 25, 21], "500": [61, 49, 49, 44, 40, 36], "600": [77, 69, 69, 66, 60, 57], "700": [108, 86, 86, 83, 78, 75], "800": [129, 120, 120, 116, 110, 107], "1000": [180, 171, 166, 163, 157, 153]},TAXF=["独身・共働き", "夫婦（配偶者控除あり）", "共働き＋高校生1人", "共働き＋大学生1人", "夫婦＋高校生1人", "共働き＋大学生・高校生"],CARS={kei:["軽自動車",18,11400*12+10800],std:["普通車",13,14100*12+30500],big:["ミニバン・SUV",11]},FUEL=173.5;
const MU={
 gm:["やってみること","",[["sh","シャワーを1人1日1分短くする",n=>2507.5*n],["lv","お湯をためる量を2〜3cm減らす",()=>4580],["iv","家族が間をあけずに入る",n=>n>1?2940:0],["bt","お風呂の温度を42℃から40℃にする",()=>2070],["st","シャワーの温度を42℃から40℃にする",()=>2000],["fu","お風呂にふたをする",()=>1470],["di","食器を洗うお湯を40℃から38℃にする",()=>1300]]],
 eco:["運転でできること","",[["e1","ふんわり発進する",.0969],["e2","加速と減速を少なくする",.034],["e3","早めにアクセルを離す",.021],["e4","5秒以上の停車でエンジンを止める",.0201]].map(x=>[x[0],x[1],()=>fuel()*x[2]])],
 sl:["この1か月、使っていないもの","月額は仮の金額",[["v1","動画配信",1000],["v2","動画配信（2つ目）",1000],["mu","音楽",1000],["bk","電子書籍・雑誌",500],["nw","新聞・ニュース",2000],["cl","写真や書類の保存",400],["ap","アプリ・ゲーム",500],["gy","ジム",8000],["wt","ウォーターサーバー",4000],["bx","食品や日用品の定期便",2000]].map(x=>[x[0],x[1],()=>x[2]*12])]
};
const init=()=>({p1:"big",p2:"big",to:"sub",pp:1,cut:1,bulb:0,sb:1,net:0,hn:29417,ha:10000,ct:"std",km:7000,ci:22000,c2:"none",eco:["e1"],lb:2500,ly:25,lr:2,ln:1.5,gm:["sh","fu"],out:2,dr:2,pb:5,sl:[],ti:500,tf:0,on:{},sim:false,kd:0,ks:0,kc:K[0].c,kon:false,fx:FX.map(()=>["",""])});
let st=init();
try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(s&&Array.isArray(s.fx)&&s.fx.length===FX.length&&K[s.kd]&&K[s.kd].s[s.ks]&&PH[s.p1]&&PH[s.to]&&EL[s.pp])st={...st,...s}}catch(e){}
/* このページにない部品は、空の箱で受け流す */
const none=()=>document.createElement("div").appendChild(document.createElement("i"));
const $=id=>document.getElementById(id)||none(),all=q=>[...document.querySelectorAll(q)];
const fuel=()=>pos(st.km)/CARS[st.ct][1]*FUEL;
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
 net:()=>["自宅のネット回線","月にいくら下げられそう？",[[0,"変えない"],[500,"500円"],[1000,"1,000円"],[2000,"2,000円"]]],
 hn:()=>["今の保険料","家族の合計（月額）",[[5000,"5,000円"],[10000,"1万円"],[20000,"2万円"],[29417,"約3万円（平均）"],[50000,"5万円"]]],
 ha:()=>["見直したあとの保険料","月額",[[0,"0円"],[3000,"3,000円"],[5000,"5,000円"],[10000,"1万円"],[20000,"2万円"]]],
 ct:()=>["おもに乗る車","",Object.entries(CARS).map(([k,c])=>[k,c[0]])],
 km:()=>["1年に走る距離","平均は約6,700km",[[3000,"3,000km"],[5000,"5,000km"],[7000,"7,000km"],[10000,"1万km"],[15000,"1.5万km"]]],
 ci:()=>["自動車保険","見積もりで下がりそうな額（年）",[[0,"変えない"],[10000,"1万円"],[22000,"約2万円（平均）"],[30000,"3万円"]]],
 c2:()=>["2台目の車","",[["none","ない・手放さない"],["kei","軽を手放す"],["std","普通車を手放す"]]],
 lb:()=>["ローンの残高","",[1000,1500,2000,2500,3000,4000].map(v=>[v,v.toLocaleString()+"万円"])],
 ly:()=>["残りの年数","",[10,15,20,25,30,35].map(v=>[v,v+"年"])],
 lr:()=>["今の金利","年",[1,1.5,2,2.5,3,3.5].map(v=>[v,v.toFixed(1)+"％"])],
 ln:()=>["新しい金利","年",[1,1.3,1.5,2,2.5].map(v=>[v,v.toFixed(1)+"％"])],
 out:()=>["外食を減らす回数","家族みんなで・月に",[[0,"変えない"],[1,"1回"],[2,"2回"],[4,"4回"]]],
 dr:()=>["外で買う飲み物を、持参に替える","家族の合計・週に",[[0,"変えない"],[2,"2本"],[5,"5本"],[10,"10本"]]],
 pb:()=>["いつもの食品を、安い品に替える","家で食べる分の",[[0,"変えない"],[3,"3％"],[5,"5％"],[10,"10％"]]],
 ti:()=>["年収","寄付する人ひとりの額面",Object.keys(TAX).map(v=>[+v,(+v).toLocaleString()+"万円"])],
 tf:()=>["家族構成","中学生以下の子どもは数えません",TAXF.map((t,i)=>[i,t])],
 kd:()=>["買い替える家電","",K.map((k,i)=>[i,k.n])],
 ks:()=>["サイズ・種類","",K[st.kd].s.map((s,i)=>[i,s[0]])],
 kc:()=>["買い替え費用","仮の金額",K[st.kd].cs.map(c=>[c,c<1e4?c.toLocaleString()+"円":c/1e4+"万円"])]
};
function chips(only){all("[data-ch]").forEach((b,j)=>{const k=b.dataset.ch;if(only&&!only.includes(k))return;const q=Q[k]();
 b.innerHTML=`<fieldset><legend>${q[0]}${q[1]?`<small>${q[1]}</small>`:""}</legend><div class="ch">${q[2].map((o,i)=>`<label><input type="radio" id="c-${j}-${i}" name="c-${j}" data-k="${k}" value="${o[0]}">${o[1]}</label>`).join("")}</div></fieldset>`})}
function multi(){all("[data-mu]").forEach(b=>{const k=b.dataset.mu,m=MU[k];
 b.innerHTML=`<fieldset><legend>${m[0]}${m[1]?`<small>${m[1]}</small>`:""}</legend><ul class="mu">${m[2].map(x=>`<li><label><input type="checkbox" data-m="${k}" value="${x[0]}"><span>${x[1]}</span><b class="num" data-mv="${k}.${x[0]}"></b></label></li>`).join("")}</ul></fieldset>`})}
const sync=()=>{all("[data-m]").forEach(e=>e.checked=st[e.dataset.m].includes(e.value));all("[data-on]").forEach(e=>e.checked=!!st.on[e.dataset.on]);all("[data-n]").forEach(e=>{if(document.activeElement!==e)e.value=st[e.dataset.n]});all("[data-k]").forEach(e=>e.checked=e.value===String(st[e.dataset.k]));$("kon").checked=st.kon;if(document.activeElement!==$("kcIn"))$("kcIn").value=st.kc};

function phone(i){
 const x=st.fx[i],k=st[i?"p2":"p1"];
 if(x[0]!==""&&x[1]!=="")return Math.max(0,pos(x[0])-pos(x[1]))*12;
 return k==="none"?0:Math.max(0,PH[k][1]-PH[st.to][1])*12;
}
const ppl=()=>+st.pp+1,msum=k=>MU[k][2].filter(x=>st[k].includes(x[0])).reduce((t,x)=>t+x[2](ppl()),0);
const pmt=(p,r,n)=>{const m=r/1200;return m?p*m/(1-Math.pow(1+m,-n)):p/n};
/* 新しい事業部：v＝1年に浮く額、b＝棒グラフ、m＝ひとこと */
const DV={
 hoken(){const n=pos(st.hn)*12,a=pos(st.ha)*12,v=Math.max(0,n-a),d=n-353000;
  return {v,t:v?`月${yen(pos(st.hn))}から${yen(pos(st.ha))}に`:"",b:[{n:"今の保険料",v:n},{n:"見直し後",v:a},{n:"2人以上の世帯の平均",v:353000}],
   m:`<p>${Math.abs(d)<1e3?"今の保険料は、平均とほぼ同じです。":`今の保険料は平均より1年で <b class="num">${yen(Math.abs(d))}</b> ${d>0?"多い":"少ない"}です。`}${v?`見直すと、10年で <b class="num">${man(v*10)}</b> の差です。`:"今の金額のままです。"}</p><p>必要な保障まで減らさないよう、新しい保険が始まってから古い保険をやめてください。</p>`}},
 kuruma(){const e=msum("eco"),c=st.c2==="none"?0:CARS[st.c2][2],v=pos(st.ci)+c+e;
  return {v,t:[pos(st.ci)?"保険":"",c?"2台目":"",e?"燃料":""].filter(Boolean).join("、"),b:[{n:"自動車保険",v:pos(st.ci)},{n:"2台目の車",v:c},{n:"ガソリン代",v:e}],
   m:`<p>${CARS[st.ct][0]}で年${(+st.km).toLocaleString()}km走ると、ガソリン代は1年で約 <b class="num">${yen(fuel())}</b> です。</p><p>${c?"2台目を手放すと、バスやタクシー、カーシェアの費用が別にかかります。":"自動車保険は車や等級で大きく変わります。見積もりの額がわかったら、近いものを選び直してください。"}</p>`}},
 jutaku(){const P=pos(st.lb)*1e4,n=Math.max(1,pos(st.ly)*12),a=pmt(P,pos(st.lr),n),b=pmt(P,pos(st.ln),n),f=P*.03,g=(a-b)*n-f,v=Math.max(0,g/(n/12));
  return {v,big:g>0?null:"得になりません",t:v?"諸費用を引いた1年あたり":"",b:[{n:"今の返済（1年）",v:a*12},{n:"借り換えたあと（1年）",v:b*12}],
   m:`<p>毎月の返済は <b class="num">${yen(a)}</b> から <b class="num">${yen(b)}</b> になります。諸費用は約 <b class="num">${man(f)}</b> です。</p><p>${g>0?`完済までに、諸費用を引いて <b class="num">${man(g)}</b> 得します。諸費用は約${Math.ceil(f/(a-b)/12*10)/10}年で取り戻せます。`:a>b?`金利の差より諸費用のほうが大きく、<b class="num">${man(-g)}</b> の損です。今の銀行に金利の引き下げを相談するほうが向いています。`:"新しい金利が今より低くないので、借り換える意味はありません。"}</p>`}},
 gas(){const v=msum("gm");return {v,t:v?st.gm.length+"つの工夫":"",b:MU.gm[2].filter(x=>st.gm.includes(x[0])).map(x=>({n:x[1],v:x[2](ppl())})),
   m:`<p>${EL[st.pp][0]}世帯のガス代と水道代の平均は、1年で <b class="num">${yen(GW[st.pp]*12)}</b> です。</p><p>いくつも選ぶと効果が重なるので、実際は合計より少し小さくなります。プロパンガスの家は単価が高く、浮く額が大きくなりやすいです。</p>`}},
 shokuhi(){const o=st.out*12*ppl()*800,d=st.dr*52*120,F=FOOD[st.pp],p=(F[0]-F[1])*st.pb/100*12,v=o+d+p;
  return {v,t:[o?"外食":"",d?"飲み物":"",p?"いつもの品":""].filter(Boolean).join("、"),b:[{n:"外食",v:o},{n:"飲み物",v:d},{n:"いつもの品",v:p}],
   m:`<p>${EL[st.pp][0]}世帯の食費の平均は、月 <b class="num">${yen(F[0])}</b>（うち外食 <b class="num">${yen(F[1])}</b>）です。ひと月では <b class="num">${yen(v/12)}</b> の節約になります。</p><p>外食は1人1回800円、飲み物は1本120円の差で計算しています。</p>`}},
 subsc(){const L=MU.sl[2].filter(x=>st.sl.includes(x[0])),v=L.length?msum("sl"):st.sb*SUBS*12;
  return {v,t:L.length?L.length+"つをやめた場合":v?"使っていない"+st.sb+"つ（1つ月1,000円）":"",b:L.length?L.map(x=>({n:x[1],v:x[2]()})):[{n:"トップで選んだ"+st.sb+"つ",v}],
   m:`<p>${v?`10年払い続けると <b class="num">${man(v*10)}</b> です。`:"使っていないものがなければ、見直しはいりません。"}${L.length?"":"種類を選ぶと、その合計に切り替わります。"}</p><p>月額は仮の金額です。実際の額は、カードの明細で確かめてください。</p>`}},
 zei(){const l=TAX[st.ti][st.tf]*1000,g=l*.3,v=Math.max(0,g-2000);
  return {v,t:v?`上限 ${yen(l)} まで寄付`:"",b:[{n:"寄付の上限の目安",v:l},{n:"返礼品（最大3割）",v:g},{n:"自己負担",v:2000}],
   m:`<p>上限の目安は <b class="num">${yen(l)}</b> です。迷ったら8割の <b class="num">${yen(Math.floor(l*.8/1000)*1000)}</b> くらいに抑えると安全です。</p><p>浮く額は現金ではなく品物です。日用品やお米など、どのみち買うものを選ぶと家計が楽になります。今年の分は12月31日の支払いまでです。</p>`}}
};
const GW=[5135, 8884, 10391, 11210, 11603, 14299];
function saves(){
 const a=phone(0),b=phone(1),x2=st.fx[2],net=x2[0]!==""&&x2[1]!==""?Math.max(0,pos(x2[0])-pos(x2[1]))*12:st.net*12;
 const x=K[st.kd].s[st.ks],kd=Math.max(0,x[1]-x[2])*RATE,led=st.bulb*BULB;
 const e=st.sim?Math.max(0,el.diff):EL[st.pp][1]*12/RATE*st.cut;
 return {a,b,net,kotei:a+b+net,denki:e,kd,led,kaden:led+(st.kon&&K[st.kd].id!=="led"?kd:0)};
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


const to=id=>ROOT+id+"/";
function draw(){
 const s=saves(),N={},c=K[st.kd],x=c.s[st.ks],cost=pos(st.kc);
 for(const k in DV)N[k]=DV[k]();
 const used=k=>k==="subsc"||!!st.on[k];
 const S=s.kotei+s.denki+s.kaden+Object.keys(N).reduce((t,k)=>t+(used(k)?N[k].v:0),0);
 all('[data-o="sum"]').forEach(e=>e.textContent=yen(S));
 $("ten").innerHTML=S?`そのまま10年貯めると <b class="num">${man(S*10)}</b> になります。`:"今の契約がもう安いか、見直す項目が選ばれていません。";
 const kt=[s.a+s.b?"スマホ "+yen(s.a+s.b):"",s.net?"ネット回線 "+yen(s.net):""].filter(Boolean).join("、");
 const et=st.sim?`電力事業部の計算（単価${el.price}円から${el.alt}円）`:st.cut?`${EL[st.pp][0]}世帯の平均で、単価を${st.cut}円下げた場合`:"単価は変えない設定です";
 const dt=[st.bulb?`電球${st.bulb}個をLEDに`:"",st.kon&&c.id!=="led"?c.n+"の買い替え":""].filter(Boolean).join("、")||"見直す家電が選ばれていません";
 const V1={kotei:[s.kotei,kt],denki:[s.denki,et],kaden:[s.kaden,dt]},NM={"kotei": "通信事業部", "hoken": "保険事業部", "kuruma": "自動車事業部", "jutaku": "住宅事業部", "denki": "電力事業部", "gas": "ガス・水道事業部", "shokuhi": "食料事業部", "subsc": "サブスク事業部", "kaden": "家電事業部", "zei": "税務部"};
 const T=Object.keys(NM).map(k=>({k,n:NM[k],v:V1[k]?V1[k][0]:used(k)?N[k].v:0,t:V1[k]?V1[k][1]:N[k].t,h:to(k)}));
 const U=T.filter(t=>t.v>0).sort((a,b)=>b.v-a.v);
 $("bars").innerHTML=bars(U,U.length?U[0].v:0);
 $("cnt").textContent=`10事業部のうち${U.length}つを計上しています。`+(U.length<10?"下の事業部で計算すると、ここに足されます。":"");
 T.forEach(t=>all(`[data-st="${t.k}"]`).forEach(e=>e.innerHTML=t.v>0?`1年で <b class="num">${yen(t.v)}</b>`:"計算する"));
 for(const k in N){const r=N[k];
  all(`[data-big="${k}"]`).forEach(e=>{e.textContent=r.big||yen(r.v);e.classList.toggle("txt",!!r.big)});
  all(`[data-bars="${k}"]`).forEach(e=>e.innerHTML=bars(r.b,Math.max(0,...r.b.map(b=>b.v))));
  all(`[data-msg="${k}"]`).forEach(e=>e.innerHTML=r.m)}
 all("[data-mv]").forEach(e=>{const [k,i]=e.dataset.mv.split(".");e.textContent=yen(MU[k][2].find(x=>x[0]===i)[2](ppl()))});
 /* fixed costs */
 $("fBig").textContent=yen(s.kotei);
 const F=[{n:"スマホ（ひとり目）",v:s.a},{n:"スマホ（ふたり目）",v:s.b},{n:"自宅のネット回線",v:s.net}].filter((f,i)=>i<1||f.v||(i===1&&st.p2!=="none"));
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
 const own=()=>{const p=t.closest("section[id]");const i=p&&p.id.slice(2);if(i&&DV[i]&&st.on[i]===undefined)st.on[i]=true};
 if(t.dataset.on){st.on[t.dataset.on]=t.checked;return draw()}
 if(t.dataset.m){const g=t.dataset.m;st[g]=st[g].filter(v=>v!==t.value);if(t.checked)st[g].push(t.value);own();sync();return draw()}
 if(t.dataset.n){st[t.dataset.n]=t.value;own();sync();return draw()}
 const k=t.dataset.k;if(!k)return;
 own();
 st[k]=["p1","p2","to","ct","c2"].includes(k)?t.value:+t.value;
 if(k==="cut"||(k==="pp"&&t.closest("#v-top")))st.sim=false;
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
all("[data-pt]").forEach(b=>{const L=PARTNERS[b.dataset.pt].filter(x=>x.url);b.hidden=!L.length;ads=ads||L.some(x=>x.pr);b.innerHTML="<h3>次にできること</h3>"+L.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener${x.pr?" sponsored":""}"><b>${esc(x.title)}</b>${x.pr?"<em>PR</em>":""}<br>${esc(x.text||"")}</a>`).join("")});
$("ad").hidden=!ads;
$("tP").innerHTML=Object.values(PH).map(p=>`<tr><td>${p[0]}</td><td class="num">${yen(p[1])}</td></tr>`).join("");
$("tE").innerHTML=EL.map(p=>`<tr><td>${p[0]}</td><td class="num">${yen(p[1])}</td></tr>`).join("");
$("bOne").textContent=yen(BULB);
$("tK").innerHTML=K.filter(k=>k.id!=="led").map(k=>k.s.map(x=>{const d=(x[1]-x[2])*RATE;return `<tr><td>${k.n} ${x[0]}<br><small>以前は${k.y}掲載</small></td><td class="num">${x[1]}kWh</td><td class="num">${x[2]}kWh</td><td class="num">${Math.round(d)===0?"同じ":d>0?yen(d)+"安い":yen(-d)+"高い"}</td></tr>`}).join("")).join("");

let lastW=0;
const wo=new ResizeObserver(es=>{const w=es[0].contentRect.width;if(w!==lastW){lastW=w;draw()}});wo.observe(document.body);
chips();multi();fxRows();sync();draw();
const cur=document.querySelector("nav a[aria-current]");if(cur)cur.parentNode.scrollLeft=cur.offsetLeft-cur.parentNode.offsetLeft-60;
}
