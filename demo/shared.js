/* Shared helpers for the Roti Bloom sample sites. Roti Bloom is a made-up bakery. */
const HV_WA='60182822471';
const TIERS={
  starter:{name:'Starter',price:'RM 1,200'},
  growth:{name:'Growth',price:'RM 999 founding offer (normally RM 2,500)'},
  premium:{name:'Premium',price:'RM 4,500'}
};
const BAR={
  en:{tag:'Sample website',txt:(n,p)=>`Roti Bloom is a made-up bakery. This is what the ${n} package (${p}) looks like.`,cmp:'Compare packages',get:'Get this for my shop',
      waH:'This opens WhatsApp',waP:'On your real website, this button opens WhatsApp to your shop with this message already typed in:',close:'Close',want:'Get this for my business',waS:'Roti Bloom is a made-up bakery, so nothing is sent.',hello:n=>`Hi Hypeverse, I saw the ${n} package demo and I'd like a website like it for my business.`},
  zh:{tag:'示范网站',txt:(n,p)=>`Roti Bloom 是一家虚构的面包店。这是 ${n} 配套（${p}）的样子。`,cmp:'比较配套',get:'我的店也要这样',
      waH:'这会打开 WhatsApp',waP:'在你真正的网站上，这个按钮会打开 WhatsApp 联系你的店，并自动填好这段信息：',close:'关闭',want:'我的生意也要这样',waS:'Roti Bloom 是虚构的面包店，所以不会发送任何信息。',hello:n=>`你好 Hypeverse，我看了 ${n} 配套的示范网站，我想为我的生意做一个类似的网站。`},
  ms:{tag:'Laman contoh',txt:(n,p)=>`Roti Bloom ialah kedai roti rekaan. Inilah rupa pakej ${n} (${p}).`,cmp:'Banding pakej',get:'Saya mahu ini untuk kedai saya',
      waH:'Ini membuka WhatsApp',waP:'Di laman web sebenar anda, butang ini membuka WhatsApp ke kedai anda dengan mesej ini sudah ditaip:',close:'Tutup',want:'Saya mahu ini untuk perniagaan saya',waS:'Roti Bloom ialah kedai rekaan, jadi tiada apa yang dihantar.',hello:n=>`Hai Hypeverse, saya lihat demo pakej ${n} dan saya mahu laman web seperti ini untuk perniagaan saya.`}
};
const PRICE_ZH={starter:'RM 1,200',growth:'创始优惠 RM 999，原价 RM 2,500',premium:'RM 4,500'};
const PRICE_MS={starter:'RM 1,200',growth:'tawaran pengasas RM 999, biasanya RM 2,500',premium:'RM 4,500'};
const hvWa=t=>'https://wa.me/'+HV_WA+'?text='+encodeURIComponent(t);
const escH=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const PRODUCTS=[
 {id:'pandan',cat:'cakes',price:38,e:'🍰',c:['#cfe8c4','#7fbf7a'],n:{en:'Pandan chiffon cake',zh:'香兰戚风蛋糕',ms:'Kek chiffon pandan'},d:{en:'Light, springy and made with fresh pandan juice.',zh:'用新鲜香兰汁做的，轻盈又有弹性。',ms:'Ringan, gebu dan dibuat dengan jus pandan segar.'}},
 {id:'cheese',cat:'cakes',price:85,e:'🧀',c:['#f7d9a8','#c98a3d'],n:{en:'Burnt cheesecake (8")',zh:'巴斯克焦香芝士蛋糕（8 寸）',ms:'Kek keju bakar (8")'},d:{en:'Creamy centre, caramelised top.',zh:'中心绵滑，表面焦糖香。',ms:'Tengah berkrim, atas karamel.'}},
 {id:'ondeh',cat:'cakes',price:90,e:'🎂',c:['#d7eccd','#5f9e5a'],n:{en:'Ondeh-ondeh cake',zh:'椰丝球蛋糕',ms:'Kek ondeh-ondeh'},d:{en:'Pandan sponge, gula melaka cream and toasted coconut.',zh:'香兰蛋糕、椰糖奶油与烤椰丝。',ms:'Span pandan, krim gula melaka dan kelapa bakar.'}},
 {id:'tart',cat:'pastries',price:18,e:'🥧',c:['#ffe7a3','#e0a43a'],n:{en:'Egg tarts (box of 6)',zh:'蛋挞（6 个装）',ms:'Tart telur (kotak 6)'},d:{en:'Flaky crust, silky custard, baked every morning.',zh:'酥皮配滑嫩蛋浆，每天早上新鲜出炉。',ms:'Kulit rangup, kastard lembut, dibakar setiap pagi.'}},
 {id:'croissant',cat:'pastries',price:7.5,e:'🥐',c:['#f9dfb6','#cf9452'],n:{en:'Butter croissant',zh:'牛油可颂',ms:'Croissant mentega'},d:{en:'French butter, 27 layers.',zh:'法国牛油，27 层酥皮。',ms:'Mentega Perancis, 27 lapisan.'}},
 {id:'sourdough',cat:'bread',price:16,e:'🍞',c:['#ecd2ad','#a8703d'],n:{en:'Sourdough loaf',zh:'酸种面包',ms:'Roti sourdough'},d:{en:'48-hour ferment, crackly crust.',zh:'48 小时发酵，外皮香脆。',ms:'Penapaian 48 jam, kerak rangup.'}},
 {id:'kaya',cat:'bread',price:12,e:'🥪',c:['#e6f0c9','#a5b85a'],n:{en:'Kaya butter toast set',zh:'咖椰牛油吐司套餐',ms:'Set roti bakar kaya mentega'},d:{en:'House kaya, cold butter, two soft-boiled eggs.',zh:'自制咖椰、冷牛油，配两颗半熟蛋。',ms:'Kaya buatan sendiri, mentega sejuk, dua biji telur separuh masak.'}},
 {id:'pineapple',cat:'cny',price:45,e:'🍍',c:['#ffd98a','#e08a2a'],n:{en:'Pineapple tarts (jar of 40)',zh:'黄梨挞（40 粒装）',ms:'Tart nanas (balang 40)'},d:{en:'Melt-in-the-mouth pastry, slow-cooked jam.',zh:'入口即化的酥皮，慢火熬的黄梨酱。',ms:'Pastri cair di mulut, jem dimasak perlahan.'}},
 {id:'bangkit',cat:'cny',price:32,e:'🌸',c:['#fde3e3','#e7a1a1'],n:{en:'Kuih bangkit (jar)',zh:'番婆饼（罐装）',ms:'Kuih bangkit (balang)'},d:{en:'Coconut milk cookies that melt on your tongue.',zh:'椰浆饼干，入口即化。',ms:'Biskut santan yang cair di lidah.'}},
 {id:'giftbox',cat:'cny',price:128,e:'🎁',c:['#f6b3a5','#c8432f'],n:{en:'CNY gift box',zh:'新年礼盒',ms:'Kotak hadiah Tahun Baru Cina'},d:{en:'Pineapple tarts, kuih bangkit and love letters in a red box.',zh:'黄梨挞、番婆饼和蛋卷，装在红色礼盒里。',ms:'Tart nanas, kuih bangkit dan kuih kapit dalam kotak merah.'}}
];
const rm=n=>'RM '+(Number.isInteger(n)?n:n.toFixed(2));
const tile=(p,pro)=>`<div class="ph${pro?' pro':''}" style="--c1:${p.c[0]};--c2:${p.c[1]}" role="img" aria-label="${escH(p.n.en)}">${p.e}</div>`;

