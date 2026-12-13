const copy = {
  en: { name:"Mohamed Omar Mohsen", shortName:"Mohamed Mohsen", workNav:"Work", aboutNav:"About", contactNav:"Contact", job:"Graphic Designer", first:"Mohamed", rest:"Omar Mohsen", making:"Inside the design", finish:"Finish", lead:"I design social campaigns for brands and creative teams, from the first visual idea to the final series.", explore:"Explore my work", workTitle:"Selected work", aboutTitle:"Behind the work", bio:"I’m Mohamed Omar Mohsen, a graphic designer working across healthcare, property, hospitality and media. I enjoy finding the image that makes an idea click, then building a whole campaign around it.", years:"Years in design", projects:"Projects", designs:"Designs", contactTitle:"Let’s work together.", contactText:"Have a project in mind or a role on your creative team?", message:"Message on WhatsApp", top:"Back to top", skip:"Skip to work", all:"All work", health:"Health & beauty", property:"Property", services:"Services", collections:"collections", collection:"collection", series:"Social campaign", prev:"Previous", next:"Next", close:"Close gallery", filter:"Filter collections", note:"Hi Mohamed, I saw your portfolio and would love to discuss working together.", language:"Switch to Arabic" },
  ar: { name:"محمد عمر محسن", shortName:"محمد محسن", workNav:"الأعمال", aboutNav:"عني", contactNav:"تواصل", job:"مصمم جرافيك", first:"محمد", rest:"عمر محسن", making:"مراحل التصميم", finish:"اللمسات", lead:"أصمّم حملات سوشيال ميديا للعلامات التجارية والفرق الإبداعية، من أول فكرة بصرية لآخر تصميم في الحملة.", explore:"تصفّح أعمالي", workTitle:"أعمال مختارة", aboutTitle:"وراء التصاميم", bio:"أنا محمد عمر محسن، مصمم جرافيك. اشتغلت على حملات في مجالات الصحة والعقارات والضيافة والإنتاج الإعلامي. أكثر ما أستمتع به هو إيجاد صورة توصل الفكرة، ثم بناء سلسلة كاملة حولها.", years:"سنوات في التصميم", projects:"مشروعًا", designs:"تصميم", contactTitle:"نشتغل مع بعض؟", contactText:"عندك مشروع في بالك أو فرصة ضمن فريقك الإبداعي؟", message:"راسلني على واتساب", top:"العودة للأعلى", skip:"انتقل إلى الأعمال", all:"كل الأعمال", health:"الصحة والجمال", property:"العقارات", services:"الخدمات", collections:"مجموعات", collection:"مجموعة", series:"حملة سوشيال ميديا", prev:"السابق", next:"التالي", close:"إغلاق المعرض", filter:"تصفية المجموعات", note:"أهلًا محمد، شفت أعمالك وحابب نتكلم عن فرصة شغل مع بعض.", language:"Switch to English" }
};
const sets = [
  { group:"health", en:"Pearl & blush", ar:"لؤلؤ ووردي", sub:["Beauty & dental care","التجميل والعناية بالأسنان"], color:"#d8a5ae", pics:[3,0,8,1], alts:[["A luminous tooth inside a blue pearl shell","سنّ مضيء داخل صدفة زرقاء"],["A rose-toned dental aligner composition","تقويم شفاف بين أوراق الورد"],["A mauve portrait framed by a ring of light","بورتريه بنفسجي داخل حلقة ضوئية"],["A woman reading a pink brochure","امرأة تقرأ كتيّبًا ورديًا"]] },
  { group:"services", en:"Media in motion", ar:"الإعلام في حركة", sub:["Media production","الإنتاج الإعلامي"], color:"#38526e", pics:[59,56,55,58], alts:[["A pressure gauge above a crowd","مؤشر ضغط فوق حشد"],["A glowing blue stopwatch","ساعة توقيت زرقاء مضيئة"],["A camera in a lit recording setup","كاميرا وسط إضاءة الاستوديو"],["Hands exchanging a video camera","يدان تتبادلان كاميرا تصوير"]] },
  { group:"property", en:"A place to belong", ar:"مساحة تنتمي إليها", sub:["Real estate","العقارات"], color:"#bca680", pics:[50,52,49,53], alts:[["A home placed on a layered architectural model","منزل فوق مجسّم معماري متعدد الطبقات"],["Hands forming a heart over a home","يدان ترسمان قلبًا فوق منزل"],["A home protected by a shield","منزل يحميه درع"],["A house beneath a golden tree","منزل تحت شجرة ذهبية"]] },
  { group:"health", en:"A brighter smile", ar:"ابتسامة أشرق", sub:["Dental care","طب الأسنان"], color:"#96bdd5", pics:[25,13,27,23], alts:[["A small figure polishing a giant tooth","شخصية صغيرة تلمّع سنًا عملاقًا"],["A tooth surrounded by a swirl of water","سنّ محاط بدوامة مياه"],["A smiling tooth on a velvet cushion","سنّ مبتسم على وسادة مخملية"],["A smiling child behind a dental model","طفل يبتسم خلف نموذج للأسنان"]] },
  { group:"services", en:"The pilgrimage series", ar:"رحلة الحج", sub:["Pilgrimage & hospitality","الحج والضيافة"], color:"#a78b62", pics:[43,45,41,44], alts:[["Pilgrims beside the Kaaba","حجاج بجوار الكعبة"],["Warmly lit hotel accommodation","غرفة فندقية بإضاءة دافئة"],["A golden anniversary composition","تكوين ذهبي للاحتفاء بسنوات الخبرة"],["A gold seal on a stack of documents","ختم ذهبي فوق مستندات"]] },
  { group:"health", en:"Steps forward", ar:"خطوات للأمام", sub:["Rehabilitation","التأهيل"], color:"#446882", pics:[38,37,39,40], alts:[["A father and child against a blue backdrop","أب وطفل أمام خلفية زرقاء"],["An illuminated arch frames a family","قوس مضيء يحيط بعائلة"],["A healthcare location on a digital map","موقع مركز تأهيل على خريطة رقمية"],["A father lifting his smiling child","أب يرفع طفله المبتسم"]] },
  { group:"health", en:"Soft focus", ar:"ملامح ناعمة", sub:["Beauty & skincare","التجميل والعناية بالبشرة"], color:"#c8ad98", pics:[35,18,32,33], alts:[["A skincare portrait surrounded by satin","بورتريه للعناية بالبشرة محاط بالساتان"],["A beauty portrait in soft pink light","بورتريه تجميلي بإضاءة وردية"],["A haircare mirror composition","تكوين بصري للعناية بالشعر أمام مرآة"],["A close-up aesthetic treatment portrait","لقطة مقرّبة لجلسة تجميل"]] }
];
const $ = id => document.getElementById(id);
const words = () => copy[language];
const artwork = id => "assets/art-" + String(id).padStart(2,"0") + ".webp";
let language = "en", filter = "all", active = null, slide = 0, touch = null;
try { if (localStorage.getItem("portfolio-language") === "ar") language = "ar"; } catch {}
function makeButton(text, action) {
  const b = document.createElement("button"); b.type="button"; b.textContent=text; b.addEventListener("click",action); return b;
}
const extraArt = [[0,2,"Gold diagnostic vial","أنبوب فحص ذهبي"],[0,6,"Orchid in bloom","زهرة أوركيد متفتحة"],[0,7,"Microscopic study","تكوين مستوحى من الخلية"],[0,9,"Ultrasound portrait","جلسة تصوير بالموجات الصوتية"],[1,47,"Light over the stadium","حلقة ضوء فوق المدرجات"],[1,48,"A campaign inside a globe","حملة داخل كرة زجاجية"],[1,57,"Makkah through the lens","مكة من خلال العدسة"],[2,51,"A property in miniature","مجسّم عقاري مصغّر"],[3,11,"A digital dental appointment","موعد الأسنان الرقمي"],[3,12,"Apple smile","ابتسامة مع تفاحة"],[3,15,"Shield of protection","درع الحماية"],[3,16,"Time for a checkup","الساعة الرملية"],[3,22,"A family visit","زيارة عائلية"],[3,28,"A jewel-box smile","ابتسامة في علبة مجوهرات"],[3,31,"Resting tooth","سنّ يستريح"],[4,42,"The pilgrimage route","خريطة رحلة الحج"],[4,46,"Pilgrimage by road","أسطول الحافلات"],[6,10,"The first consultation","الاستشارة الأولى"],[6,19,"Time to recover","وقت التعافي"],[6,21,"Bridal beauty","إطلالة العروس"],[6,34,"A skincare session","جلسة عناية بالبشرة"],[6,36,"Around the clock","على مدار الساعة"]];
for (const [collection,id,en,ar] of extraArt) {
  sets[collection].pics.push(id);
  sets[collection].alts.push([en,ar]);
}
sets[1].group="media"; sets[4].group="travel"; sets[6].group="beauty";
sets[0].sub=["Clinic campaigns","حملات العيادات"];
Object.assign(copy.en,{
  workTitle:"Poster archive", aboutTitle:"Meet Mohamed",years:"Years of experience",designs:"Designs",media:"Media",travel:"Hospitality",beauty:"Beauty",
  featured:"Featured campaigns",moreArt:"More designs",complete:"Full poster",background:"Canvas",colour:"Colour",object:"Subject",type:"Type",scrollCue:"Scroll to create",focusTitle:"Pearl & blush",
  processNav:"Process",watch:"Watch the process",shuffle:"Shuffle",social:"In the feed",samples:"Social mockups · Simulated likes",likes:"likes",likeAction:"Like this mockup",layers:"Layers",making:"Design in motion",
  lead:"I create visual campaigns for brands and creative teams."
});
Object.assign(copy.ar,{
  workTitle:"أرشيف التصاميم",aboutTitle:"عن المصمّم",years:"سنوات خبرة",projects:"مشروعًا",designs:"تصميم",media:"الإعلام",travel:"الضيافة",beauty:"الجمال",
  featured:"حملات مختارة",moreArt:"تصاميم أكثر",complete:"التصميم كاملًا",background:"الخلفية",colour:"الألوان",object:"العنصر",type:"الكتابة",scrollCue:"مرّر لتبني التصميم",focusTitle:"لؤلؤ ووردي",
  processNav:"المراحل",watch:"شاهد مراحل التصميم",shuffle:"تغيير",social:"على السوشيال",samples:"نماذج عرض بإعجابات افتراضية",likes:"إعجابًا",likeAction:"أعجبني هذا النموذج",layers:"الطبقات",making:"من الفكرة للتصميم",
  lead:"أصمّم حملات بصرية للعلامات التجارية والفرق الإبداعية."
});
const premiere=3, pieces=new Map();
for(const set of sets)set.pics.forEach((id,index)=>pieces.set(id,{id,set,index}));
const shuffle=list=>{
  const out=[...list];
  for(let i=out.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];
  }
  return out;
};
// Choose one image per sector, avoiding the previous selection even on reload.
function pickHighlights(previous){
  if(!previous){
    try{previous=JSON.parse(localStorage.getItem("mo-last-campaigns"));}catch{}
  }
  if(!Array.isArray(previous))previous=[];
  if(previous.length!==4)previous=[];
  const sectors=shuffle(new Set(sets.map(s=>s.group))).slice(0,4);
  const ids=sectors.map(group=>shuffle(sets.filter(s=>s.group===group)
    .flatMap(s=>s.pics).filter(id=>id!==premiere&&!previous.includes(id)))[0]);
  try{localStorage.setItem("mo-last-campaigns",JSON.stringify(ids));}catch{}
  return ids;
}
let highlights=pickHighlights(),visibleLimit=16;
function viewArt(id){
  const p=pieces.get(id);active=p.set;slide=p.index;renderSlide();
  $("viewer").showModal();$("close").focus();
}
function posterTile(id,featured=false){
  const p=pieces.get(id), locale=language==="en"?0:1;
  const card=makeButton("",()=>viewArt(id));
  card.className=featured?"art-tile featured-tile":"art-tile";
  card.setAttribute("aria-haspopup","dialog");
  card.setAttribute("aria-label",p.set.sub[locale]+" · "+p.set.alts[p.index][locale]);
  card.style.setProperty("--mat",p.set.color);
  const im=new Image();im.alt=p.set.alts[p.index][locale];im.loading=featured?"eager":"lazy";
  im.decoding="async";im.width=800;im.height=1000;im.src=artwork(id);
  const cue=document.createElement("i");cue.className="open-cue";cue.setAttribute("aria-hidden","true");
  cue.innerHTML='<svg viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></svg>';
  card.append(im,cue);tileObserver.observe(card);
  return card;
}
const tileObserver=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    entry.target.classList.add("seen");tileObserver.unobserve(entry.target);
  }
},{threshold:.08});
function renderFeatured(){
  $("featured-grid").replaceChildren(...highlights.map(id=>posterTile(id,true)));
}
function renderProjects(){
  const list=sets.filter(s=>filter==="all"||s.group===filter);
  const perCollection=list.map(set=>set.pics.filter(id=>filter!=="all"||(!highlights.includes(id)&&id!==premiere)));
  const ordered=[];
  for(let i=0;i<Math.max(...perCollection.map(ids=>ids.length));i++)for(const ids of perCollection)if(i<ids.length)ordered.push(ids[i]);
  const grid=$("projects");
  for(const old of grid.children)tileObserver.unobserve(old);
  grid.replaceChildren(...ordered.slice(0,visibleLimit).map(id=>posterTile(id)));
  $("work-count").textContent=language==="ar"?ordered.length+" تصميمًا":ordered.length+" posters";
  const more=$("more-art");more.hidden=visibleLimit>=ordered.length;
  more.onclick=()=>{
    const first=visibleLimit;visibleLimit+=16;
    grid.append(...ordered.slice(first,visibleLimit).map(id=>posterTile(id)));
    more.hidden=visibleLimit>=ordered.length;grid.children[first]?.focus({preventScroll:true});
  };
}
document.querySelector(".finish-preview").onclick=()=>viewArt(premiere);
$("refresh-art").onclick=()=>{
  tileObserver.disconnect();highlights=pickHighlights(highlights);
  renderFeatured();renderProjects();resetFeed();
};
for(const grid of [$("featured-grid"),$("projects")]){
  grid.addEventListener("pointermove",e=>{
    const card=e.target.closest(".art-tile");
    if(!card||e.pointerType==="touch"||!fullMotion())return;
    const r=card.getBoundingClientRect();
    card.style.setProperty("--mx",Math.min(r.width-25,Math.max(25,e.clientX-r.left))+"px");
    card.style.setProperty("--my",Math.min(r.height-25,Math.max(25,e.clientY-r.top))+"px");
  });
}

