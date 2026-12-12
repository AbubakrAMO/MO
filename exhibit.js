/* Scroll, the five tool shortcuts, and playback share one reversible timeline. */
(() => {
  const root=document.documentElement, header=document.querySelector("header");
  const scene=document.querySelector(".poster-process"), get=s=>scene.querySelector(s);
  const pin=get(".process-pin"), sheet=get(".artboard"), print=get(".master-print");
  const tools=[...scene.querySelectorAll("[data-tool]")], steps=[...scene.querySelectorAll("[data-step]")];
  const inks=[...scene.querySelectorAll(".ink-set i")], mouse=get(".art-cursor");
  const trace=get(".pen-trace"), path=get(".outline"), length=path.getTotalLength();
  const bounds=get(".transform-box"), caret=get(".caret"), player=get(".play-build");
  const limits=[0,.14,.33,.62,.88,1], stops=[.105,.252,.506,.826,1];
  const clamp=n=>Math.min(1,Math.max(0,n)), part=(p,a,b)=>clamp((p-a)/(b-a));
  const ease=t=>t*t*(3-2*t);
  const lerp=(a,b,t)=>a+(b-a)*t;
  const percent=n=>(n*100).toFixed(3)+"%";
  const prop=(name,value)=>sheet.style.setProperty("--"+name,value);
  let start=0,run=1,frame=0,active=-1,prev=-1,buttons=[],samples=[];
  let playing=false,playFrame=0,lastTarget=0;
  const knots=Array.from({length:17},(_,i)=>{
    const p=path.getPointAtLength(i*length/17), node=document.createElementNS("http://www.w3.org/2000/svg","rect");
    node.setAttribute("x",p.x-4);node.setAttribute("y",p.y-4);
    node.setAttribute("width","8");node.setAttribute("height","8");
    get(".knots").append(node);
    return node;
  });
  path.style.strokeDasharray=String(length);
  const along=t=>{
    const p=path.getPointAtLength(length*t);
    return [p.x/560,p.y/700];
  };
  const origin=along(0);
  function measure(){
    const nav=header.offsetHeight;
    root.style.setProperty("--nav-height",nav+"px");
    const space=innerHeight-nav-pin.offsetHeight;
    const top=nav+(space>0?space*.5:space);
    pin.style.top=top+"px";
    scene.style.scrollMarginTop=Math.max(0,top-nav)+"px";
    start=window.scrollY+scene.getBoundingClientRect().top-top;
    run=Math.max(1,scene.offsetHeight-pin.offsetHeight);
    const r=sheet.getBoundingClientRect();
    const center=el=>{
      const b=el.getBoundingClientRect();
      return [(b.left+b.width/2-r.left)/r.width,(b.top+b.height/2-r.top)/r.height];
    };
    buttons=tools.map(center);samples=inks.map(center);
    prev=-1;schedule();
  }
  function playLabel(){
    const ar=root.lang==="ar";
    const labels=ar?["تشغيل","إيقاف","إعادة"]:["Play","Pause","Replay"];
    player.querySelector("span").textContent=labels[playing?1:prev>=.99?2:0];
    player.querySelector("use").setAttribute("href",playing?"#pause-symbol":"#play-symbol");
    player.setAttribute("aria-pressed",String(playing));
  }
  // End points of the connected letters and elongations of the original
  // Arabic lettering, measured in the source poster's 1080 px coordinate space.
  const heading=[824,785,764,742,718,689,650,604,565,526,493,465,427,403,368,328,297,266];
  const subline=[824,794,767,743,711,678,651,612,572,548,512,486,461,427,390,350,313,265];
  const letter=(range,t)=>range[Math.floor(t*(range.length-1)+.0001)]/1080;
  function render(p){
    const segment=(a,b)=>part(p,a,b);
    const current=limits.findLastIndex(n=>n<=p && n<1);
    if(current!==active){
      active=current;
      steps.forEach((el,i)=>{
        for(const item of [el,tools[i]])item.setAttribute("aria-pressed",String(i===active));
      });
    }
    steps.forEach((el,i)=>el.style.setProperty("--filled",Math.max(i===current ? .08 : 0,segment(limits[i],limits[i+1]))));
    const colour=segment(.205,.34), draw=segment(.388,.532), placed=ease(segment(.465,.562));
    prop("paper",.66+.34*segment(.045,.14));
    prop("saturation",.12+.88*colour);
    prop("wash",Math.sin(Math.PI*colour)*.76);
    prop("object",.14*segment(.372,.402)+.86*placed);
    prop("drift",percent((1-placed)*.025));prop("scale",.96+.04*placed);
    prop("logo",segment(.577,.62));prop("glow",Math.sin(Math.PI*segment(.90,.981)));
    prop("footer",segment(.919,.961));prop("finish",segment(.958,.989));
    trace.style.opacity=segment(.373,.39)*(1-segment(.536,.565));
    path.style.strokeDashoffset=length*(1-draw);
    knots.forEach((el,i)=>el.style.opacity=i/knots.length<=draw?1:0);
    bounds.style.opacity=segment(.541,.559)*(1-segment(.594,.615));
    const h=letter(heading,segment(.685,.765)), sub=letter(subline,segment(.785,.866));
    prop("head",percent(h));prop("sub",percent(sub));
    const typing=p>=.674 && p<.88, rowTwo=p>=.776;
    caret.style.display=typing?"block":"none";
    if(typing){
      caret.style.left=percent(rowTwo?sub:h);
      caret.style.top=rowTwo?"84.5%":"76.2%";caret.style.height=rowTwo?"4.2%":"6%";
    }

    // Move the cursor in sheet-relative coordinates, including the two
    // outside rails. The pen tip follows the same SVG path as the ink.
    const keys=[
      [0,[.24,.56]],[.036,buttons[0]],[.05,buttons[0]],[.115,[.80,.20]],
      [.15,buttons[1]],[.16,buttons[1]],[.202,samples[1]],[.218,samples[1]],
      [.25,samples[2]],[.262,samples[2]],[.302,[.43,.51]],
      [.342,buttons[2]],[.354,buttons[2]],[.388,origin],[.532,origin],
      [.57,[.794,.737]],[.585,[.794,.737]],[.616,[.51,.085]],
      [.643,buttons[3]],[.65,buttons[3]],[.677,[.766,.792]],
      [.878,[.244,.873]],[.902,buttons[4]],[.91,buttons[4]],[.944,[.467,.51]],[1,[.91,.93]]
    ];
    const end=keys.findIndex(([time],i)=>i>0 && time>=p);
    const [a,from]=keys[end-1],[b,to]=keys[end], t=ease(segment(a,b));
    const [x,y]=draw>0&&draw<1?along(draw):from.map((n,i)=>lerp(n,to[i],t));
    mouse.style.left=percent(x);mouse.style.top=percent(y);
    mouse.classList.toggle("drawing",p>.369&&p<.547);
    mouse.style.opacity=(1-segment(.666,.68)+segment(.873,.886))*(1-segment(.95,.985));
    const clicks=[.036,.15,.202,.25,.342,.57,.643,.902,.944];
    const ripple=clamp((p-clicks.findLast(n=>p>=n))/.024)||0;
    mouse.style.setProperty("--ring",ripple*1.6);
    mouse.style.setProperty("--ripple",ripple?1-ripple:0);
    inks.forEach((el,i)=>el.classList.toggle("selected",i===(p<.202?-1:p<.25?1:p<.39?2:p<.62?3:p<.88?4:-1)));
  }
  function update(){
    frame=0;
    header.classList.toggle("scrolled",scrollY>14);
    if(playing && Math.abs(scrollY-lastTarget)>3)stop();
    const p=clamp((scrollY-start)/run);
    if(prev===p)return;
    const changed=prev<0||(prev>=.99)!==(p>=.99);
    prev=p;render(p);if(changed)playLabel();
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  function stop(){
    if(!playing)return;
    playing=false;cancelAnimationFrame(playFrame);playLabel();
  }
  function seek(p){
    lastTarget=Math.round(start+p*run);
    window.scrollTo({top:lastTarget,behavior:"instant"});
    schedule();
  }
  player.addEventListener("click",()=>{
    if(playing){stop();return;}
    measure();
    const here=clamp((scrollY-start)/run), initial=here>=.99?0:here;
    playing=true;playLabel();seek(initial);
    const epoch=performance.now();
    function advance(now){
      if(!playing)return;
      const p=clamp(initial+(now-epoch)/13200);seek(p);
      if(p>=1){stop();return;}
      playFrame=requestAnimationFrame(advance);
    }
    playFrame=requestAnimationFrame(advance);
  });
  for(const [i,step] of steps.entries())for(const el of [step,tools[i]]){
    el.addEventListener("click",()=>{stop();measure();seek(stops[i]);});
  }
  function translate(){
    print.setAttribute("aria-label",root.lang==="ar"?"مراحل تصميم إعلان ابتسامة مشرقة":"Pearl and blush dental poster, from canvas to final artwork");
    playLabel();measure();
  }
  const observer=new ResizeObserver(measure);
  [header,pin,document.querySelector(".hero"),sheet].forEach(el=>observer.observe(el));
  new MutationObserver(translate).observe(root,{attributes:true,attributeFilter:["lang"]});
  document.querySelector(".motion-toggle").addEventListener("click",stop);
  document.querySelector(".finish-preview").addEventListener("click",stop);
  for(const name of ["wheel","touchstart","pointerdown","keydown"]){
    window.addEventListener(name,e=>{if(!player.contains(e.target)||e.type==="wheel")stop();},{passive:true});
  }
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();});
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",measure,{passive:true});
  document.fonts?.ready.then(measure);
  translate();update();
})();
