{
const ROOT=document.documentElement.dataset.root;
/* ▼ 設定：ここだけ書き換えれば使えます。
   BLOG は投資ブログへの案内です。url がブログ、post が「浮いたお金」の下に出す記事です。
   PARTNERS に書いたものだけが、各事業部の計算結果の下と、診断でその見直しが上位3つに出た人に表示されます。
   ホームルーター（置くだけWi-Fi）の広告は入れない方針です。
   for:"carins" のように書くと、その見直しのときだけ出ます（phone net hoken carins car2 loan elec propane subs furu）。書き方の例：
   kotei:[{url:"https://広告のリンク/",title:"サービス名",text:"ひとこと説明",pr:true}]
   アフィリエイトリンクを含むものは pr:true にすると「PR」と表示されます。
   バナー（300×250など）は、ASPのコードをそのまま banner に貼ります（1ピクセルの計測画像も消さない）：
   kotei:[{banner:`<a href="..."><img src="..." width="300" height="250"></a><img src="..." width="1" height="1">`,pr:true}] */
const BLOG={name:"投資夫婦の資産形成術",url:"https://mimikaki.org/",
 post:{url:"https://mimikaki.org/tsumitate-investment-contribution-power/",title:"積立投資は入金力で差がつく"}};
const PARTNERS={denki:[],kaden:[],hoken:[],kuruma:[],jutaku:[],gas:[],shokuhi:[],subsc:[],zei:[],kotei:[]};
/* ▲ 設定ここまで */

const KEY="meoto-group-v4",RATE=31,SUBS=1000,BULB=(54-7.5)*5*365/1000*RATE;
const UNL=3278,FIB={m:4132,h:5367};
const PH={big:["大手",4427],online:["オンライン専用プラン",3141],sub:["サブブランド",2718],mvno:["格安SIM（MVNO）",1681]};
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
const FOOD=[[44659, 9761], [79340, 10805], [92240, 14899], [103384, 20472], [112019, 21459], [123241, 20382]],TAX={"300": [28, 19, 19, 15, 11, 7], "400": [42, 33, 33, 29, 25, 21], "500": [61, 49, 49, 44, 40, 36], "600": [77, 69, 69, 66, 60, 57], "700": [108, 86, 86, 83, 78, 75], "800": [129, 120, 120, 116, 110, 107], "1000": [180, 171, 166, 163, 157, 153]},TAXF=["独身・共働き", "夫婦（配偶者控除あり）", "共働き＋高校生1人", "共働き＋大学生1人", "夫婦＋高校生1人", "共働き＋大学生・高校生"],CARS={kei:["軽自動車",18,11400*12+10800],std:["普通車",13,14100*12+30500],big:["ミニバン・SUV",11]},FUEL=175.0;
const MU={
 gm:["やってみること","",[["sh","シャワーを1人1日1分短くする",n=>2507.5*n],["lv","お湯をためる量を2〜3cm減らす",()=>4580],["iv","家族が間をあけずに入る",n=>n>1?2940:0],["bt","お風呂の温度を42℃から40℃にする",()=>2070],["st","シャワーの温度を42℃から40℃にする",()=>2000],["fu","お風呂にふたをする",()=>1470],["di","食器を洗うお湯を40℃から38℃にする",()=>1300]]],
 eco:["運転でできること","",[["e1","ふんわり発進する",.0969],["e2","加速と減速を少なくする",.034],["e3","早めにアクセルを離す",.021],["e4","5秒以上の停車でエンジンを止める",.0201]].map(x=>[x[0],x[1],()=>fuel()*x[2]])],
 sl:["この1か月、使っていないもの","1か月と1年の額（目安）",[["v1","動画配信",1500],["v2","動画配信（2つ目）",1000],["mu","音楽",1100],["bk","電子書籍・雑誌",980],["nw","新聞・ニュース",2000],["op","スマホの有料オプション",500],["cl","写真や書類の保存",400],["ap","アプリ・ゲーム",500],["gy","ジム",7000],["wt","ウォーターサーバー",4000],["bx","食品や日用品の定期便",2000]].map(x=>[x[0],x[1],()=>x[2]*12,x[2]])],
 tc:["当てはまるもの","右は、1年に戻る・減る額の目安",[
  ["md","家族の医療費が、1年で10万円を超えた",()=>tsave(1e5,1e5)],
  ["sm","市販の薬を、1年で1万2千円より多く買った",()=>st.tc.includes("md")?0:tsave(18000,18000)],
  ["lf","生命保険・医療保険の控除証明書を、会社に出していない",()=>tsave(st.tf>1?6e4:4e4,28000)],
  ["eq","地震保険の控除証明書を、会社に出していない",()=>tsave(2e4,1e4)],
  ["fy","仕送りしている親や、16歳以上の子どもを、扶養に書いていない",()=>tsave(38e4,33e4)],
  ["ic","iDeCoを、まだしていない",()=>st.wk==="hw"?0:Math.max(0,tsave(ideco()*12,ideco()*12)-2232)],
  ["hl","住宅ローンを組んだ1年目なのに、確定申告をしていない",()=>{const x=tx();return Math.round(Math.min(175000,x.it+Math.min(x.rt,97500)))}]]]
};
const init=()=>({p1:"big",p2:"big",to:"sub",pp:1,cut:1,bulb:0,d:{},q:0,fin:false,net:0,hn:29417,ha:10000,ct:"std",km:7000,ci:22000,c2:"none",eco:["e1"],lb:2500,ly:20,lr:2.5,ln:1.5,gm:["sh","fu"],out:2,dr:2,pb:5,sl:["v2","bk"],hs:"m",fl:0,cn:1,pg:1,cr:"d",cmn:4,nu:[],wk:"co",im:10000,tc:["ic"],ti:500,tf:0,on:{},sim:false,kd:0,ks:0,kc:K[0].c,fx:FX.map(()=>["",""])});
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
const phones=[["big","大手（ドコモ・au・ソフトバンク）"],["online","オンライン専用・楽天"],["sub","サブブランド"],["mvno","格安SIM"]];
/* 診断で答えた額が選択肢にないときは、足して選べるようにする */
const mine=(k,L,f)=>{const v=st[k],d=st.d;return (k==="hn"||k==="ha"?d.ins>0:d.lb)&&!L.some(o=>o[0]===v)?[...L,[v,f(v)]].sort((a,b)=>a[0]-b[0]):L};
const Q={
 p1:()=>["スマホ（ひとり目）","今の契約",phones],
 p2:()=>["スマホ（ふたり目）","今の契約",[...phones,["none","いない"]]],
 to:()=>["乗り換えるなら","",[["online","オンライン専用"],["sub","サブブランド"],["mvno","格安SIM"]]],
 pp:()=>["世帯の人数","平均と、浮く額の計算に使います",EL.map((e,i)=>[i,e[0]])],
 cut:()=>["電気の単価をいくら下げられそう？","1kWhあたり",[[0,"変えない"],[1,"1円"],[2,"2円"],[3,"3円"]]],
 pg:()=>["1か月に使うデータ","直近3か月で、いちばん多い月",[[0,"3GBまで"],[1,"10GBくらい"],[2,"30GBくらい"],[3,"もっとたくさん"]]],
 cn:()=>["スマホを使う人数","家族で",[[1,"1人"],[2,"2人"],[3,"3人"],[4,"4人"],[5,"5人"]]],
 cmn:()=>["自動車保険の満期","保険証券に書いてあります",MON],
 cr:()=>["今のスマホの会社","",[["d","ドコモ"],["a","au・UQモバイル"],["s","ソフトバンク"],["y","ワイモバイル"],["o","そのほか（格安SIMなど）"]]],
 hs:()=>["住まい","光回線の料金が変わります",[["m","マンション・アパート"],["h","戸建て"]]],
 fl:()=>["今の光回線","月額",[[0,"わからない（平均）"],[3000,"3,000円"],[4000,"4,000円"],[5000,"5,000円"],[6000,"6,000円"]]],
 net:()=>["自宅のネット回線","月にいくら下げられそう？",[[0,"変えない"],[500,"500円"],[1000,"1,000円"],[2000,"2,000円"]]],
 hn:()=>["今の保険料","家族の合計（月額）",mine("hn",[[5000,"5,000円"],[10000,"1万円"],[20000,"2万円"],[29417,"約3万円（平均）"],[50000,"5万円"]],v=>v.toLocaleString()+"円")],
 ha:()=>["見直したあとの保険料","月額",mine("ha",[[0,"0円"],[3000,"3,000円"],[5000,"5,000円"],[10000,"1万円"],[20000,"2万円"]],v=>v.toLocaleString()+"円（3割減）")],
 ct:()=>["おもに乗る車","",Object.entries(CARS).map(([k,c])=>[k,c[0]])],
 km:()=>["1年に走る距離","平均は約6,700km",[[3000,"3,000km"],[5000,"5,000km"],[7000,"7,000km"],[10000,"1万km"],[15000,"1.5万km"]]],
 ci:()=>["自動車保険","見積もりで下がりそうな額（年）",[[0,"変えない"],[10000,"1万円"],[22000,"約2万円（平均）"],[30000,"3万円"]]],
 c2:()=>["2台目の車","",[["none","ない・手放さない"],["kei","軽を手放す"],["std","普通車を手放す"]]],
 lb:()=>["ローンの残高","",mine("lb",[1000,1500,2000,2500,3000,4000].map(v=>[v,v.toLocaleString()+"万円"]),v=>v.toLocaleString()+"万円")],
 ly:()=>["残りの年数","",[10,15,20,25,30,35].map(v=>[v,v+"年"])],
 lr:()=>["今の金利","年",mine("lr",[1,1.5,2,2.5,3,3.5].map(v=>[v,v.toFixed(1)+"％"]),v=>v.toFixed(1)+"％")],
 ln:()=>["新しい金利","年",[1,1.3,1.5,2,2.5].map(v=>[v,v.toFixed(1)+"％"])],
 out:()=>["外食を減らす回数","家族みんなで・月に",[[0,"変えない"],[1,"1回"],[2,"2回"],[4,"4回"]]],
 dr:()=>["外で買う飲み物を、持参に替える","家族の合計・週に",[[0,"変えない"],[2,"2本"],[5,"5本"],[10,"10本"]]],
 pb:()=>["いつもの食品を、安い品に替える","家で食べる分の",[[0,"変えない"],[3,"3％"],[5,"5％"],[10,"10％"]]],
 ti:()=>["年収","税金を払う人ひとりの額面",Object.keys(TAX).map(v=>[+v,(+v).toLocaleString()+"万円"])],
 tf:()=>["家族構成","中学生以下の子どもは数えません",TAXF.map((t,i)=>[i,t])],
 wk:()=>["働き方","",[["co","会社員（会社の年金なし）"],["cp","会社員（企業年金あり）・公務員"],["se","自営業・フリーランス"],["hw","専業主婦・主夫"]]],
 im:()=>["iDeCoの掛け金","始めるなら、月に",[[5000,"5,000円"],[10000,"1万円"],[20000,"2万円"],[30000,"3万円"]]],
 kd:()=>["買い替える家電","",K.map((k,i)=>[i,k.n])],
 ks:()=>["サイズ・種類","",K[st.kd].s.map((s,i)=>[i,s[0]])],
 kc:()=>["新しい家電の値段","本体＋取り付け",K[st.kd].cs.map(c=>[c,c<1e4?c.toLocaleString()+"円":c/1e4+"万円"])]
};
function chips(only){all("[data-ch]").forEach((b,j)=>{const k=b.dataset.ch;if(only&&!only.includes(k))return;const q=Q[k]();
 b.innerHTML=`<fieldset><legend>${q[0]}${q[1]?`<small>${q[1]}</small>`:""}</legend><div class="ch">${q[2].map((o,i)=>`<label><input type="radio" id="c-${j}-${i}" name="c-${j}" data-k="${k}" value="${o[0]}">${o[1]}</label>`).join("")}</div></fieldset>`})}
function multi(){all("[data-mu]").forEach(b=>{const k=b.dataset.mu,m=MU[k];
 b.innerHTML=`<fieldset><legend>${m[0]}${m[1]?`<small>${m[1]}</small>`:""}</legend><ul class="mu">${m[2].map(x=>`<li><label><input type="checkbox" data-m="${k}" value="${x[0]}"><span>${x[1]}</span><b class="num" data-mv="${k}.${x[0]}"></b></label></li>`).join("")}</ul></fieldset>`})}
const sync=()=>{all("[data-m]").forEach(e=>e.checked=st[e.dataset.m].includes(e.value));all("[data-on]").forEach(e=>e.checked=!!st.on[e.dataset.on]);all("[data-nu]").forEach(e=>e.checked=(st.nu||[]).includes(e.dataset.nu));all("[data-n]").forEach(e=>{if(document.activeElement!==e)e.value=st[e.dataset.n]});all("[data-k]").forEach(e=>e.checked=e.value===String(st[e.dataset.k]));if(document.activeElement!==$("kcIn"))$("kcIn").value=st.kc};

function phone(i){
 const x=st.fx[i],k=st[i?"p2":"p1"];
 if(x[0]!==""&&x[1]!=="")return Math.max(0,pos(x[0])-pos(x[1]))*12;
 return k==="none"?0:Math.max(0,PH[k][1]-PH[st.to][1])*12;
}
const ppl=()=>+st.pp+1,msum=k=>MU[k][2].filter(x=>st[k].includes(x[0])).reduce((t,x)=>t+x[2](ppl()),0);
const pmt=(p,r,n)=>{const m=r/1200;return m?p*m/(1-Math.pow(1+m,-n)):p/n};
/* 新しい事業部：v＝1年に浮く額、b＝棒グラフ、m＝ひとこと */
/* 税金：年収と家族構成から、所得税の税率と額、住民税の額を出す（2026年分の目安） */
const TXD=[[0,0],[38,33],[38,33],[63,45],[76,66],[101,78]],IDL={co:62000,cp:54000,se:75000,hw:23000};
function tx(){const y=st.ti*1e4,se=st.wk==="se",kd=se?0:y<=22e5?74e4:y<=36e5?y*.3+8e4:y<=66e5?y*.2+44e4:y<=85e5?y*.1+110e4:195e4,s=y-kd,sh=y*.15,kb=s<=489e4?104e4:s<=655e4?67e4:62e4,[a,b]=TXD[st.tf]||[0,0];
 const t=Math.max(0,s-sh-kb-a*1e4),B=[[195e4,.05,0],[330e4,.1,97500],[695e4,.2,427500],[900e4,.23,636000],[18e6,.33,1536000],[4e7,.4,2796000],[1/0,.45,4796000]].find(x=>t<=x[0]);
 return {r:B[1],it:Math.max(0,(t*B[1]-B[2])*1.021),rt:Math.max(0,s-sh-43e4-b*1e4)*.1}}
const tsave=(D,Dr)=>{const x=tx();return Math.round(Math.min(x.it,D*x.r*1.021)+Math.min(x.rt,Dr*.1))},ideco=()=>Math.min(st.im,IDL[st.wk]||62000);
const TN={md:"医療費控除",sm:"セルフメディケーション税制",lf:"生命保険料控除",eq:"地震保険料控除",fy:"扶養控除",ic:"iDeCo",hl:"住宅ローン控除"};
const TP={md:[2,"確定申告"],sm:[2,"確定申告"],lf:[.25,"年末調整で証明書を出す"],eq:[.25,"年末調整で証明書を出す"],fy:[.5,"年末調整の扶養の書類に書く"],ic:[2,"金融機関で口座を申し込む"],hl:[3,"確定申告（2年目からは年末調整）"]};
const DV={
 hoken(){const n=pos(st.hn)*12,a=pos(st.ha)*12,v=Math.max(0,n-a),d=n-353000;
  return {v,t:v?`月${yen(pos(st.hn))}から${yen(pos(st.ha))}に`:"",b:[{n:"今の保険料",v:n},{n:"見直し後",v:a},{n:"2人以上の世帯の平均",v:353000},{n:"運営者の家（掛け捨てだけ）",v:36000}],
   m:`<p>${Math.abs(d)<1e3?"今の保険料は、平均とほぼ同じです。":`今の保険料は平均より1年で <b class="num">${yen(Math.abs(d))}</b> ${d>0?"多い":"少ない"}です。`}${v?`見直すと、10年で <b class="num">${man(v*10)}</b> の差です。`:"今の金額のままです。"}</p><p>必要な保障まで減らさないよう、新しい保険が始まってから古い保険をやめてください。</p>`}},
 kuruma(){const e=msum("eco"),c=st.c2==="none"?0:CARS[st.c2][2],v=pos(st.ci)+c+e;
  return {v,t:[pos(st.ci)?"保険":"",c?"2台目":"",e?"燃料":""].filter(Boolean).join("、"),b:[{n:"自動車保険",v:pos(st.ci)},{n:"2台目の車",v:c},{n:"ガソリン代",v:e}],
   m:`<p>${CARS[st.ct][0]}で年${(+st.km).toLocaleString()}km走ると、ガソリン代は1年で約 <b class="num">${yen(fuel())}</b> です。</p><p>${c?"2台目を手放すと、バスやタクシー、カーシェアの費用が別にかかります。":"自動車保険は車や等級で大きく変わります。見積もりの額がわかったら、近いものを選び直してください。"}</p>${pos(st.ci)?`<p class="cmp"><a href="#rk-carins">自動車保険の一括見積もりをくらべる（インズウェブほか）→</a></p>`:""}`}},
 jutaku(){const P=pos(st.lb)*1e4,n=Math.max(1,pos(st.ly)*12),a=pmt(P,pos(st.lr),n),b=pmt(P,pos(st.ln),n),f=P*.03,g=(a-b)*n-f,v=Math.max(0,g/(n/12));
  return {v,big:g>0?null:"得になりません",t:v?"諸費用を引いた1年あたり":"",b:[{n:"今の返済（1年）",v:a*12},{n:"借り換えたあと（1年）",v:b*12}],
   m:`<p>毎月の返済は <b class="num">${yen(a)}</b> から <b class="num">${yen(b)}</b> になります。諸費用は約 <b class="num">${man(f)}</b> です。</p><p>${g>0?`完済までに、諸費用を引いて <b class="num">${man(g)}</b> 得します。諸費用は約${Math.ceil(f/(a-b)/12*10)/10}年で取り戻せます。</p><p class="cmp"><a href="#rk-loan">借り換えの相談先をくらべる（モゲチェックほか）→</a>`:a>b?`金利の差より諸費用のほうが大きく、<b class="num">${man(-g)}</b> の損です。今の銀行に金利の引き下げを相談するほうが向いています。`:"新しい金利が今より低くないので、今のままで大丈夫です。"}</p>`}},
 gas(){const v=msum("gm");return {v,t:v?st.gm.length+"つの工夫":"",b:MU.gm[2].filter(x=>st.gm.includes(x[0])).map(x=>({n:x[1],v:x[2](ppl())})),
   m:`<p>${EL[st.pp][0]}世帯のガス代と水道代の平均は、1年で <b class="num">${yen(GW[st.pp]*12)}</b> です。</p><p>いくつも選ぶと効果が重なるので、実際は合計より少し小さくなります。プロパンガスの家は単価が高く、浮く額が大きくなりやすいです。</p>`}},
 shokuhi(){const o=st.out*12*ppl()*800,d=st.dr*52*120,F=FOOD[st.pp],p=(F[0]-F[1])*st.pb/100*12,v=o+d+p;
  return {v,t:[o?"外食":"",d?"飲み物":"",p?"いつもの品":""].filter(Boolean).join("、"),b:[{n:"外食",v:o},{n:"飲み物",v:d},{n:"いつもの品",v:p}],
   m:`<p>${EL[st.pp][0]}世帯の食費の平均は、月 <b class="num">${yen(F[0])}</b>（うち外食 <b class="num">${yen(F[1])}</b>）です。ひと月では <b class="num">${yen(v/12)}</b> の節約になります。</p><p>外食は1人1回800円、飲み物は1本120円の差で計算しています。</p>`}},
 subsc(){const L=MU.sl[2].filter(x=>st.sl.includes(x[0])),v=msum("sl");
  return {v,b:L.map(x=>({n:x[1],v:x[2]()})),
   m:`<p>${v?`10年払い続けると <b class="num">${man(v*10)}</b> です。`:"使っていないものがなければ、見直しはいりません。"}</p><p>金額は、よくある料金から決めた目安です。実際の額は、カードの明細で確かめてください。</p>`}},
 zei(){const l=TAX[st.ti][st.tf]*1000,g=l*.3,v=Math.max(0,g-2000);
  return {v,t:v?`上限 ${yen(l)} まで寄付`:"",b:[{n:"寄付の上限の目安",v:l},{n:"返礼品（最大3割）",v:g},{n:"自己負担",v:2000}],
   m:`<p>上限の目安は <b class="num">${yen(l)}</b> です。迷ったら8割の <b class="num">${yen(Math.floor(l*.8/1000)*1000)}</b> くらいに抑えると安全です。</p><p>浮く額は現金ではなく品物です。日用品やお米など、どのみち買うものを選ぶと家計がラクになります。今年の分は12月31日の支払いまでです。</p>`}}
};
const GW=[5135, 8884, 10391, 11210, 11603, 14299];
function saves(){
 const a=phone(0),b=phone(1),x2=st.fx[2],net=x2[0]!==""&&x2[1]!==""?Math.max(0,pos(x2[0])-pos(x2[1]))*12:st.net*12;
 const x=K[st.kd].s[st.ks];
 return {a,b,net,kotei:a+b+net,kd:Math.max(0,x[1]-x[2])*RATE};
}

/* ---- 診断：質問、答えから見直しを選ぶ、日付を決める ---- */
const MON=[...Array(12)].map((_,i)=>[i+1,i+1+"月"]),UNK=["unk","わからない"];
const KP=[[/自動車|車/,"kuruma"],[/スマホ|ネット回線/,"kotei"],[/生命保険|医療保険/,"hoken"],[/住宅ローン/,"jutaku"],[/家電/,"kaden"],[/電力|電気代/,"denki"],[/ガス/,"gas"],[/サブスク/,"subsc"],[/ふるさと納税|税/,"zei"],[/食費/,"shokuhi"]];
const HOW={ph:"毎月の請求メールか、カードの明細に会社名が出ています。",net:"契約日と月額は、回線の会社の会員ページで見られます。",ins:"保険証券か、カード・口座の明細で月の額を見ます。",ci:"保険証券に代理店の名前があれば、代理店型です。",cm:"保険証券の「保険期間」の終わりの日が満期です。",lr:"返済予定表か、銀行のアプリに書いてあります。",elec:"検針票か、電気代を払っている明細に会社名が出ています。",gas:"家の外にボンベがあれば、プロパンガスです。",inc:"源泉徴収票の「支払金額」が、額面の年収です。"};
const QS=[
 ["pp","何人で暮らしていますか？","",EL.map((e,i)=>[i,e[0]])],
 ["ph","スマホは、おもにどの契約ですか？","",[["big","大手（ドコモ・au・ソフトバンク）"],["sub","サブブランド（ワイモバイル・UQモバイルなど）"],["online","オンライン専用・楽天モバイル（ahamo・povo・LINEMOなど）"],["mvno","格安SIM"],UNK]],
 ["phn","家計で払っているスマホは何台？","",[[1,"1台"],[2,"2台"],[3,"3台"],[4,"4台以上"]],d=>d.ph==="big"||d.ph==="unk"],
 ["net","自宅のネット回線は？","",[["old","3年以上、同じ契約のまま"],["new","3年以内に見直した"],["unk","いつ契約したか覚えていない"],["none","契約していない"]]],
 ["use","家のネットは、おもに何に使っていますか？","家族がいるなら、いちばんたくさん使う人に合わせて",[["light","スマホやパソコンで、動画・SNS・調べものくらい"],["tv","テレビの大きな画面でも動画配信を見る"],["heavy","オンラインゲーム・在宅勤務・家族で同時にたくさん使う"]],d=>d.net==="old"||d.net==="new"||d.net==="unk"],
 ["ins","生命保険・医療保険は、家族の合計で月いくら？","自動車保険と火災保険は入れません",[[0,"入っていない"],[5e3,"1万円より少ない"],[15e3,"1万〜2万円"],[25e3,"2万〜3万円"],[4e4,"3万円より多い"],UNK]],
 ["subs","使っていないのに、払い続けているものは？","契約したことを忘れているものが多いです。思い当たるものを全部選んでください。",[
  ["v1","無料体験から始めた動画（Netflix・U-NEXT・Disney+ など）"],["v2","入ったままの2つ目の動画サービス"],["mu","音楽（Spotify・Apple Music など）"],
  ["op","スマホを買ったときに付けたオプション（留守電・補償・セキュリティ）"],["cl","写真の保存容量（iCloud・Google One）"],["ap","アプリやゲームの月額課金"],
  ["bk","電子書籍・雑誌の読み放題"],["nw","新聞やニュースの電子版"],["gy","ジムや習い事（月に数回も行っていない）"],["wt","ウォーターサーバー"],["bx","食品や日用品の定期便"]],0,"multi"],
 ["car","車は何台ありますか？","",[[0,"ない"],[1,"1台"],["day","2台以上（どれもよく使う）"],["week","2台以上（2台目は週に1〜2回）"],["rare","2台以上（2台目はほとんど使わない）"]]],
 ["ci","自動車保険は、どこで入りましたか？","",[["agt","代理店・ディーラー"],["web","ネットで自分で（ネット型）"],UNK],d=>!!d.car],
 ["cm","自動車保険の満期は何月？","保険証券に書いてあります",[...MON,UNK],d=>!!d.car&&d.ci!==undefined&&d.ci!=="web"],
 ["home","お住まいは？","",[["rent","賃貸"],["loan","持ち家（ローンあり）"],["own","持ち家（ローンなし）"]]],
 ["lr","住宅ローンの金利は？","",[[.8,"1％より低い"],[1.3,"1〜1.5％"],[1.8,"1.5〜2％"],[2.5,"2％より高い"],UNK],d=>d.home==="loan"],
 ["lb","ローンの残りは、いくらくらい？","",[[700,"1,000万円より少ない"],[1500,"1,000万〜2,000万円"],[2500,"2,000万〜3,000万円"],[3500,"3,000万円より多い"],UNK],d=>d.home==="loan"&&d.lr>1.5],
 ["elec","電力会社を変えたことはありますか？","",[["no","ない（地域の大手のまま）"],["yes","変えたことがある"],UNK]],
 ["gas","ガスの種類は？","",[["city","都市ガス"],["lp","プロパンガス"],["none","オール電化"],UNK],d=>d.home&&d.home!=="rent"],
 ["furu","今年、ふるさと納税をしましたか？","",[["yes","上限近くまでした"],["no","していない・少しだけ"]]],
 ["inc","寄付する人の年収は？","額面で、いちばん近いもの",[[0,"300万円より少ない"],[300,"300万円"],[400,"400万円"],[500,"500万円"],[600,"600万円"],[700,"700万円"],[800,"800万円以上"],UNK],d=>d.furu==="no"],
 ["tax","税金で、当てはまるものは？","年末調整や確定申告で、出し忘れやすいものです。当てはまるものを全部選んでください。",[["md","家族の医療費が、1年で10万円を超えた"],["lf","生命保険・医療保険の控除証明書を、会社に出していない"],["eq","地震保険の控除証明書を、会社に出していない"],["fy","仕送りしている親や、16歳以上の子どもを、扶養に書いていない"],["ic","iDeCoを、まだしていない"],["hl","住宅ローンを組んだ1年目なのに、確定申告をしていない"]],null,"multi"]
];
const qs=()=>QS.filter(q=>!q[4]||q[4](st.d));
/* いちばんラクなやり方：[あなたがやる時間, やり方]。順番もこの時間で決める（広告の有無とは関係なし） */
const LZ={
 phone:[x=>1+.25*(x.c||2),"乗り換え先の公式サイトで今の電話番号のまま申し込み、届いたSIMを差すだけです。大手からワイモバイル・UQモバイルへなら、今の会社での手続きもいりません（MNPワンストップ）。"],
 simonly:[()=>1.5,"無制限プランに、今の電話番号のまま申し込みます。届いたら数日、家のWi-Fiの代わりにスマホのテザリングで過ごしてみて、困らなければ光回線の解約を申し込みます。"],
 net:[()=>1,"乗り換える前に、今の会社に「解約を考えている」と電話して、安いプランや割引がないか聞きます。下がるかは会社しだいです。"],
 hoken:[()=>1.5,"無料の保険相談で保険証券を見せて、「減らせるところ」を聞きます。オンラインでもできます。相談先は保険を売る会社なので、新しい保険をすすめられても、入らなくて大丈夫です。"],
 subs:[x=>x.h,"スマホの「サブスクリプション」の画面を開いて、選んだものを解約します。カードの明細で、ほかにないかも見ます。"],
 carins:[x=>.25+.25*(x.c||1),"保険証券を見ながら、自動車保険の一括見積もりに1回だけ入力します。安いところがあれば満期日から新しい保険を始めるだけで、等級も引き継げます。今の保険が自動更新なら、今の会社に「更新しない」と伝えます。"],
 car2:[()=>3,"車の買取の一括査定に申し込んで、いちばん高いところに売ります。自分で店を回る必要はありません。"],
 loan:[()=>5,"借り換えの比較サービスに返済予定表の数字を入れて、銀行選びと手続きを手伝ってもらいます。審査と契約があるので、半日はみておきます。"],
 elec:[()=>.5,"比較サイトに郵便番号と使用量を入れて、安い会社に申し込みます。今の電力会社に解約の連絡をする必要はありません。"],
 propane:[()=>.5,"プロパンガスの見積もりサービスに申し込んで、安い会社を紹介してもらいます。今の会社への解約の連絡を誰がするかは、新しい会社に確かめます。"],
 tax:[x=>x.h,"年末調整に間に合えば、会社に控除証明書や扶養の書類を出すだけです。間に合わなければ、スマホで確定申告（e-Tax）をします。出し忘れた控除は、5年前の分まで取り戻せます。"],
 ideco:[()=>2,"ネット証券で、iDeCoの口座を申し込みます。掛け金は月5,000円から選べて、全額が控除になります。60歳まで引き出せないので、生活費に困らない額にします。"],
 furu:[()=>1,"ふるさと納税のサイトで、お米か日用品を上限まで選びます。会社員で寄付先が5つまでなら、寄付の翌年1月10日までに届くようワンストップ特例を申請すれば確定申告はいりません（アプリで申請できる自治体もあります）。どのサイトで寄付するかは、<a href=\"zei/#furu-rank\">ふるさと納税サイトのランキング</a>で比べています。"]};
function diag(){
 const d=st.d,A=[],N=[],O=st.on,n=d.pp===undefined?2:d.pp+1;
 const add=(id,k,t,v,sh,f,x)=>{const h=LZ[id][0]({h:sh,...x});if(v>=3000&&v/h>=1000)A.push({id,k,t,v:Math.round(v),h,sh,f,lz:LZ[id][1],...x});else N.push([t,v>=3000?`浮くのは1年で約${yen(v)}ですが、約${hr(h)}かかります。手間に見合いません。`:x&&x.no||`変えても1年で約${yen(v)}です。急がなくて大丈夫です。`,k])};
 const un=(a,t)=>a==="unk"?t:"";
 if(Array.isArray(d.tax)&&d.tax.length){const ti=d.inc>0?d.inc:d.inc===0?300:500,o={ti,tf:n>1?1:0,wk:"co",im:1e4,tc:d.tax},K=Object.keys(o),old=K.map(x=>st[x]);K.forEach(x=>st[x]=o[x]);
  try{const S=d.tax.filter(x=>x!=="ic").map(x=>MU.tc[2].find(y=>y[0]===x)).sort((a,b)=>b[2]()-a[2]()),v=S.reduce((t,x)=>t+x[2](),0),as=`年収${ti}万円・会社員${n>1?"・配偶者控除あり":""}として計算した目安です。`;
   if(S.length)add("tax","zei",`${S.slice(0,2).map(x=>TN[x[0]]).join("と")}${S.length>2?`など${S.length}つ`:""}を取り戻す`,v,S.some(x=>x[0]==="md"||x[0]==="hl")?2:.5,"源泉徴収票と、控除の証明書や領収書を集める",{n:as+"出し忘れた年の分だけ戻ります。"});
   if(d.tax.includes("ic"))add("ideco","zei","iDeCoを月1万円始めて、税金を減らす",MU.tc[2].find(y=>y[0]==="ic")[2](),2,"ネット証券のiDeCoの口座をくらべる",{n:as+"掛け金は月1万円、手数料を引いた額です。続けると毎年減ります。60歳まで引き出せません。"})}
  finally{K.forEach((x,i)=>st[x]=old[i])}}
 const c=d.phn||Math.min(n,4),hh=d.home==="loan"||d.home==="own",F=FIB[hh?"h":"m"],P=d.ph?PH[d.ph==="unk"?"big":d.ph][1]:0,so=d.use==="light"&&d.ph&&(F+P*c-UNL*c)*12>=3000;
 if(so){const S=Math.min(P,PH.sub[1]);
  add("simonly","kotei",c>1?`ネット回線をやめて、スマホ${c}台を無制限プランにする`:"ネット回線をやめて、スマホの無制限プランだけにする",(F+P*c-UNL*c)*12,3,"今のネット回線の解約金と、工事費の残りがないかを確かめる",{
   n:`光回線（${hh?"戸建て":"マンション"}の平均 月${yen(F)}）と、今のスマホ${c>1?`${c}台`:""}（${d.ph==="unk"?"大手の":""}平均 1台月${yen(P)}）を、無制限プラン（1台月3,278円）にした場合の額です。${d.phn?"":c>1?`スマホの台数は、家族の人数（${c}人）としています。`:""}混雑する時間は遅くなることがあります。`,
   alt:`オンラインゲームなどで光回線を残すなら、${S<P?`スマホだけサブブランドにしても1年で <b class="num">${yen((P-S)*c*12)}</b> 浮きます。`:"スマホはもう十分安いので、光回線の更新月に料金を見直せば十分です。"}`})}
 else if(d.use==="light"&&d.ph)N.push(["ネット回線をやめること",`${c}人とも無制限プランにすると、今と同じか高くなります。光回線を残すほうが安いです。`]);
 if(d.use==="heavy")N.push(["ネット回線をやめること","オンラインゲームや在宅勤務、家族で同時にたくさん使うなら、光回線のほうが速さが安定します。光回線は残して、料金だけ見直すのが合っています。"]);
 if(d.use==="tv")N.push(["ネット回線をやめること","テレビで動画配信を見るなら、光回線があると手軽です。残して、料金だけ見直すのが合っています。"]);
 if(!so&&d.ph&&(d.phn||!["big","unk"].includes(d.ph))){const s=saves();
  if(O.kotei&&s.a+s.b>0)add("phone","kotei","スマホの契約を変える",s.a+s.b,2.5,"契約中の会社のアプリで、直近3か月のデータ使用量を見る",{n:"通信事業部で計算した額です（2台分まで）。"});
  else if(d.phn&&["big","unk"].includes(d.ph))add("phone","kotei",`スマホ${d.phn}台を、大手からサブブランドに変える`,(PH.big[1]-PH.sub[1])*12*d.phn,1.5+.5*d.phn,"契約中の会社のアプリで、直近3か月のデータ使用量を見る",{c:d.phn,n:un(d.ph,"大手の契約だった場合の額です。")});
  else N.push(["スマホの契約","もう大手より安い契約です。次は、使うデータ量が変わったときで十分です。"])}
 if(!so&&(d.net==="old"||d.net==="unk"||(O.kotei&&saves().net>0)))add("net","kotei","自宅のネット回線を見直す",O.kotei&&saves().net>0?saves().net:6000,3,"今の月額と、解約金がかからない時期を確かめる",{n:"月500円下がった場合の額です。乗り換えるなら、キャッシュバックの受け取り方と工事の有無を先に確かめてください（通信のページにまとめています）。"});
 else if(!so&&d.net==="new")N.push(["自宅のネット回線","見直したばかりです。次は契約の更新月で十分です。"]);
 if(d.ins!==undefined){const m=d.ins==="unk"?29417:d.ins,v=DV.hoken().v;
  if(O.hoken&&v>0)add("hoken","hoken","保険料を見直す",v,4,"保険証券を全部出して、1枚に書き出す",{n:"保険事業部で計算した額です。新しい保険が始まってから、古い保険をやめます。"});
  else if(m>1e4)add("hoken","hoken","生命保険・医療保険を見直す",m*.3*12,4,"保険証券を全部出して、1枚に書き出す",{n:(d.ins==="unk"?"平均の保険料で、":"")+"3割減った場合の額です。新しい保険が始まってから、古い保険をやめます。"});
  else N.push(["生命保険・医療保険",m?"平均よりだいぶ少ない保険料です。減らすより、足りているかを確かめるほうが大事です。":"減らすものはありません。万一のときに困らないかだけ確かめてください。"])}
 if(Array.isArray(d.subs)){const S=MU.sl[2].filter(x=>d.subs.includes(x[0])).sort((a,b)=>b[2]()-a[2]()),v=O.subsc?DV.subsc().v:S.reduce((t,x)=>t+x[2](),0);if(v)add("subs","subsc",O.subsc?"使っていないサブスクをやめる":`使っていない${S.slice(0,2).map(x=>x[1]).join("と")}${S.length>2?`など${S.length}つ`:""}をやめる`,v,.5+.25*Math.max(0,S.length-2),"スマホの「サブスクリプション」の画面と、カードの明細2か月分を見て、解約するものに印をつける",{n:O.subsc?"サブスク事業部で計算した額です。":"種類ごとの仮の月額から出した額です。解約は、次の支払日の前までに済ませます。"});else N.push(["サブスク","使っていないものがありません。"])}
 const two=["day","week","rare"].includes(d.car)?d.car:"";
 if(d.car&&d.ci){const c=two==="day"?2:1;
  if(d.ci==="web")N.push(["自動車保険","もうネット型です。満期の案内が来たときに、値上がりしていないかだけ見れば十分です。"]);
  else if(O.kuruma||d.cm!==undefined)add("carins","kuruma","自動車保険を、ネット型と見積もりでくらべる",O.kuruma&&pos(st.ci)?pos(st.ci):22174*c,.5+.5*c,"保険証券を手元に出して、同じ条件で見積もりを取る",{c,n:O.kuruma?"自動車事業部で選んだ額です。":(two&&two!=="day"?"残す1台の分です。":"")+"切り替えて安くなった人の平均です。安くならない人もいます。",m:d.cm})}
 if(two==="day")N.push(["2台目の車","ほとんど毎日使っているので、今のままが合っています。次は、車検の前に考えれば十分です。"]);
 else if(two)add("car2","kuruma","2台目の車を手放す",CARS.kei[2]-(two==="week"?104000:0),5,"1か月のあいだ、2台目を使った日に印をつける",{n:two==="week"?"軽自動車の維持費から、カーシェアなどに週2,000円使うとして引いた額です。":"軽自動車の維持費と税金です。"});
 if(d.home==="loan"&&d.lr!==undefined){const t="住宅ローンの借り換え",no="今の金利なら、借り換えの諸費用のほうが大きくなります。今のままで大丈夫です。";
  if(d.lr==="unk")N.push([t,"金利がわかるまでは急がなくて大丈夫です。返済予定表を見て、2％より高ければ住宅事業部で計算してください。"]);
  else if(d.lr<1.5)N.push([t,no]);
  else if(d.lb){const P=(d.lb==="unk"?2500:d.lb)*1e4,g=((pmt(P,d.lr,240)-pmt(P,1.5,240))*240-P*.03)/20,v=O.jutaku?DV.jutaku().v:g;if(v<3000)N.push([t,no]);else add("loan","jutaku","住宅ローンを借り換える",v,8,"返済予定表を出して、残高と金利を確かめる",{n:O.jutaku?"住宅事業部で計算した額です。":"残り20年、新しい金利1.5％で、諸費用3％を引いた額です。固定から変動に替えると、金利が上がるリスクがあります。"})}}
 if(d.elec){if(d.elec==="yes")N.push(["電力会社","一度見直しているので、次は単価が上がったときで十分です。"]);
  else add("elec","denki","電力会社をくらべる",st.sim?Math.max(0,el.diff):EL[n-1][1]*12/RATE,.5,"検針票で、1か月の使用量（kWh）を見る",{n:st.sim?"電力事業部で計算した額です。":`${EL[n-1][0]}世帯の平均で、単価が1円下がった場合の額です。`})}
 if(d.gas==="lp"&&d.home){add("propane","gas","プロパンガスの会社をくらべる",9743*.1*12,1,"検針票で、基本料金と1m³の単価を見る",{n:"月10m³使い、1割下がった場合の額です。"})}
 if(d.furu==="yes")N.push(["ふるさと納税",st.fd&&new Date(st.fd).getFullYear()<new Date().getFullYear()?"前に診断した年の分は終わっています。今年の分は、もう寄付できます。":"今年の分は終わっています。来年の分は、1月から寄付できます。"]);
 else if(d.furu&&d.inc!==undefined){const v=O.zei?DV.zei().v:d.inc>0?TAX[d.inc][n>1?1:0]*300-2000:0;
  if(d.inc==="unk"&&!O.zei)N.push(["ふるさと納税","年収がわかってからで大丈夫です。源泉徴収票を見て、税務部で計算してください。"]);
  else add("furu","zei","ふるさと納税で、日用品やお米を受け取る",v,1.5,"今年の年収を見積もって、上限を確かめる",{no:"上限が小さいので、急がなくて大丈夫です。",n:(O.zei?"税務部で計算した額です。":(n>1?"夫婦（配偶者控除あり）":"独身")+"の上限までの場合です。")+"現金ではなく品物で受け取ります。"})}
 if(st.fin)N.push(["電気代のための家電の買い替え","冷蔵庫やテレビは、電気代の差だけでは10年たっても元が取れないことがほとんどです。壊れたときに選べば十分です。"]);
 return {A:A.sort((a,b)=>b.v/b.h-a.v/a.h),N};
}
/* 格安スマホの比較：データ量ごとの月額 [会社, [3GB,10GB,30GB,もっと], 中身, 足りないなら0] */
const PL=[["UQモバイル",[2948,4048,3828,3828],["5GB以下の月の額","30GBまで","35GB・10分かけ放題込み","35GBまで"],[1,1,1,0]],
 ["ワイモバイル",[3278,4378,4378,5478],["5GB","30GB","30GB","35GBまで"],[1,1,1,0]],
 ["LINEMO",[990,2090,2970,2970],["3GB","10GB","30GB・5分かけ放題込み","30GBまで"],[1,1,1,0]],
 ["楽天モバイル",[1078,2178,3278,3278],["3GBまで","20GBまで","無制限","無制限"],[1,1,1,1]],
 ["ahamo",[3135,3135,3135,4125],["40GB・5分かけ放題込み","40GB・5分かけ放題込み","40GB・5分かけ放題込み","60GB・5分かけ放題込み"],[1,1,1,1]]];
/* 診断結果から飛ぶ、おすすめ比較 [ページ, 場所, ボタンの文] */
const CMP={phone:["kotei","rk-phone","格安スマホ5社をくらべる"],simonly:["kotei","rk-phone","データ無制限のプランをくらべる"],net:["kotei","rk-net","今のスマホに合う光回線を見る"],hoken:["hoken","rk-hoken","無料の保険相談の窓口をくらべる"],carins:["kuruma","rk-carins","自動車保険の一括見積もりをくらべる"],car2:["kuruma","rk-car2","車の一括査定をくらべる"],loan:["jutaku","rk-loan","借り換えの相談先をくらべる"],elec:["denki","rk-elec","電力会社の比較サイトをくらべる"],propane:["gas","rk-propane","プロパンガスの見積もりサービスを見る"],ideco:["zei","rk-ideco","iDeCoの証券会社をくらべる"],furu:["zei","furu-rank","ふるさと納税サイトをくらべる"]};
const ETAX="https://www.keisan.nta.go.jp/";
const DAY=864e5,jd=t=>`${t.getMonth()+1}月${t.getDate()}日`;
function plan(){
 const {A,N}=diag(),now=new Date(),t0=new Date(now.getFullYear(),now.getMonth(),now.getDate()),W=[],P=[];
 A.forEach(a=>{
  if(a.id==="carins"&&a.m>0){const y=t0.getFullYear()+(a.m<t0.getMonth()+1?1:0),s=new Date(y,a.m-3,1);
   if(s>t0){a.at=new Date(+s+((6-s.getDay()+7)%7)*DAY);a.tag=`満期は${a.m}月`;return W.push(a)}a.tag=`満期は${a.m}月。今がちょうどいい時期です`}
  if(a.id==="furu"&&t0.getMonth()>9){a.tag="12月31日の支払いまで";a.first=1}
  P.push(a)});
 const fx=P.findIndex(a=>a.first);if(fx>2)P.splice(2,0,P.splice(fx,1)[0]);
 const sat=new Date(+t0+((6-t0.getDay()+7)%7)*DAY);
 const top=P.slice(0,3),rest=P.slice(3);
 [...top].sort((a,b)=>(b.first||0)-(a.first||0)).forEach((a,i)=>a.at=new Date(sat.getFullYear(),sat.getMonth(),sat.getDate()+7*i));
 return {top,rest,wait:W,keep:N,now};
}
const hr=h=>h<1?Math.round(h*60)+"分":h%1===0?h+"時間":h%1===.5?Math.floor(h)+"時間半":Math.floor(h)+"時間"+Math.round(h%1*60)+"分";
const per=a=>yen(Math.round(a.v/a.h/100)*100);
function wizard(focus){
 const L=qs();st.q=Math.max(0,Math.min(st.q,L.length-1));const q=L[st.q],M=q[5]==="multi";
 $("wz").innerHTML=`<p class="pg"><span>${st.q+1}問目</span><i style="--w:${st.q/L.length*100}%"></i><span>あと${L.length-st.q}問ほど</span></p><h2 tabindex="-1">${q[1]}</h2>${q[2]?`<p class="lead">${q[2]}</p>`:""}${M&&q[0]==="subs"?`<details class="hw"><summary>契約中のものを、スマホで確かめる方法</summary><p><b>iPhone</b>「設定」→ いちばん上の自分の名前 →「サブスクリプション」。<a href="https://apps.apple.com/account/subscriptions" target="_blank" rel="noopener">この画面を開く</a></p><p><b>Android</b>「Google Play」→ 右上の自分のアイコン →「お支払いと定期購入」→「定期購入」。<a href="https://play.google.com/store/account/subscriptions" target="_blank" rel="noopener">この画面を開く</a></p><p><b>Amazon</b>プライムやKindle Unlimitedなどは、Amazonの「メンバーシップおよび購読」で見られます。<a href="https://www.amazon.co.jp/yourmembershipsandsubscriptions" target="_blank" rel="noopener">この画面を開く</a></p><p><b>カードの明細</b>毎月同じ額が引かれているものに、見覚えがあるか見てください。</p></details>`:""}<div class="opts${q[0]==="cm"?" m":M?" ck":""}">${q[3].map((o,i)=>`<button type="button" data-a="${i}" aria-pressed="${M?(st.d[q[0]]||[]).includes(o[0]):st.d[q[0]]===o[0]}">${o[1]}</button>`).join("")}</div>${HOW[q[0]]?`<p class="hw2">わからないとき：${HOW[q[0]]}</p>`:""}${M?`<button class="go nx" type="button" data-nx>${(st.d[q[0]]||[]).length?`${st.d[q[0]].length}つ選んで、次へ`:"当てはまるものはない"}</button>`:""}${st.q?`<button class="plain bk" type="button" data-bk>前の質問に戻る</button>`:""}`;
 if(focus){const h=$("wz").querySelector("h2");if(h){h.focus({preventScroll:true});if(h.getBoundingClientRect().top<0)h.scrollIntoView({block:"center"})}}
}
function report(){
 const p=plan(),T=p.top,v=T.reduce((t,a)=>t+a.v,0),h=T.reduce((t,a)=>t+a.h,0),all3=[...T,...p.rest,...p.wait].reduce((t,a)=>t+a.v,0);
 $("rd").textContent=`${p.now.getFullYear()}年${jd(p.now)}`;
 {const g=$("ago"),dd=st.fd?Math.floor((Date.now()-st.fd)/DAY):0;g.hidden=!(st.fd&&dd>=1);
  if(!g.hidden){const f=new Date(st.fd);g.innerHTML=`前回の診断は${f.getFullYear()}年${jd(f)}（${dd}日前）です。`+(dd>=180?`<b>半年たったので、料金や制度が変わっているかもしれません。</b><button class="plain" type="button" id="again">答えを見直して診断し直す</button>`:"");const b=$("again");if(b)b.onclick=()=>$("redo").click()}}
 $("rh").textContent=T.length?`先に見直すのは、この${T.length>1?T.length+"つ":"1つ"}です。`:"今すぐ見直すものはありません。";
 $("rs").innerHTML=T.length?`<div><p class="cap">${T.length>1?T.length+"つで":""}1年に浮く目安</p><p class="huge num">${yen(v)}</p></div><div><p>あなたがやる時間は、合わせて約${hr(h)}。1時間あたり <b class="num">${yen(Math.round(v/h/100)*100)}</b> です。</p>${T.length>1?`<p>全部やらなくても大丈夫です。1つ目だけで、1年に <b class="num">${yen(T[0].v)}</b> 浮きます。</p>`:""}${p.rest.length+p.wait.length?`<p>残りも全部見直すと、1年で <b class="num">${yen(all3)}</b> になります。</p>`:""}</div>`:"<p>答えの範囲では、急いで変えるところが見つかりませんでした。よく見直されている家計です。</p>";
 const of=a=>PARTNERS[a.k].filter(x=>(x.url||x.banner)&&(!x.for||x.for===a.id));
 {const seen=new Set(T.map(a=>CMP[a.id]&&CMP[a.id][1])),o=[];for(const c of Object.values(CMP))if(!seen.has(c[1])){seen.add(c[1]);o.push(c)}
  $("ro").innerHTML=o.length?`<p class="lb">ほかの比較も見る</p><ul class="cl">${o.map(c=>`<li><a href="${to(c[0])}#${c[1]}">${c[2]}</a></li>`).join("")}</ul>`:""}
 {const r=new Date(p.now);r.setMonth(r.getMonth()+6);const w=p.wait.slice().sort((x,y)=>x.at-y.at)[0];
  $("nxt").innerHTML=`<b>次に見直す時期</b>${w?`${w.t.split("を")[0]}は${w.at.getFullYear()}年${w.at.getMonth()+1}月ごろ。`:""}半年後の${r.getFullYear()}年${r.getMonth()+1}月に、もう一度診断すると、料金や制度の変更に気づけます。`}
 $("ics").hidden=!(T.length||p.wait.length);$("shr").hidden=!T.length;
 $("r3").innerHTML=T.map((a,i)=>`<div class="it"><b>${i+1}</b><div>${a.tag?`<span class="tag">${a.tag}</span>`:""}<h2>${a.t}</h2><div class="fa"><span>1年に浮く額<b class="num">${yen(a.v)}</b></span><span>かかる時間<b>約${hr(a.h)}</b></span><span>見直しの時給<b class="num">${per(a)}</b></span><span>やる日<b>${jd(a.at)}（土）</b></span></div><p class="fs"><b>いちばんラクなやり方（あなたがやるのは約${hr(a.h)}）</b>${a.lz}</p>${cmp(a)}${a.sh>a.h?`<details class="me"><summary>自分で調べて決めるなら（約${hr(a.sh)}）</summary><p>最初に、${a.f.replace(/。$/,"")}ところから始めます。</p></details>`:""}${a.alt?`<p class="alt"><b>光回線を残したいとき</b>${a.alt}</p>`:""}<small>${a.n||""}</small><p class="lk"><a href="${to(a.k)}">条件を変えてくわしく計算する</a></p></div></div>`).join("");
 const li=(a,t)=>`<li><a href="${to(a.k)}${CMP[a.id]?"#"+CMP[a.id][1]:""}">${a.t}</a><span>1年に ${yen(a.v)}、約${hr(a.h)}、時給 ${per(a)}${t||""}</span></li>`;
 $("rb").innerHTML=(p.rest.length||p.wait.length?`<div>${p.wait.length?`<h2>時期を待つもの</h2><ul>${p.wait.map(a=>li(a,`。${a.tag}なので、${a.at.getFullYear()}年${jd(a.at)}ごろに始めます`)).join("")}</ul>`:""}${p.rest.length?`<h2${p.wait.length?' style="margin-top:30px"':""}>そのあとで見直すもの</h2><ul>${p.rest.map(a=>li(a)).join("")}</ul>`:""}</div>`:"")+`<div><h2>見直さなくていいもの</h2>${(K=>`<ul>${K.slice(0,4).join("")}</ul>${K.length>5?`<details class="mo"><summary>ほかの${K.length-4}つも見る</summary><ul>${K.slice(4).join("")}</ul></details>`:K[4]?`<ul class="ct">${K[4]}</ul>`:""}`)(p.keep.map(k=>{const g=k[2]||KP.find(x=>x[0].test(k[0]))?.[1];return `<li><b>${k[0]}</b><span>${k[1]}${g?` <a href="./${g}/">くわしく計算する</a>`:""}</span></li>`}))}</div>`;
 if(T.some(a=>of(a).some(x=>x.pr)))$("ad").hidden=false;
}
const PICK={"rk-phone": "お店で相談できるUQモバイルに。とにかく安くしたいなら、あまり使わない人はLINEMO、たくさん使う人は楽天モバイル。", "rk-net": "今のスマホと同じ系列の光回線に。セット割のないスマホなら、乗り換えずに今の回線の料金を見直すほうがラクです。", "rk-hoken": "保険見直し本舗。お店・自宅・オンライン・電話から選んで、専属の担当者に相談できます。", "rk-carins": "まずインズウェブで最大20社をくらべます。もっとくらべたい人は、保険スクエアbang!も使います。", "rk-car2": "電話が少ないMOTA車買取に。やり取りは査定額の高い上位3社だけです。", "rk-loan": "まずモゲチェックで、借り換えで本当に得になるかを確かめます。", "rk-elec": "エネチェンジに郵便番号と使用量を入れて、上から選びます。", "rk-propane": "エネピで見積もりを取ります。決まったらエネピに知らせると、新しい会社から連絡が来ます。", "rk-ideco": "ふだん使っている証券会社に。持っていなければ、SBI証券か楽天証券。", "furu-rank": "日用品やお米が多いさとふるに。楽天をよく使うなら、楽天ふるさと納税。"},FQ={"rk-phone": "電話番号は変わる？", "rk-net": "工事の日は、家にいないといけない？", "rk-hoken": "本当に無料？", "rk-carins": "見積もりを取ったら、契約しないといけない？", "rk-car2": "ディーラーの下取りと、どちらが高い？", "rk-loan": "どのくらい金利が下がれば得？", "rk-elec": "停電しやすくならない？", "rk-propane": "今の会社への連絡は？", "rk-ideco": "途中でやめられる？", "furu-rank": "年末ぎりぎりでも、今年の分になる？"},TOP={"rk-phone": "UQモバイル", "rk-hoken": "保険見直し本舗", "rk-carins": "インズウェブ", "rk-car2": "MOTA車買取", "rk-loan": "モゲチェック", "rk-elec": "エネチェンジ", "rk-propane": "エネピ", "rk-ideco": "SBI証券", "furu-rank": "さとふる"};
{const e=document.getElementById("calm"),C=[[1, "1月10日必着", "ふるさと納税のワンストップ特例"], [1, "1月31日まで", "源泉徴収票を受け取る"], [1, "1月から", "医療費控除などの還付申告"], [1, "1月・2月使用分", "電気・ガス代の国の支援"], [1, "1月から", "子どものNISAが始まる"], [1, "1月26日", "iDeCoの新しい上限で初めての引き落とし"], [2, "2月", "児童手当の支給"], [2, "2月1日〜3月15日", "贈与税の申告"], [2, "2月16日〜3月15日", "確定申告"], [2, "2月16日〜3月15日", "住宅ローン控除（1年目）"], [2, "2月（市区町村で違う）", "固定資産税（第4期）"], [3, "3月15日まで", "確定申告の期限"], [3, "高校卒業の3月", "児童手当の終わり"], [3, "3月31日まで", "東京都の家電の補助の期限"], [3, "3月利用分", "スマホ・光回線のユニバーサルサービス料"], [3, "新年度の前", "スマホと光回線"], [4, "4月1日から", "食べ物・飲み物の消費税が1%に"], [4, "4月", "児童手当の支給"], [4, "4月（市区町村で違う）", "固定資産税（第1期）"], [4, "4〜6月", "社会保険料が決まる月"], [4, "4月23日", "所得税の口座振替"], [5, "5月末まで（多くの都道府県）", "自動車税"], [5, "5月末まで", "住民税の通知が会社に届く"], [5, "満期の2か月前", "自動車保険の見積もり"], [6, "6月", "児童手当の支給"], [6, "6月から", "住民税の天引き額が変わる"], [7, "7月（市区町村で違う）", "固定資産税（第2期）"], [7, "夏の前", "夏の電気代"], [8, "8月", "児童手当の支給"], [8, "誕生月", "ねんきん定期便"], [9, "9月から", "社会保険料が新しくなる"], [9, "年の後半に入る前", "サブスクの見直し"], [10, "10月", "児童手当の支給"], [10, "10月", "iDeCoの払込証明書が届く"], [10, "冬の前", "ガス代"], [11, "11〜12月（会社の案内で）", "年末調整の書類"], [11, "11〜12月", "住宅ローン控除（2年目から）"], [11, "冬の前", "冬の電気代"], [12, "12月", "児童手当の支給"], [12, "12月31日まで", "給湯器の国の補助（給湯省エネ2026事業）"], [12, "12月31日まで", "ふるさと納税"], [12, "12月（市区町村で違う）", "固定資産税（第3期）"], [12, "12月", "iDeCoの掛金"]];if(e){const m=new Date().getMonth()+1,L=C.filter(c=>c[0]===m).slice(0,3);if(L.length)e.innerHTML=`<p class="lb">${m}月のお金の締め切り</p><ul class="cl cal3">${L.map(c=>`<li><a href="${ROOT}calendar/#m${m}"><span><small>${c[1]}</small>${c[2]}</span></a></li>`).join("")}</ul>`}}
function cmp(a){const c=CMP[a.id];
 if(c)return `<p class="cmp"><a href="${to(c[0])}#${c[1]}">${c[2]}${TOP[c[1]]?`（${TOP[c[1]]}ほか）`:""} →</a></p>${PICK[c[1]]?`<p class="cpk"><b>迷ったら</b>${PICK[c[1]]}</p>`:""}${FQ[c[1]]?`<p class="cpk"><b>不安なら</b><a href="${to(c[0])}#${c[1]}-faq">「${FQ[c[1]]}」など、よくある不安を読む</a></p>`:""}`;
 if(a.id==="tax")return `<p class="cmp"><a href="${ETAX}" target="_blank" rel="noopener">国税庁の確定申告書等作成コーナーを開く →</a></p>`;
 return ""}
const offer=x=>x.banner?`<div class="bn">${x.banner}${x.pr?"<em>PR</em>":""}</div>`:`<a href="${esc(x.url)}" target="_blank" rel="noopener${x.pr?" sponsored":""}"><b>${esc(x.title)}</b>${x.pr?"<em>PR</em>":""}<br>${esc(x.text||"")}</a>`;
/* 答えを、各事業部の最初の選択にも写す */
function carry(){const d=st.d;if(d.pp!==undefined)st.pp=d.pp;
 if(PH[d.ph]&&!st.on.kotei){st.p1=d.ph;st.p2=d.phn>1?d.ph:d.phn?"none":st.p2}
 if(d.ins>0&&!st.on.hoken){st.hn=d.ins;st.ha=d.ins*.7}
 if(d.lb&&!st.on.jutaku){st.lb=d.lb==="unk"?2500:d.lb;st.lr=d.lr;st.ly=20;st.ln=1.5}
 if(d.car==="rare"&&!st.on.kuruma)st.c2="kei";
 if(Array.isArray(d.subs)&&!st.on.subsc)st.sl=[...d.subs];
 if(Array.isArray(d.tax)&&!st.on.zei)st.tc=[...d.tax];
 if(d.inc>0&&!st.on.zei){st.ti=d.inc;st.tf=d.pp>0?1:0}}
function icsFile(){const p=plan(),z=n=>String(n).padStart(2,"0"),D=t=>t.getFullYear()+z(t.getMonth()+1)+z(t.getDate()),e=s=>s.replace(/([,;\\])/g,"\\$1").replace(/\n/g,"\\n"),F=s=>{const T=new TextEncoder();let o="",n=0;for(const ch of s){const b=T.encode(ch).length;if(n+b>73){o+="\r\n ";n=1}o+=ch;n+=b}return o},U=a=>{const c=CMP[a.id];return c?`\nくらべる：https://meoto-shokai.com/${c[0]}/#${c[1]}`:""};
 return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//meoto-shokai//kakei//JA",...[...p.top,...p.wait].flatMap(a=>["BEGIN:VEVENT",`UID:${a.id}-${D(a.at)}@meoto-shokai.com`,`DTSTAMP:${D(p.now)}T000000Z`,`DTSTART;VALUE=DATE:${D(a.at)}`,F(`SUMMARY:${e("家計の見直し："+a.t)}`),F(`DESCRIPTION:${e(`${a.f?`最初にやること：${a.f}\n`:""}${a.lz.replace(/<[^>]+>/g,"")}\n1年に浮く目安 ${yen(a.v)}、約${hr(a.h)}。${U(a)}`)}`),"BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-PT15H",F(`DESCRIPTION:${e("あしたは家計の見直し："+a.t)}`),"END:VALARM","END:VEVENT"]),...(()=>{const r=new Date(p.now);r.setMonth(r.getMonth()+6);return["BEGIN:VEVENT",`UID:recheck-${D(r)}@meoto-shokai.com`,`DTSTAMP:${D(p.now)}T000000Z`,`DTSTART;VALUE=DATE:${D(r)}`,F(`SUMMARY:${e("家計の見直し：もう一度診断する")}`),F(`DESCRIPTION:${e("料金や制度は半年で変わります。2分で診断し直して、次に見直すものを確かめます。\nhttps://meoto-shokai.com/")}`),"END:VEVENT"]})(),"END:VCALENDAR",""].join("\r\n")}
const to=id=>ROOT+id+"/";
/* 月ごとの「今月やると得な見直し」。[見出し, ひとこと, ページ, ページ内の場所] */
const SEAS=[[["ふるさと納税のワンストップ特例を出す", "申請書は1月10日に届くまでに。間に合わなければ確定申告で。", "zei", "furu-rank"], ["医療費控除を取り戻す", "還付申告は1月から出せます。5年前の分までさかのぼれます。", "zei/iryohi", ""], ["冬の電気代を見直す", "1月・2月に使う分は国の支援で電気が1kWhあたり4.5円安くなります。使用量の多い冬は、電力会社をくらべる効果も大きくなります。", "denki", "rk-elec"]], [["確定申告の準備をする", "受付は例年2月16日から。医療費や住宅ローン控除の書類を集めます。", "zei/shinkoku", ""], ["新生活の前にスマホを見直す", "引っ越しや入学の前に、家族の契約をまとめて変えると手間が1回ですみます。", "kotei", "rk-phone"]], [["確定申告は3月15日まで", "土日なら次の平日まで。過ぎても、還付申告は5年以内なら出せます。", "zei/shinkoku", ""], ["引っ越すなら光回線・電気・ガス", "新しい家では、セット割の合う光回線と電力会社を選び直せます。", "kotei", "rk-net"]], [["新生活のスマホを見直す", "家族が増えた・減ったときは、プランと人数を合わせ直します。", "kotei", "rk-phone"], ["使っていないサブスクを止める", "春の新サービスに入る前に、今あるものを確かめます。", "subsc", ""]], [["スマホのデータ量を見直す", "直近3か月の使用量で、プランが合っているか確かめます。", "kotei", "rk-phone"], ["保険を見直す", "家族や働き方が変わった春のあとは、保障を合わせ直すときです。", "hoken", "rk-hoken"]], [["夏の前に電力会社を見直す", "エアコンを使う前に切り替えると、夏の電気代から効きます。", "denki", "rk-elec"], ["古いエアコンを買い替えるか決める", "電気代の差で、何年で元が取れるかを確かめます。", "kaden", ""]], [["夏の電気代を見直す", "使用量の多い月ほど、単価の差が大きく出ます。", "denki", "rk-elec"], ["家電の買い替えを考える", "冷蔵庫とエアコンは、古いほど電気代の差が大きくなります。", "kaden", ""]], [["使っていないサブスクを止める", "夏休みに入った動画や音楽のサービスを、続けるか決めます。", "subsc", ""], ["シャワーとお風呂の使い方を見直す", "1人1日1分短くするだけで、4人家族なら1年に約1万円です。", "gas", ""]], [["ふるさと納税を早めにすませる", "12月は申し込みが集中します。先に上限を確かめて、早めにすませます。", "zei", "furu-rank"], ["保険を見直す", "年末調整の前に見直すと、控除証明書もまとめて出せます。", "hoken", "rk-hoken"]], [["生命保険料控除証明書を取っておく", "毎年10月ごろ、保険会社から届きます（電子で受け取れる会社もあります）。年末調整で会社に出すと税金が戻ります。", "zei", ""], ["ふるさと納税を進める", "上限の目安は、源泉徴収票がなくても年収と家族構成でわかります。", "zei", "furu-rank"]], [["年末調整の書類を出す", "控除証明書・iDeCoの証明書・扶養の書類を会社に出します。", "zei", ""], ["ふるさと納税を進める", "12月は申し込みが集中します。日用品やお米なら家計にも効きます。", "zei", "furu-rank"]], [["ふるさと納税は12月31日まで", "今年の寄付は12月31日まで。ワンストップ特例の申請書は1月10日に届くまでに。", "zei", "furu-rank"], ["年末調整に間に合わなかった控除", "確定申告（還付申告）で取り戻せます。5年前の分までさかのぼれます。", "zei/shinkoku", ""], ["給湯器の国の補助は12月31日まで", "エコキュートなどに替える補助の受付は、遅くとも12月31日で終わります。申請は工事の業者が行います。", "gas", ""]]];
{const d=new Date(),y=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");document.querySelectorAll(".chgn[data-ym]").forEach(p=>{if(p.dataset.ym<=y){const s=p.querySelector("span");s.textContent=s.textContent.replace(/(上がり|下がり|なり|変わり)ます/,"$1ました")}})}
{const w=matchMedia("(max-width:700px)"),f=()=>document.querySelectorAll(".rk .pd").forEach(x=>x.open=!w.matches);f();w.addEventListener("change",f);addEventListener("load",()=>{if(!w.matches)f()});addEventListener("beforeprint",()=>document.querySelectorAll(".rk .pd,#rb .mo").forEach(x=>x.open=true))}
{const m=new Date().getMonth(),el=document.getElementById("ssn");
 if(el){document.getElementById("sh").textContent=`${m+1}月にやると得な見直し`;
  const dd=new Date().getDate(),ok=s=>![...(s[0]+s[1]).matchAll(/(\d+)月(\d+)日(?:に届く)?まで/g)].some(x=>+x[1]===m+1&&+x[2]<dd);left=s=>{const x=[...(s[0]+s[1]).matchAll(/(\d+)月(\d+)日(?:に届く)?まで/g)].find(x=>+x[1]===m+1&&+x[2]>=dd);return x?`<em class="left">${+x[2]===dd?"今日まで":`あと${+x[2]-dd}日`}</em>`:""};
  el.innerHTML=SEAS[m].filter(ok).map(s=>`<li><a href="${to(s[2])}${s[3]?"#"+s[3]:""}"><b>${s[0]}${left(s)}</b><span>${s[1]}</span></a></li>`).join("")}}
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
 const s=saves(),N={},c=K[st.kd],x=c.s[st.ks],cost=pos(st.kc);
 for(const k in DV)N[k]=DV[k]();
 const G=diag(),sum=G.A.reduce((t,a)=>t+a.v,0),V1={kotei:s.kotei,denki:Math.max(0,el.diff)};
 $("ask").hidden=st.fin;$("rep").hidden=!st.fin;if(st.fin)report();
 all('[data-o="sum"]').forEach(e=>e.textContent=yen(sum));
 const U=[...G.A].sort((a,b)=>b.v-a.v).slice(0,5);
 $("bars").innerHTML=bars(U.map(a=>({n:a.t,v:a.v})),U.length?U[0].v:0);
 $("cnt").textContent=G.A.length?`${G.A.length}つ見つかりました。最後まで答えると、かかる時間も入れて順番を決めます。`:"答えるたびに、見直すと浮く額がここに足されます。金額を調べる必要はありません。";
 all("[data-st]").forEach(e=>{const k=e.dataset.st,v=st.on[k]?(V1[k]??N[k].v):G.A.filter(a=>a.k===k).reduce((t,a)=>t+a.v,0);e.innerHTML=v>0?`1年で <b class="num">${yen(v)}</b>`:"計算する";e.classList.toggle("on",v>0)});
 for(const k in N){const r=N[k];
  all(`[data-big="${k}"]`).forEach(e=>{e.textContent=r.big||yen(r.v);e.classList.toggle("txt",!!r.big)});
  all(`[data-bars="${k}"]`).forEach(e=>e.innerHTML=bars(r.b,Math.max(0,...r.b.map(b=>b.v))));
  all(`[data-msg="${k}"]`).forEach(e=>e.innerHTML=r.m)}
 all("[data-mv]").forEach(e=>{const [k,i]=e.dataset.mv.split(".");const x=MU[k][2].find(x=>x[0]===i);e.innerHTML=x[3]?`<small>月</small>${yen(x[3])}<small>・1年</small>${yen(x[3]*12)}`:yen(x[2](ppl()))});
 /* fixed costs */
 $("fBig").textContent=yen(s.kotei);
 const F=[{n:"スマホ（ひとり目）",v:s.a},{n:"スマホ（ふたり目）",v:s.b},{n:"自宅のネット回線",v:s.net}].filter((f,i)=>i<1||f.v||(i===1&&st.p2!=="none"));
 $("fBars").innerHTML=bars(F,Math.max(...F.map(f=>f.v)));
 st.fx.forEach((f,i)=>{const d=$("fd"+i);if(d)d.textContent=f[0]!==""&&f[1]!==""?yen(Math.max(0,pos(f[0])-pos(f[1]))*12):"−"});
 /* 光回線をやめる比較 */
 {const c=st.cn,F=st.fl||FIB[st.hs],P=PH[st.p1][1],S=Math.min(P,PH[st.to][1]),u=st.nu,need=["game","work","many","weak"].some(x=>u.includes(x)),A=F+P*c,C=UNL*c;
  const L=[{n:"今のまま（光回線＋今のスマホ）",v:A},{n:`光回線を残して、スマホを${PH[st.to][0]}に`,v:F+S*c},{n:"光回線をやめて、全員を無制限プランに",v:C}];
  $("cV").textContent=need?"あるほうがいい":u.includes("tv")?"どちらでも":C>=A?"残すほうが安い":"なくてもよさそう";
  $("cBars").innerHTML=bars(L,Math.max(...L.map(x=>x.v)));
  const why=need?`<p>${[u.includes("game")&&"オンラインゲーム",u.includes("work")&&"在宅勤務",u.includes("many")&&"家族の同時の動画",u.includes("weak")&&"電波の弱い部屋"].filter(Boolean).join("、")}があるなら、光回線のほうが速さが安定します。光回線は残して、料金を見直すのが合っています。</p>`:u.includes("tv")?"<p>テレビで動画を見るなら、光回線があると手軽です。スマホをテレビにつなぐ手間をいとわなければ、なくても見られます。</p>":"";
  $("cMsg").innerHTML=why+(C<A?`<p>光回線をやめて${c>1?`${c}人とも`:""}無制限プランにすると、1か月 <b class="num">${yen(A-C)}</b>、1年で <b class="num">${yen((A-C)*12)}</b> 安くなります。</p>`:`<p>${c}人とも無制限プランにすると、今より1か月 <b class="num">${yen(C-A)}</b> 高くなります。光回線を残すほうが安いです。</p>`)+`<p>${S<P?`光回線を残して、スマホだけ変える場合は1年で <b class="num">${yen((P-S)*c*12)}</b> 浮きます。`:"光回線を残す場合、スマホはもう十分安い契約です。"}</p>`}
 if($("pcalc")){const g=st.pg,n=st.cn,cur=PH[st.p1][1],L=PL.map(x=>({n:x[0],v:x[1][g],t:x[2][g],ok:x[3][g]})),O=L.filter(x=>x.ok).sort((a,b)=>a.v-b.v),b=O[0];
  $("pcalc").innerHTML=`<p class="lb">あなたの場合（${PH[st.p1][0]}の平均 月${yen(cur)}${n>1?`×${n}人`:""}から乗り換えると）</p><table class="src wt"><thead><tr><th>会社</th><th>月額</th><th>1年で</th></tr></thead><tbody>${L.map(x=>`<tr${x===b?' class="best"':""}><td>${x.n}</td><td>${x.ok?`${yen(x.v)}<br><small>${x.t}</small>`:`<small>${x.t}で、足りません</small>`}</td><td class="num">${x.ok?(cur-x.v>0?`${yen((cur-x.v)*12*n)} 安い`:`${yen((x.v-cur)*12*n)} 高い`):"−"}</td></tr>`).join("")}</tbody></table><p>${cur-b.v>0?`いちばん安いのは<b>${b.n}</b>で、今より1年で <b class="num">${yen((cur-b.v)*12*n)}</b> 安くなります。`:`この使い方では、今の契約の平均（月${yen(cur)}）より安い会社はありません。データが足りなくて困っているときだけ、乗り換えを考えれば十分です。`}${(()=>{const m=Math.min(L[0].ok?L[0].v:1e9,L[1].ok?L[1].v:1e9);return m<cur&&b.n!=="UQモバイル"&&b.n!=="ワイモバイル"?`お店で相談したいなら、UQモバイルかワイモバイルでも、1年で <b class="num">${yen((cur-m)*12*n)}</b> 安くなります。`:""})()}</p><p class="fine">割引前の料金です。今のスマホ代は、選んだ契約の平均の額です。正確な額は、今の会社の請求書でくらべてください。</p>`}
 if($("ccalc")){const m=+st.cmn,s=(m+9)%12+1;$("ccalc").innerHTML=`<p><b>${s}月</b>になったら、一括見積もりを始めます。満期の2か月ほど前から、見積もりと申し込みができる会社が多いです。</p><p>新しい保険は、今の保険の満期日の翌日から始まるようにします。すき間ができると、その間は事故に備えられません。</p>`;
  {const A=$("ccalc").closest(".pcalc")?.parentElement?.querySelector("ol.rk>li a.next");
   if(A){const b=document.createElement("p");b.className="cmp ncta";const x=A.cloneNode(true);x.querySelector("span")?.remove();x.removeAttribute("class");x.append(" →");b.append(x);b.insertAdjacentHTML("beforeend",'<em class="pr">PR</em>');$("ccalc").append(b)}}}
 if($("ncalc")){const h=st.hs==="h",n=st.cn,C={d:["ドコモ光",h?5720:4400,1210,"最大"],s:["ソフトバンク光",h?6050:4510,1100,""],y:["ソフトバンク光",h?6050:4510,1650,""],a:["auひかり",h?5940:0,0,""]}[st.cr];
  $("ncalc").innerHTML=!C?`<p>セット割のないスマホなので、乗り換えより今の光回線の料金を見直すほうがラクです。スマホを乗り換えるなら、上の格安スマホの比較で光回線なしの料金とくらべてください。</p>`
   :`<p>合うのは<b>${C[0]}</b>です。月額は${C[1]?`${yen(C[1])}（${h?"戸建て":"マンション"}）`:"建物で変わります"}。</p>${C[2]?`<p>セット割で、スマホ代が1年で${C[3]} <b class="num">${yen(C[2]*12*n)}</b> 安くなります（${n}台分）。</p>`:"<p>セット割の額は、公式ページで確かめられませんでした。申し込む前に確かめてください。</p>"}<p class="fine">1ギガ・2年契約の割引前の額です（auひかりの戸建ては3年・ネットのみで、2027年1月からの額）。</p>`;
  {const L=$("ncalc").closest(".pcalc")?.parentElement?.querySelectorAll("ol.rk>li")||[],A=C&&[...L].find(li=>li.querySelector("h3")?.textContent===C[0])?.querySelector("a.next");
   if(A){const b=document.createElement("p");b.className="cmp ncta";const x=A.cloneNode(true);x.querySelector("span")?.remove();x.removeAttribute("class");x.append(" →");b.append(x);b.insertAdjacentHTML("beforeend",'<em class="pr">PR</em>');$("ncalc").append(b)}}}
 /* electricity */
 $("uMsg").innerHTML=`ここで計算した差額は1年で <b class="num">${yen(Math.max(0,el.diff))}</b> です。${st.sim?"診断の計画書に、この額を使っています。":"診断の計画書では、世帯人数の平均を使っています。"}`;
 $("uBtn").textContent=st.sim?"平均での計算に戻す":"この結果を計画書に使う";
 /* appliances */
 const pb=s.kd?cost/s.kd:Infinity,Y=c.id==="led"?5:10,bal=s.kd*Y-cost;
 $("kBig").innerHTML=!cost?"−":!s.kd?"取れません":pb>99?"99年以上":pb<1?Math.max(0,Math.ceil(pb*12))+"<small>か月</small>":pb.toFixed(1)+"<small>年</small>";
 $("kMsg").innerHTML=!cost?"<p>買い替え費用を選ぶか入力すると、何年で元が取れるかが出ます。</p>":s.kd?`<p>電気代の差は1年で <b class="num">${yen(s.kd)}</b>。${Y}年使うと、差し引き <b class="num">${yen(Math.abs(bal))}</b> の${bal>=0?"プラス":"マイナス"}です。</p><p>${bal>=0?"電気代だけで元が取れる買い替えです。":"電気代のためだけに急いで買い替えるのは損です。壊れたときや、容量を変えたいときに選ぶのが合っています。"}</p>`:"<p>このサイズでは、最近の機種のほうが電気代が安いとは言えません。新しさより、機種ごとの消費電力量を見比べて選ぶのが合っています。</p>";
 $("kNote").textContent=c.id==="led"?"60W形の白熱電球（54W）とLED電球（7.5W）を、1日5時間使う場合です。電気代は1kWh＝31円で計算しています。":`${c.y}ごろに売られていた${c.n}（${x[3]}機種）と、いま売られている${c.n}（${x[4]}機種）の、同じサイズでの電気代のまん中の値をくらべています。電気代は1kWh＝31円で計算しています。これより古い家電なら、差はもっと大きいことがあります。`;
 $("kBars").innerHTML=bars([{n:c.id==="led"?"白熱電球":`${c.y}ごろの${c.n}`,v:Math.round(x[1]*31)},{n:c.id==="led"?"LED電球":`いまの${c.n}`,v:Math.round(x[2]*31)}],Math.round(Math.max(x[1],x[2])*31));
 $("kLink").innerHTML=`機種ごとに「本体の値段＋電気代」でくらべたいときは、姉妹サイトの <a href="https://kadencost.com/${c.id==="led"?"bulb":c.id}/" target="_blank" rel="noopener">家電トータルコスト比較（${c.id==="led"?"LED電球":c.n}）</a> で調べられます。`;
 {const se=st.wk==="se",L=MU.tc[2].filter(x=>st.tc.includes(x[0])).map(x=>{const h=se&&x[0]!=="ic"?.5:TP[x[0]][0];return {id:x[0],v:x[2](),h}}).sort((a,b)=>b.v-a.v),A=L.filter(a=>a.v>=3000&&a.v/a.h>=1000),Z=L.filter(a=>!A.includes(a)&&!(a.id==="sm"&&st.tc.includes("md"))),T=A.reduce((t,a)=>t+a.v,0),has=k=>st.tc.includes(k);
  $("tBig").textContent=yen(T);
  $("tBars").innerHTML=bars(A.map(a=>({n:TN[a.id],v:a.v,t:`${se&&a.id!=="ic"?"確定申告に書く":TP[a.id][1]}・約${hr(a.h)}・見直しの時給 ${yen(Math.round(a.v/a.h))}`})),Math.max(0,...A.map(a=>a.v)));
  $("tMsg").innerHTML=(L.length?"":"<p>当てはまるものを選ぶと、戻る税金と減る税金の目安が出ます。</p>")
   +(Z.length?`<p>手間に見合わないもの：${Z.map(a=>`${TN[a.id]}（${yen(a.v)}、約${hr(a.h)}）`).join("、")}。${has("md")&&has("sm")?"医療費控除とセルフメディケーション税制は、どちらか1つしか使えません。":""}</p>`:"")
   +(has("ic")?(st.wk==="hw"?"<p>収入がなく税金を払っていない人は、iDeCoで税金は減りません。</p>":`<p>iDeCoは、60歳まで引き出せません。受け取るときに税金がかかることもあります。手数料（年約2,200円）は引いてあります。掛け金の上限は、2026年12月分（2027年1月の引き落とし）から月${yen(IDL[st.wk])}${st.wk==="cp"?"（公務員の場合。企業年金のある会社員は、月¥62,000から会社の掛け金を引いた額）":""}です。</p>`):"")
   +(has("lf")||has("eq")||has("fy")?"<p>年末調整に間に合わなくても、翌年1月末までなら会社がやり直してくれることがあります。それも過ぎたら確定申告です。</p>":"")
   +(L.length?"<p>出し忘れた控除は、5年前の分まで確定申告で取り戻せます。確定申告をする年は、ふるさと納税のワンストップ特例が使えなくなるので、寄付した分も申告書に書きます。</p>":"");}
 pay($("cK"),s.kd,cost,Y,pb);
 try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
}

const fxRows=()=>{$("fx").innerHTML=FX.map((f,i)=>`<tr><td>${f}</td>${[0,1].map(j=>`<td><input id="f${i}${j}" type="number" inputmode="numeric" min="0" step="100" data-f="${i},${j}" value="${esc(st.fx[i][j])}" aria-label="${f} ${j?"見直し後":"今"}の月額"></td>`).join("")}<td class="num" id="fd${i}"></td></tr>`).join("")};
document.addEventListener("input",e=>{
 const t=e.target;
 if(t.dataset.f){const [i,j]=t.dataset.f.split(",");st.fx[i][j]=t.value;st.on.kotei??=true;sync();return draw()}
 if(t.id==="kcIn"){st.kc=t.value;sync();return draw()}
 const own=()=>{const p=t.closest("section[id]");const i=p&&p.id.slice(2);if(["kotei","hoken","kuruma","jutaku","subsc","zei"].includes(i)&&st.on[i]===undefined)st.on[i]=true};
 if(t.dataset.on){st.on[t.dataset.on]=t.checked;return draw()}
 if(t.dataset.nu){const v=t.dataset.nu;st.nu=st.nu.filter(x=>x!==v);if(t.checked)st.nu.push(v);return draw()}
 if(t.dataset.m){const g=t.dataset.m;st[g]=st[g].filter(v=>v!==t.value);if(t.checked)st[g].push(t.value);own();sync();return draw()}
 if(t.dataset.n){st[t.dataset.n]=t.value;own();sync();return draw()}
 const k=t.dataset.k;if(!k)return;
 own();
 st[k]=["p1","p2","to","ct","c2","hs","wk","cr"].includes(k)?t.value:+t.value;
 if(k==="kd"){st.ks=0;st.kc=K[st.kd].c;chips(["ks","kc"])}
 sync();draw();
});
$("uBtn").onclick=()=>{st.sim=!st.sim;draw()};
$("wz").onclick=e=>{const b=e.target.closest("button");if(!b)return;
 if("bk" in b.dataset){st.q--;wizard(true);return draw()}
 const q=qs()[st.q];
 if(q[5]==="multi"){const L=Array.isArray(st.d[q[0]])?st.d[q[0]]:[];
  if(!("nx" in b.dataset)){const v=q[3][+b.dataset.a][0];st.d[q[0]]=L.includes(v)?L.filter(x=>x!==v):[...L,v];wizard();$("wz").querySelectorAll("[data-a]")[+b.dataset.a].focus();return draw()}
  st.d[q[0]]=L}
 else st.d[q[0]]=q[3][+b.dataset.a][0];
 const ok=new Set(qs().map(x=>x[0]));Object.keys(st.d).forEach(k=>{if(!ok.has(k))delete st.d[k]});
 if(st.q+1>=qs().length){st.fin=true;st.fd=Date.now();carry();chips();sync();draw();const p=$("rep");scrollTo(0,p.offsetTop);$("rh").focus({preventScroll:true})}
 else{st.q++;wizard(true);draw()}};
$("redo").onclick=()=>{st.fin=false;st.q=0;wizard();draw();scrollTo(0,0)};
$("prt").onclick=()=>print();
$("shr").onclick=async()=>{const p=plan(),T=p.top,u="https://meoto-shokai.com/";
 const txt=["家計見直し計画書（めおと商会）","先に見直すもの：",...T.map((a,i)=>`${i+1}. ${a.t}（1年 ${yen(a.v)}・${jd(a.at)}）`),`合わせて1年に ${yen(T.reduce((s,a)=>s+a.v,0))} 浮く目安`].join("\n");
 if(navigator.share){try{await navigator.share({title:"家計見直し計画書",text:txt,url:u})}catch(e){}return}
 window.open("https://line.me/R/share?text="+encodeURIComponent(txt+"\n"+u),"_blank","noopener")};
$("ics").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([icsFile()],{type:"text/calendar;charset=utf-8"}));a.download="kakei-minaoshi.ics";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
$("reset").onclick=()=>{st=init();chips();fxRows();wizard();scrollTo(0,0);el={diff:0,price:31,alt:28};try{localStorage.removeItem("denki-sim-v5")}catch(e){}$("ds-reset").click();sync();draw()};

/* the electricity tool reports its result here */
if(st.el&&isFinite(st.el.diff)&&isFinite(st.el.price)&&isFinite(st.el.alt))el=st.el;
document.addEventListener("dsim",e=>{el=st.el=e.detail;draw()});
if(window.dsimLast)el=st.el=window.dsimLast;

/* sister blog, partners and source tables */
const lk=(u,t)=>u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`:`<b>${esc(t)}</b>`,bl=lk(BLOG.url,BLOG.name);
all("[data-share]").forEach(b=>b.onclick=async()=>{const u=location.origin+location.pathname,ti=document.title.split("｜")[0];
 if(navigator.share){try{await navigator.share({title:ti,url:u})}catch(e){}return}
 window.open("https://line.me/R/share?text="+encodeURIComponent(ti+"\n"+u),"_blank","noopener")});
all("[data-blog]").forEach(e=>e.innerHTML="浮いたお金を毎月の積立に足すと、どう変わる？ 姉妹ブログの「"+lk(BLOG.post.url,BLOG.post.title)+"」で書いています。");
all("[data-blog2]").forEach(e=>e.innerHTML="投資の話は、姉妹ブログ「"+bl+"」にまとめています。");
let ads=false;
all("[data-pt]").forEach(b=>{const L=PARTNERS[b.dataset.pt].filter(x=>x.url||x.banner);b.hidden=!L.length;ads=ads||L.some(x=>x.pr);b.innerHTML="<h3>次にできること</h3>"+L.map(offer).join("")});
$("ad").hidden=!ads;
$("tP").innerHTML=Object.values(PH).map(p=>`<tr><td>${p[0]}</td><td class="num">${yen(p[1])}</td></tr>`).join("");
$("tE").innerHTML=EL.map(p=>`<tr><td>${p[0]}</td><td class="num">${yen(p[1])}</td></tr>`).join("");
$("bOne").textContent=yen(BULB);
$("tK").innerHTML=K.filter(k=>k.id!=="led").map(k=>k.s.map(x=>{const d=(x[1]-x[2])*RATE;return `<tr><td>${k.n} ${x[0]}<br><small>以前は${k.y}掲載</small></td><td class="num">${x[1]}kWh</td><td class="num">${x[2]}kWh</td><td class="num">${Math.round(d)===0?"同じ":d>0?yen(d)+"安い":yen(-d)+"高い"}</td></tr>`}).join("")).join("");

let lastW=0;
const wo=new ResizeObserver(es=>{const w=es[0].contentRect.width;if(w!==lastW){lastW=w;draw()}});wo.observe(document.body);
chips();multi();fxRows();wizard();sync();draw();
const cur=document.querySelector("nav a[aria-current]");if(cur)cur.parentNode.scrollLeft=cur.offsetLeft-cur.parentNode.offsetLeft-60;
}
function scHint(){document.querySelectorAll(".sc").forEach(w=>w.classList.toggle("ov",w.scrollWidth>w.clientWidth+12))}
addEventListener("load",scHint);addEventListener("resize",scHint);document.addEventListener("toggle",scHint,true);
