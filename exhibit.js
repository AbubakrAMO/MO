/* The scroll distance is measured from the pinned artwork, so the final
   composition always lands before the next section on every screen. */
(() => {
  const hero=document.querySelector(".hero"), pin=document.querySelector(".hero-pin");
  const header=document.querySelector("header"), print=document.querySelector(".master-print");
  const steps=[...document.querySelectorAll("[data-step]")];
  const starts=[.115,.32,.62,1];
  const clamp=n=>Math.max(0,Math.min(1,n));
  const between=(p,a,b)=>clamp((p-a)/(b-a));
  let frame=0, travel=1, headerHeight=0, active=-1;
  function measure(){
    headerHeight=header.offsetHeight;
    document.documentElement.style.setProperty("--nav-height",headerHeight+"px");
    const stickyTop=Math.min(headerHeight,innerHeight-pin.offsetHeight);
    pin.style.top=stickyTop+"px";
    travel=Math.max(1,hero.offsetHeight-pin.offsetHeight);
    schedule();
  }
  function draw(){
    frame=0;
    const box=hero.getBoundingClientRect();
    const progress=clamp((headerHeight-box.top)/travel);
    const set=(key,value)=>print.style.setProperty(key,String(value));
    set("--saturation",.12+.88*between(progress,.06,.40));
    set("--wash",between(progress,.04,.23)*(1-between(progress,.23,.45))*.65);
    set("--object",between(progress,.34,.65));
    set("--drift",(1-between(progress,.34,.65))*14+"%");
    set("--scale",.92+.08*between(progress,.34,.65));
    for(const [key,a,b] of [["--logo",.63,.76],["--head",.65,.83],["--sub",.76,.93],["--foot",.87,1]])set(key,(1-between(progress,a,b))*100+"%");
    // Present the finished print on arrival. Its first scroll reveals the
    // ground; the remaining scroll assembles the print back to that original.
    set("--finish",Math.max(1-between(progress,.005,.11),between(progress,.96,1)));
    hero.style.setProperty("--trail",progress);
    const current=progress<.025?-1:progress<.13?0:progress<.40?1:progress<.71?2:3;
    if(current!==active){active=current;steps.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===current)));}
    header.classList.toggle("scrolled",window.scrollY>14);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(draw);}
  for(const [i,button] of steps.entries())button.addEventListener("click",()=>{
    const target=window.scrollY+hero.getBoundingClientRect().top-headerHeight+travel*starts[i];
    window.scrollTo({top:Math.max(0,target),behavior:document.documentElement.classList.contains("studio-motion-on")?"smooth":"instant"});
  });
  function translate(){print.setAttribute("aria-label",document.documentElement.lang==="ar"?"تكوّن تصميم لؤلؤ ووردي":"Pearl & blush poster composition");measure();}
  new ResizeObserver(measure).observe(pin);new ResizeObserver(measure).observe(header);
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",measure,{passive:true});
  document.fonts?.ready.then(measure);translate();draw();
})();
