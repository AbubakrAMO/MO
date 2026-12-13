/* Lightweight parametric sculpture for the gallery masthead. */
(() => {
  const hero = document.querySelector(".hero");
  const canvas = document.querySelector(".sculpture canvas");
  const button = document.querySelector(".motion-toggle");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  let preference = null;
  try { preference = localStorage.getItem("studio-motion"); } catch {}
  const running = () => preference === "on" || (preference !== "paused" && !reducedMotion.matches);
  let repaint = () => {};

  function syncMotion() {
    const arabic = document.documentElement.lang === "ar";
    const enabled = running(), paused = preference === "paused";
    const mode=enabled?"full":paused?"paused":"light";
    const changed=document.documentElement.dataset.motion!==mode;
    document.documentElement.dataset.motion=mode;
    document.documentElement.classList.toggle("studio-paused", paused);
    document.documentElement.classList.toggle("studio-motion-on", enabled);
    button.dataset.action = enabled ? "pause" : "play";
    button.setAttribute("aria-label", arabic ? (enabled ? "إيقاف الحركة" : "تشغيل الحركة") : (enabled ? "Pause motion" : "Play motion"));
    button.title=mode==="light"?(arabic?"الحركة المخففة حسب إعداد الجهاز. اضغط للحركة الكاملة":"Reduced motion on this device. Enable full motion"):button.getAttribute("aria-label");
    button.querySelector("span").textContent = enabled ? (arabic?"إيقاف":"Pause") : (arabic?"تشغيل الحركة":"Play motion");
    if(changed)document.dispatchEvent(new Event("motionchange"));
    button.querySelector("use").setAttribute("href", enabled ? "#pause-symbol" : "#play-symbol");
    repaint();
  }
  button.addEventListener("click", () => {
    preference = running() ? "paused" : "on";
    try { localStorage.setItem("studio-motion", preference); } catch {}
    syncMotion();
  });
  new MutationObserver(syncMotion).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  reducedMotion.addEventListener("change", syncMotion);
  let pointFrame = 0;
  hero.addEventListener("pointermove", e => {
    if (!running() || !finePointer.matches || pointFrame) return;
    pointFrame = requestAnimationFrame(() => {
      pointFrame = 0;
      const bounds = hero.getBoundingClientRect();
      hero.style.setProperty("--px", ((e.clientX - bounds.left) / bounds.width - .5).toFixed(3));
      hero.style.setProperty("--py", ((e.clientY - bounds.top) / bounds.height - .5).toFixed(3));
    });
  });
  hero.addEventListener("pointerleave", () => {
    cancelAnimationFrame(pointFrame); pointFrame = 0;
    hero.style.setProperty("--px", "0"); hero.style.setProperty("--py", "0");
  });
  const visibility = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle("on-screen", entry.isIntersecting);
  }, { rootMargin: "30px" });
  [hero, document.querySelector(".work-head"), document.querySelector(".contact")].forEach(el => visibility.observe(el));
  syncMotion();

  // The CSS rings also serve as the sculpture when WebGL is unavailable.
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, powerPreference: "low-power" });
  if (!gl) return;
  const vert = `attribute vec3 pos, norm;
  uniform float angle, aspect;
  varying vec3 normal;
  void main(){
    float a=angle, b=.33+.15*sin(a*.9), c=-.38;
    mat3 y=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));
    mat3 x=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));
    mat3 z=mat3(cos(c),sin(c),0.,-sin(c),cos(c),0.,0.,0.,1.);
    mat3 rot=z*x*y;vec3 p=rot*pos;normal=rot*norm;
    float w=1.-p.z*.065;
    gl_Position=vec4(p.x*.48/aspect,p.y*.48,-p.z*.15,w);
  }`;
  const frag = `precision mediump float;
  varying vec3 normal;
  void main(){
    vec3 n=normalize(normal), r=reflect(vec3(0.,0.,-1.),n);
    float band=smoothstep(-.20,.12,r.y);
    vec3 color=mix(vec3(.045,.065,.070),vec3(.49,.79,.47),band);
    color=mix(color,vec3(.39,.22,.60),smoothstep(.00,.82,-r.x)*.88);
    color+=vec3(.50,.64,.32)*exp(-7.*abs(r.y-.23));
    color+=vec3(.94,.98,.94)*exp(-24.*abs(dot(r,normalize(vec3(.28,.89,.35)))-.67));
    color+=vec3(.54,.47,.82)*exp(-16.*abs(r.x+.68));
    color+=vec3(.53,.68,.21)*pow(1.-max(n.z,0.),3.);
    gl_FragColor=vec4(color,1.);
  }`;
  function compile(type, source) {
    const shader=gl.createShader(type); gl.shaderSource(shader,source); gl.compileShader(shader);
    return gl.getShaderParameter(shader,gl.COMPILE_STATUS) ? shader : null;
  }
  const vs=compile(gl.VERTEX_SHADER,vert), fs=compile(gl.FRAGMENT_SHADER,frag);
  if (!vs || !fs) return;
  const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return;
  gl.useProgram(program);
  const center=t=>[(1.02+.45*Math.cos(3*t))*Math.cos(2*t),(1.02+.45*Math.cos(3*t))*Math.sin(2*t),.55*Math.sin(3*t)];
  const unit=v=>{const length=Math.hypot(...v);return v.map(x=>x/length);};
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const vertices=[], indices=[], loops=144, sides=24;
  for(let i=0;i<=loops;i++){
    const t=2*Math.PI*i/loops, p=center(t), next=center(t+.001), prev=center(t-.001);
    const tangent=unit(next.map((x,k)=>x-prev[k]));
    const u=unit(cross(tangent,[0,0,1])),v=cross(tangent,u);
    for(let j=0;j<=sides;j++){
      const s=2*Math.PI*j/sides, n=u.map((x,k)=>x*Math.cos(s)+v[k]*Math.sin(s));
      vertices.push(...p.map((x,k)=>x+.285*n[k]),...n);
      if(i<loops && j<sides){const a=i*(sides+1)+j,b=a+sides+1;indices.push(a,b,a+1,b,b+1,a+1);}
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
  for(const [name,offset] of [["pos",0],["norm",12]]){const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,24,offset);}
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  const angle=gl.getUniformLocation(program,"angle"),aspect=gl.getUniformLocation(program,"aspect");
  gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
  let inView=false,frame=0,previous=0,phase=.42,dirty=true;
  function paint(time){
    frame=0;
    if(!inView||document.hidden){previous=0;return;}
    if(dirty || !previous || (running() && time-previous>=32)){
      if(running()&&previous)phase+=Math.min(time-previous,80)*.00028;
      const rect=canvas.getBoundingClientRect(), dpr=Math.min(devicePixelRatio||1,1.6);
      const w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(angle,phase);gl.uniform1f(aspect,w/h);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
      canvas.parentElement.classList.add("rendered");previous=time;dirty=false;
    }
    if(running())frame=requestAnimationFrame(paint);
  }
  repaint=()=>{dirty=true;previous=0;cancelAnimationFrame(frame);frame=requestAnimationFrame(paint);};
  new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;repaint();}).observe(canvas);
  new ResizeObserver(repaint).observe(canvas);
  document.addEventListener("visibilitychange",repaint);
  canvas.addEventListener("webglcontextlost",()=>{cancelAnimationFrame(frame);canvas.parentElement.classList.remove("rendered");});
})();