let DEMO_L=new URLSearchParams(location.search).get('lang')||'en';if(!BAR[DEMO_L])DEMO_L='en';
function demoBar(tier){
  const b=BAR[DEMO_L],t=TIERS[tier];
  const price=DEMO_L==='zh'?PRICE_ZH[tier]:DEMO_L==='ms'?PRICE_MS[tier]:t.price;
  let el=document.querySelector('.demo-bar');
  if(!el){el=document.createElement('div');el.className='demo-bar';el.setAttribute('role','note');document.body.prepend(el)}
  el.innerHTML=`<b>${b.tag}</b><span>${escH(b.txt(t.name,price))}</span><a href="/demo/">← ${b.cmp}</a><a class="get" href="${hvWa(b.hello(t.name))}" target="_blank" rel="noopener">${b.get}</a>`;
}
/* Show what the shop's WhatsApp message would be, instead of messaging a shop that doesn't exist */
function demoWA(tier,msg){
  const b=BAR[DEMO_L];
  let m=document.querySelector('.wa-modal');
  if(!m){m=document.createElement('div');m.className='wa-modal';m.addEventListener('click',e=>{if(e.target===m||e.target.dataset.close!=null)m.classList.remove('open')});document.addEventListener('keydown',e=>{if(e.key==='Escape')m.classList.remove('open')});document.body.append(m)}
  m.innerHTML=`<div class="wa-card" role="dialog" aria-modal="true" aria-labelledby="waH"><h3 id="waH">💬 ${b.waH}</h3><p style="margin:0;color:#444">${b.waP}</p><div class="wa-bubble">${escH(msg)}</div><div class="row"><a class="btn" href="${hvWa(b.hello(TIERS[tier].name))}" target="_blank" rel="noopener">${b.want}</a><button class="btn ghost" data-close>${b.close}</button></div><small>${b.waS}</small></div>`;
  m.classList.add('open');m.querySelector('[data-close]').focus();
}
/* Simple page router so each "page" has its own address (#menu, #about ...) */
function router(onShow){
  const go=()=>{
    const id=(location.hash||'#home').slice(1);
    const pages=[...document.querySelectorAll('[data-page]')];
    const pg=pages.find(p=>p.dataset.page===id)||pages[0];
    pages.forEach(p=>p.hidden=p!==pg);
    document.querySelectorAll('[data-nav]').forEach(a=>a.setAttribute('aria-current',a.dataset.nav===pg.dataset.page?'page':'false'));
    window.scrollTo(0,0);onShow&&onShow(pg.dataset.page);
  };
  addEventListener('hashchange',go);go();
}
function applyT(T){
  const t=T[DEMO_L];
  document.documentElement.lang=DEMO_L==='zh'?'zh-Hans':DEMO_L;
  document.querySelectorAll('[data-t]').forEach(e=>{const v=t[e.dataset.t];if(v!=null)e.textContent=v});
  document.querySelectorAll('[data-tp]').forEach(e=>{const v=t[e.dataset.tp];if(v!=null)e.placeholder=v});
  document.querySelectorAll('.lang-sw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===DEMO_L));
}
