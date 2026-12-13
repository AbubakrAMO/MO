/* Scroll, the five tool shortcuts, and playback share one reversible timeline. */
(() => {
  const root=document.documentElement, header=document.querySelector("header");
  const scene=document.querySelector(".poster-process"), get=s=>scene.querySelector(s);
  const pin=get(".process-pin"), sheet=get(".artboard"), print=get(".master-print");
  const tools=[...scene.querySelectorAll("[data-tool]")], steps=[...scene.querySelectorAll("[data-step]")];
  const inks=[...scene.querySelectorAll(".ink-set i")], mouse=get(".art-cursor");
  const trace=get(".pen-trace"), path=get(".outline"), length=path.getTotalLength();
  const bounds=get(".transform-box"), caret=get(".caret"), player=get(".play-build");
  const limits=[0,.155,.36,.65,.885,1], stops=[.103,.28,.53,.823,1];
  const clamp=n=>Math.min(1,Math.max(0,n)), part=(p,a,b)=>clamp((p-a)/(b-a));
  const ease=t=>t*t*(3-2*t);
  const lerp=(a,b,t)=>a+(b-a)*t;
  const percent=n=>(n*100).toFixed(3)+"%";
  const prop=(name,value)=>sheet.style.setProperty("--"+name,value);
  let start=0,run=1,frame=0,active=-1,prev=-1,buttons=[],samples=[];
  let playing=false,playFrame=0,lastTarget=0,width=1,height=1,aim=0,stamp=0;
  const motion=()=>root.classList.contains("studio-motion-on");
  const layers=[...scene.querySelectorAll("[data-layer]")],slider=get("#scrub");
  const tag=get(".ink-panel b"),typing=get(".type-box"),typed=get(".type-box span");
  const clock=get(".timecode"),tangent=get(".tangent"),size=get(".canvas-box b");
  const duration=15000;
  const labels=["ابتسامة مشرقة","تعبر عن جاذبيتك"];
  const ink=["#F9DDCA","#ECACB6","#AE535E","#233E87","#071847"];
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
    width=r.width;height=r.height;buttons=tools.map(center);samples=inks.map(center);
    prev=-1;schedule();
  }
  function playLabel(){
    const ar=root.lang==="ar", names=ar?["تشغيل","إيقاف","إعادة"]:["Play","Pause","Replay"];
    player.querySelector("span").textContent=names[playing?1:prev>=.99?2:0];
    player.querySelector("use").setAttribute("href",playing?"#pause-symbol":"#play-symbol");
    player.setAttribute("aria-pressed",String(playing));
  }
  // The curve uses the same 560 × 700 coordinate space as the artwork.
  function drawPath(draw){
    const used=length*draw;
    path.style.strokeDashoffset=length-used;
    knots.forEach((el,i)=>el.style.opacity=i/knots.length<=draw?1:0);
    const pt=path.getPointAtLength(used), a=path.getPointAtLength(Math.max(0,used-3)),b=path.getPointAtLength(Math.min(length,used+3));
    tangent.setAttribute("transform","translate("+pt.x+" "+pt.y+") rotate("+Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+")");
  }
  function typeset(p){
    const row=p>=.784?1:0, line=labels[row];
    const amount=row?part(p,.79,.866):part(p,.682,.762);
    const on=p>=.675&&p<.88;
    typing.style.display=on?"flex":"none";
    if(on){
      typing.style.top=row?"84%":"75.7%";
      typing.style.fontSize=row?"4.65cqw":"6.3cqw";
      typing.style.color=row?"#0a1c52":"#593305";
      const next=line.slice(0,Math.round(line.length*amount));
      if(typed.textContent!==next)typed.textContent=next;
    }
    prop("head",p>=.784?"23%":"77%");
    prop("sub",p>=.88?"23%":"77%");
  }
  function cursor(p,draw,drag){
    // Curved approaches and short holds separate tool changes from clicks.
    const keys=[
      [0,[.60,.67]],[.023,buttons[0]],[.042,[.05,.04]],[.05,[.05,.04]],
      [.129,[.95,.96]],[.162,buttons[1]],[.17,buttons[1]],
      [.205,samples[1]],[.214,samples[1]],[.245,[.16,.102]],[.269,[.30,.155]],
      [.29,[.28,.65]],[.315,[.70,.28]],[.344,[.86,.59]],
      [.37,buttons[2]],[.382,buttons[2]],[.408,origin],[.556,origin],
      [.58,[.725,.678]],[.616,[.794,.737]],[.638,[.51,.083]],
      [.66,buttons[3]],[.676,[.74,.795]],[.877,[.25,.874]],[.908,buttons[4]],
      [.917,buttons[4]],[.951,[.468,.51]],[1,[.89,.91]]
    ];
    const end=keys.findIndex(([time],i)=>i>0&&time>=p);
    const [a,from]=keys[end-1],[b,to]=keys[end],t=ease(part(p,a,b));
    let x=lerp(from[0],to[0],t),y=lerp(from[1],to[1],t);
    const arc=Math.sin(t*Math.PI)*.085;
    y-=arc*(to[0]-from[0]);x+=arc*(to[1]-from[1]);
    if(p>=.05&&p<=.129){x=.05+.90*drag;y=.04+.92*drag;}
    if(p>=.245&&p<=.269){x=.16+.14*t;y=.102+.053*t;}
    if(draw>0&&draw<1)[x,y]=along(draw);
    prop("bx",percent(x));prop("by",percent(y));
    const pen=p>.391&&p<.567,brush=p>.277&&p<.353;
    mouse.classList.toggle("drawing",pen);mouse.classList.toggle("brushing",brush);
    mouse.style.opacity=(1-part(p,.672,.68)+part(p,.88,.894))*(1-part(p,.957,.99));
    const clicks=[.023,.05,.129,.162,.205,.269,.37,.408,.556,.58,.66,.908,.951];
    const ripple=clamp((p-clicks.findLast(n=>p>=n))/.019)||0;
    const press=1-.19*Math.sin(ripple*Math.PI);
    const angle=pen?-10:brush?0:(to[0]-from[0])*Math.sin(t*Math.PI)*9;
    mouse.style.transform="translate3d("+x*width+"px,"+y*height+"px,0) rotate("+angle+"deg) scale("+press+")";
    mouse.style.setProperty("--ring",ripple*1.65);
    mouse.style.setProperty("--ripple",ripple?1-ripple:0);
    mouse.style.setProperty("--tag",!pen&&!brush&&x<.72&&(p<.046||p>.609&&p<.66)?1:0);
  }
  function render(p){
    const segment=(a,b)=>part(p,a,b);
    const current=limits.findLastIndex(n=>n<=p&&n<1);
    if(current!==active){
      active=current;
      steps.forEach((el,i)=>{
        for(const item of [el,tools[i]])item.setAttribute("aria-pressed",String(i===active));
        const layer=layers[4-i];layer.classList.toggle("done",i<active);layer.classList.toggle("current",i===active);
      });
    }
    const drag=ease(segment(.05,.129)),mix=ease(segment(.246,.269)),draw=segment(.408,.556);
    const placed=ease(segment(.565,.619)),colour=segment(.21,.352);
    const pick=p<.205?0:p<.26?1:p<.39?2:p<.65?3:4;
    inks.forEach((el,i)=>el.classList.toggle("selected",i===pick));
    tag.textContent=ink[pick];prop("sample",ink[pick]);
    prop("cx",percent(.23+.46*mix));prop("cy",percent(.37+.35*mix));
    prop("picker",segment(.212,.231)*(1-segment(.31,.345)));
    prop("cw",percent(.9*drag));prop("ch",percent(.92*drag));
    prop("drag",segment(.045,.063)*(1-segment(.128,.148)));
    size.textContent=Math.round(1080*drag)+" × "+Math.round(1350*drag);
    prop("guides",segment(.085,.129)*(1-segment(.17,.21))*.8);
    prop("paper",.28+.72*ease(segment(.09,.17)));
    prop("saturation",.05+.95*colour);
    prop("wash",Math.sin(Math.PI*colour)*.82);
    pin.style.setProperty("--blush",.12+.4*colour);
    prop("object",.13*segment(.389,.42)+.45*ease(segment(.42,.557))+.42*placed);
    prop("drift","0%");
    const resize=1-.16*Math.sin(Math.PI*segment(.56,.62));
    prop("scale",resize);
    bounds.style.transform="scale("+resize+")";
    prop("logo",segment(.621,.65));prop("glow",Math.sin(Math.PI*segment(.925,.981)));
    prop("footer",segment(.896,.939));prop("finish",Math.max(1-segment(.006,.04),segment(.95,.986)));
    trace.style.opacity=segment(.395,.416)*(1-segment(.551,.57));
    if(p>=.395&&p<.57)drawPath(draw);
    bounds.style.opacity=segment(.553,.57)*(1-segment(.622,.645));
    cursor(p,draw,drag);typeset(p);
    slider.value=Math.round(p*1000);
    slider.style.setProperty("--track",percent(p));
    clock.textContent="00:"+String(p>.999?15:Math.floor(p*15)).padStart(2,"0")+" / 00:15";
  }
  function update(now){
    frame=0;
    header.classList.toggle("scrolled",scrollY>14);
    if(playing&&Math.abs(scrollY-lastTarget)>3)stop();
    aim=clamp((scrollY-start)/run);
    const smooth=motion()&&!playing&&!slider.matches(":active")&&prev>=0&&scrollY>start-24&&scrollY<start+run+40;
    const t=smooth?1-Math.exp(-Math.min(50,Math.max(10,now-stamp))/97):1;
    stamp=now;
    const p=!smooth||Math.abs(aim-prev)<.0006?aim:lerp(prev,aim,t);
    if(p===prev)return;
    const changed=prev<0||(prev>=.99)!==(p>=.99);
    prev=p;render(clamp(p));if(changed)playLabel();
    if(p!==aim)schedule();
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
  // Play is explicit. Wheel, touch, focus changes and the master switch interrupt it.
  player.addEventListener("click",()=>{
    if(playing){stop();return;}
    measure();
    const here=clamp((scrollY-start)/run), initial=here>=.99?0:here;
    playing=true;playLabel();seek(initial);
    const epoch=performance.now();
    function advance(now){
      if(!playing)return;
      const p=clamp(initial+(now-epoch)/duration);
      seek(p);
      if(p>=1){stop();return;}
      playFrame=requestAnimationFrame(advance);
    }
    playFrame=requestAnimationFrame(advance);
  });
  slider.addEventListener("input",()=>{stop();seek(Number(slider.value)/1000);});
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
  translate();update(performance.now());
})();
