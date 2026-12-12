const copy = {
  en: { name:"Mohamed Omar Mohsen", shortName:"Mohamed Mohsen", workNav:"Work", aboutNav:"About", contactNav:"Contact", graphic:"Graphic", designer:"Designer.", lead:"I design social campaigns for brands and creative teams, from the first visual idea to the final series.", explore:"Explore my work", workTitle:"Selected work", aboutTitle:"Behind the work", bio:"I’m Mohamed Omar Mohsen, a graphic designer working across healthcare, property, hospitality and media. I enjoy finding the image that makes an idea click, then building a whole campaign around it.", years:"Years in design", projects:"Projects", designs:"Designs", contactTitle:"Let’s work together.", contactText:"Have a project in mind or a role on your creative team?", message:"Message on WhatsApp", top:"Back to top", skip:"Skip to work", all:"All work", health:"Health & beauty", property:"Property", services:"Services", collections:"collections", collection:"collection", series:"Social campaign", prev:"Previous", next:"Next", close:"Close gallery", filter:"Filter collections", note:"Hi Mohamed, I saw your portfolio and would love to discuss working together.", language:"Switch to Arabic" },
  ar: { name:"محمد عمر محسن", shortName:"محمد محسن", workNav:"الأعمال", aboutNav:"عني", contactNav:"تواصل", graphic:"مصمم", designer:"جرافيك.", lead:"أصمّم حملات سوشيال ميديا للعلامات التجارية والفرق الإبداعية، من أول فكرة بصرية لآخر تصميم في الحملة.", explore:"تصفّح أعمالي", workTitle:"أعمال مختارة", aboutTitle:"وراء التصاميم", bio:"أنا محمد عمر محسن، مصمم جرافيك. اشتغلت على حملات في مجالات الصحة والعقارات والضيافة والإنتاج الإعلامي. أكثر ما أستمتع به هو إيجاد صورة توصل الفكرة، ثم بناء سلسلة كاملة حولها.", years:"سنوات في التصميم", projects:"مشروعًا", designs:"تصميم", contactTitle:"نشتغل مع بعض؟", contactText:"عندك مشروع في بالك أو فرصة ضمن فريقك الإبداعي؟", message:"راسلني على واتساب", top:"العودة للأعلى", skip:"انتقل إلى الأعمال", all:"كل الأعمال", health:"الصحة والجمال", property:"العقارات", services:"الخدمات", collections:"مجموعات", collection:"مجموعة", series:"حملة سوشيال ميديا", prev:"السابق", next:"التالي", close:"إغلاق المعرض", filter:"تصفية المجموعات", note:"أهلًا محمد، شفت أعمالك وحابب نتكلم عن فرصة شغل مع بعض.", language:"Switch to English" }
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
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const shine = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("glisten"); shine.unobserve(entry.target); }
}, {threshold:.35});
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
Object.assign(copy.en,{workTitle:"Poster archive",aboutTitle:"Meet Mohamed",years:"Years of experience",designs:"Designs delivered",media:"Media",travel:"Hospitality",beauty:"Beauty",featured:"Featured campaigns",moreArt:"Show more designs",complete:"View finished poster",background:"Ground",colour:"Colour",object:"Subject",type:"Type",scrollCue:"Scroll to build the poster",focusTitle:"Pearl & blush"});
Object.assign(copy.ar,{workTitle:"أرشيف التصاميم",aboutTitle:"محمد وراء التصميم",years:"سنوات خبرة",projects:"مشروعًا",designs:"تصميم",media:"الإعلام",travel:"الضيافة",beauty:"الجمال",featured:"حملات مختارة",moreArt:"عرض تصاميم أكثر",complete:"عرض التصميم النهائي",background:"الخلفية",colour:"اللون",object:"العنصر",type:"النص",scrollCue:"مرّر لترى مراحل التصميم",focusTitle:"لؤلؤ ووردي"});
const highlights=[50,59,43,38], premiere=3;
const pieces = new Map();
for(const set of sets) set.pics.forEach((id,index)=>pieces.set(id,{id,set,index}));
let visibleLimit=16;
function viewArt(id){const p=pieces.get(id);active=p.set;slide=p.index;renderSlide();$("viewer").showModal();$("close").focus();}
function posterTile(id,featured=false){
  const p=pieces.get(id), languageIndex=language==="en"?0:1;
  const card=makeButton("",()=>viewArt(id));
  card.className=featured?"art-tile featured-tile":"art-tile";
  card.setAttribute("aria-haspopup","dialog");card.style.setProperty("--mat",p.set.color);
  const mount=document.createElement("span"); mount.className="art-mount";
  const im=new Image();im.src=artwork(id);im.alt=p.set.alts[p.index][languageIndex];im.loading="lazy";im.decoding="async";im.width=800;im.height=1000;
  const shine=document.createElement("i");shine.className="sheet-glint";shine.setAttribute("aria-hidden","true");mount.append(im,shine);
  const caption=document.createElement("span");caption.className="glass-caption";
  const label=document.createElement("span");label.className="piece-label";
  const sector=document.createElement("small");sector.textContent=p.set.sub[languageIndex];
  const title=document.createElement("strong");title.textContent=featured?p.set[language]:p.set.alts[p.index][languageIndex];
  const icon=document.createElement("i");icon.textContent="+";icon.setAttribute("aria-hidden","true");label.append(sector,title);caption.append(label,icon);
  card.append(mount,caption);return card;
}
function renderProjects(){
  tileObserver.disconnect();
  const list=sets.filter(s=>filter==="all"||s.group===filter);
  const perCollection=list.map(set=>set.pics.filter(id=>filter!=="all"||(!highlights.includes(id)&&id!==premiere)));
  const ordered=[];
  for(let i=0;i<Math.max(...perCollection.map(ids=>ids.length));i++) for(const ids of perCollection) if(i<ids.length)ordered.push(ids[i]);
  const grid=$("projects");grid.replaceChildren(...ordered.slice(0,visibleLimit).map(id=>posterTile(id)));
  $("work-count").textContent=language==="ar"?ordered.length+" تصميمًا":ordered.length+" posters";
  const more=$("more-art");more.hidden=visibleLimit>=ordered.length;more.textContent=words().moreArt;
  more.onclick=()=>{const firstNew=visibleLimit;visibleLimit+=16;renderProjects();grid.children[firstNew]?.focus({preventScroll:true});};
  $("featured-grid").replaceChildren(...highlights.map(id=>posterTile(id,true)));
  document.querySelector(".finish-preview").onclick=()=>viewArt(premiere);
  document.querySelectorAll("[data-open-art]").forEach(x=>{const p=pieces.get(Number(x.dataset.openArt));x.setAttribute("aria-label",p.set.alts[p.index][language==="en"?0:1]);x.onclick=()=>viewArt(p.id);});
  document.querySelectorAll(".art-tile").forEach(card=>tileObserver.observe(card));
}
const tileObserver=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add("seen");tileObserver.unobserve(entry.target);}
},{threshold:.15});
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
function openGallery(set){active=set;slide=0;renderSlide();$("viewer").showModal();$("close").focus();}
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
  renderFilters();renderProjects();
}
$("language").onclick=()=>{language=language==="en"?"ar":"en";try{localStorage.setItem("portfolio-language",language);}catch{}setLanguage();};
setLanguage();
const wire=document.querySelector(".wire");
function drawCurve(){wire.style.setProperty("--draw",Math.max(0,105-window.scrollY*.65));}
drawCurve();window.addEventListener("scroll",drawCurve,{passive:true});