const fullMotion=()=>document.documentElement.classList.contains("studio-motion-on");
const paused=()=>document.documentElement.classList.contains("studio-paused");
const feed=document.querySelector(".feed-posts"),social=$("social");

let mockIds=[],centerPost=1,feedVisible=false;
const liked=new Set();
const posts=Array.from({length:3},(_,i)=>{
  const article=document.createElement("article");article.className="mock";
  article.innerHTML=`
    <div class="mock-head"><b>MM</b><strong>Mohamed Mohsen</strong><i>•••</i></div>
    <button type="button" class="mock-art" aria-haspopup="dialog"><img alt="" width="800" height="1000" loading="lazy"></button>
    <div class="mock-actions">
      <button class="mock-heart" type="button" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#heart-mark"/></svg></button>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 18a9.5 9.5 0 1 0-4 3l6 1Z"/></svg>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h20l-9 18-3-10Zm8 8L22 3"/></svg>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v18l-7-5-7 5Z"/></svg>
    </div>
    <div class="likes"><bdi dir="ltr">0</bdi> <span></span></div>`;
  const find=sel=>article.querySelector(sel);
  const post={article,image:find("img"),heart:find(".mock-heart"),counter:find("bdi"),label:find(".likes span"),amount:0};
  find(".mock-art").onclick=()=>viewArt(mockIds[i]);
  post.heart.onclick=()=>{
    const id=mockIds[i];
    if(liked.has(id))liked.delete(id);else liked.add(id);
    updateLikes(post,i);
    if(fullMotion()&&liked.has(id))post.heart.animate([{transform:"scale(1)"},{transform:"scale(1.4)"},{transform:"scale(1)"}],{duration:320});
  };
  feed.append(article);return post;
});
function updateLikes(post,i){
  const on=liked.has(mockIds[i]);post.heart.setAttribute("aria-pressed",String(on));
  post.counter.textContent=(post.amount+Number(on)).toLocaleString("en-US");
}
function positionFeed(offset=0){
  centerPost=(centerPost+offset+3)%3;
  posts.forEach(({article},i)=>article.dataset.slot=["center","right","left"][(i-centerPost+3)%3]);
}
function localizeFeed(){
  $("refresh-art").setAttribute("aria-label",words().shuffle);
  $("social-prev").setAttribute("aria-label",language==="ar"?"المنشور السابق":"Previous post");
  $("social-next").setAttribute("aria-label",language==="ar"?"المنشور التالي":"Next post");
  posts.forEach((post,i)=>{
    const item=pieces.get(mockIds[i]);
    post.image.alt=item.set.alts[item.index][language==="en"?0:1];
    post.label.textContent=words().likes;
    post.heart.setAttribute("aria-label",words().likeAction);
  });
}
$("social-prev").onclick=()=>positionFeed(language==="ar"?1:-1);
$("social-next").onclick=()=>positionFeed(language==="ar"?-1:1);
let finger=null;
feed.addEventListener("touchstart",e=>{finger=e.touches[0];},{passive:true});
feed.addEventListener("touchend",e=>{
  if(!finger)return;const dx=e.changedTouches[0].clientX-finger.clientX,dy=e.changedTouches[0].clientY-finger.clientY;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))positionFeed(dx<0?1:-1);
  finger=null;
},{passive:true});
function resetFeed(){
  const options=shuffle(sets);
  mockIds=options.slice(0,3).map(set=>shuffle(set.pics.filter(id=>!highlights.includes(id)&&id!==premiere))[0]);
  posts.forEach((post,i)=>{
    post.image.src=artwork(mockIds[i]);post.amount=0;updateLikes(post,i);
  });
  localizeFeed();positionFeed();
  if(feedVisible)runLikes();else social.classList.remove("counting");
}
// These counters are local to the mockups, with no social account connection.
const numbers=[...document.querySelectorAll(".metric b")], values=[3,55,1000];
let statsVisible=false,statFrame=0,likeFrame=0;
function runStats(){
  cancelAnimationFrame(statFrame);
  const start=performance.now(),duration=paused()?0:fullMotion()?1670:550;
  function tick(now){
    const t=duration?Math.min(1,Math.max(0,(now-start)/duration)):1;
    numbers.forEach((el,i)=>{
      const f=Math.min(1,t*(1.26-i*.13));
      const n=i===0?Math.min(3,1+Math.floor(3*f)):Math.round(values[i]*(1-(1-f)**3));
      el.textContent=n.toLocaleString("en-US");
    });
    if(t<1)statFrame=requestAnimationFrame(tick);
  }
  tick(start);
}
function runLikes(){
  cancelAnimationFrame(likeFrame);
  const start=performance.now(),duration=paused()?0:fullMotion()?2450:720;
  social.classList.toggle("counting",!paused());
  function tick(now){
    let done=true;
    posts.forEach((post,i)=>{
      const t=duration?Math.min(1,Math.max(0,(now-start-(i===centerPost?0:duration*.1))/duration)):1;
      if(t<1)done=false;
      post.amount=Math.round((1240+mockIds[i]*43)*(1-(1-t)**2));
      updateLikes(post,i);
    });
    if(!done)likeFrame=requestAnimationFrame(tick);
  }
  tick(start);
}
const band=document.querySelector(".stat-band");
const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries){
    const visible=entry.isIntersecting&&entry.intersectionRatio>=.18;
    if(entry.target===band){
      if(visible&&!statsVisible)runStats();
      statsVisible=visible;band.classList.toggle("is-here",visible);
      if(!visible){
        cancelAnimationFrame(statFrame);
        numbers.forEach((el,i)=>el.textContent=values[i].toLocaleString("en-US"));
      }
    }else{
      if(visible&&!feedVisible)runLikes();
      feedVisible=visible;
      if(!visible){
        cancelAnimationFrame(likeFrame);social.classList.remove("counting");
        posts.forEach((post,i)=>{post.amount=1240+mockIds[i]*43;updateLikes(post,i);});
      }
    }
  }
},{threshold:[0,.18]});
resetFeed();reveal.observe(band);
const likeLine=document.createElement("i");likeLine.className="like-line";likeLine.setAttribute("aria-hidden","true");
feed.append(likeLine);reveal.observe(likeLine);
document.addEventListener("motionchange",()=>{
  if(statsVisible)runStats();
  if(feedVisible)runLikes();
});
function renderFilters(){
  $("filters").replaceChildren();
  for(const key of ["all","health","beauty","property","media","travel"]){
    const b=makeButton(words()[key],()=>{
      filter=key;visibleLimit=16; for(const child of $("filters").children)child.setAttribute("aria-pressed",String(child===b));renderProjects();
    });
    b.setAttribute("aria-pressed",String(key===filter));$("filters").append(b);
  }
}
function renderSlide(){
  const locale=language==="en"?0:1;
  $("viewer-title").textContent=active[language];$("viewer-sector").textContent=active.sub[locale];
  $("large-art").alt=active.alts[slide][locale];$("large-art").src=artwork(active.pics[slide]);
  $("position").textContent=(slide+1)+" / "+active.pics.length;
}
function moveSlide(offset){slide=(slide+offset+active.pics.length)%active.pics.length;renderSlide();}
$("prev").onclick=()=>moveSlide(-1);$("next").onclick=()=>moveSlide(1);$("close").onclick=()=>$("viewer").close();
$("viewer").addEventListener("click",event=>{if(event.target===$("viewer"))$("viewer").close();});
$("viewer").addEventListener("keydown",event=>{
  if(["ArrowLeft","ArrowRight"].includes(event.key)){event.preventDefault();moveSlide((event.key==="ArrowRight"?1:-1)*(language==="en"?1:-1));}
});
$("large-art").addEventListener("touchstart",e=>{touch=[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});
$("large-art").addEventListener("touchend",e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))moveSlide((dx<0?1:-1)*(language==="en"?1:-1));touch=null;},{passive:true});
function setLanguage(){
  document.documentElement.lang=language;document.documentElement.dir=language==="en"?"ltr":"rtl";
  document.querySelectorAll("[data-k]").forEach(el=>el.textContent=words()[el.dataset.k]);
  document.title=words().name+" — "+(language==="en"?"Graphic Designer":"مصمم جرافيك");
  const toggle=$("language");toggle.lang=language==="en"?"ar":"en";toggle.textContent=language==="en"?"العربية":"English";toggle.setAttribute("aria-label",language==="en"?"التبديل إلى العربية":"Switch to English");
  $("prev").textContent=words().prev;$("next").textContent=words().next;$("close").setAttribute("aria-label",words().close);
  $("filters").setAttribute("aria-label",words().filter);document.querySelector(".photo img").alt=words().name;
  $("whatsapp").href="https://wa.me/201097213809?text="+encodeURIComponent(words().note);
  tileObserver.disconnect();renderFilters();renderFeatured();renderProjects();localizeFeed();
}
$("language").onclick=()=>{language=language==="en"?"ar":"en";try{localStorage.setItem("portfolio-language",language);}catch{}setLanguage();};
setLanguage();
const wire=document.querySelector(".wire");
function drawCurve(){wire.style.setProperty("--draw",Math.max(0,105-window.scrollY*.65));}
drawCurve();window.addEventListener("scroll",drawCurve,{passive:true});
