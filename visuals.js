/* A single, visibility-aware animation loop for the hero. No graphics library. */
(() => {
  const hero = document.querySelector('.hero');
  const background = document.querySelector('#particles');
  const atom = document.querySelector('#atom-canvas');
  const bg = background.getContext('2d');
  const art = atom.getContext('2d');
  if (!bg || !art) return;
  document.body.classList.add('motion-enabled');
  const pointer = {x:0,y:0,targetX:0,targetY:0};
  const colors = ['172,219,229','197,177,237','237,206,166'];
  let width=0,height=0,stars=[],frame=0,last=0,time=0,inView=true;
  // Original owl artwork, drawn in the same scene as the atom.
  const owlHead=new Path2D('M76 23 Q123 62 167 51 Q210 33 253 51 Q297 62 344 23 L329 100 Q350 155 324 191 Q298 226 254 231 L210 249 L166 231 Q122 226 96 191 Q70 155 91 100 Z');
  const owlBody=new Path2D('M122 191 Q82 215 65 291 Q54 347 77 394 Q100 369 132 351 Q164 394 210 410 Q256 394 288 351 Q320 369 343 394 Q366 347 355 291 Q338 215 298 191 Q258 212 210 224 Q162 212 122 191 Z');
  const wing=new Path2D('M124 203 Q86 251 82 338 Q109 327 144 298 Q121 331 90 352 Q115 349 151 323 Q137 350 115 365 Q163 352 188 302 L179 224 Z');
  const face=new Path2D('M99 74 Q129 82 160 72 Q188 79 207 112 Q199 155 178 180 Q144 200 113 168 Q88 139 99 74 Z');
  const brow=new Path2D('M93 70 Q147 85 195 113 L204 139 Q160 110 130 102 Q108 98 93 70 Z');
  const smooth=(a,b,value)=>{const t=Math.max(0,Math.min(1,(value-a)/(b-a)));return t*t*(3-2*t);};

  function blinkAmount(){
    const cycle=time%13.8;
    let closed=0;
    for(const start of [2.35,7.8,8.4]){
      const elapsed=cycle-start;
      if(elapsed>=0&&elapsed<.32)closed=Math.max(closed,Math.sin(elapsed/.32*Math.PI)**1.3);
    }
    return 1-closed*.985;
  }

  function drawOwlEye(x,y,side,appearance){
    const open=blinkAmount();
    art.save();art.translate(x,y);art.rotate(side*.12);
    const halo=art.createRadialGradient(0,0,4,0,0,49);
    halo.addColorStop(0,`rgba(231,180,85,${.24*open})`);halo.addColorStop(1,'rgba(231,180,85,0)');
    art.globalAlpha=appearance;art.fillStyle=halo;art.fillRect(-50,-50,100,100);
    // The lids clip the iris instead of shrinking the whole eye.
    art.beginPath();art.ellipse(0,0,32,25*open,0,0,Math.PI*2);art.clip();
    art.fillStyle='#09080c';art.fillRect(-34,-30,68,60);
    const gold=art.createRadialGradient(-5,-6,2,0,0,21);
    gold.addColorStop(0,'#fff0b1');gold.addColorStop(.48,'#eac16d');
    gold.addColorStop(.8,'#ba812d');gold.addColorStop(1,'#573314');
    art.fillStyle=gold;art.beginPath();art.arc(0,0,21,0,Math.PI*2);art.fill();
    art.lineWidth=.65;
    for(let i=0;i<42;i++){
      const angle=i*Math.PI/21;
      art.strokeStyle=i%3?'rgba(74,41,12,.46)':'rgba(255,233,157,.63)';
      art.beginPath();art.moveTo(Math.cos(angle)*12,Math.sin(angle)*12);
      art.lineTo(Math.cos(angle)*19,Math.sin(angle)*19);art.stroke();
    }
    const gazeX=pointer.x*3+Math.sin(time*.27)*1.3;
    art.fillStyle='#08070a';art.beginPath();art.ellipse(gazeX,pointer.y*2,9.5,13,0,0,Math.PI*2);art.fill();
    art.fillStyle='#fff4c9';art.beginPath();art.ellipse(-6,-8,3,2, -.5,0,Math.PI*2);art.fill();
    art.fillStyle='rgba(255,234,173,.45)';art.beginPath();art.arc(7,9,1.2,0,Math.PI*2);art.fill();
    art.restore();
    art.save();art.globalAlpha=appearance*.5;art.strokeStyle='#c19450';art.lineWidth=.8;
    art.translate(x,y);art.rotate(side*.12);art.beginPath();
    art.ellipse(0,0,32,Math.max(.5,25*open),0,0,Math.PI);art.stroke();art.restore();
  }

  function drawOwl(){
    const cycle=time%22;
    const emergence=(.65+.35*smooth(0,2,cycle))*(1-smooth(7,11,cycle))+smooth(16,21,cycle)*.65;
    const eyePresence=(1-smooth(9,13,cycle))*.94+smooth(15,20,cycle)*.94;
    art.save();art.translate(pointer.x*4,Math.sin(time*.35)*2+pointer.y*3);
    art.save();art.globalAlpha=emergence;
    const plumage=art.createLinearGradient(70,50,325,380);
    plumage.addColorStop(0,'#302a32');plumage.addColorStop(.38,'#17141c');plumage.addColorStop(1,'rgba(15,12,18,.08)');
    art.fillStyle=plumage;art.fill(owlBody);
    const head=art.createLinearGradient(80,40,300,230);
    head.addColorStop(0,'#3e3540');head.addColorStop(.35,'#201b25');head.addColorStop(1,'#110f17');
    art.fillStyle=head;art.fill(owlHead);
    for(const side of [-1,1]){
      art.save();if(side===1){art.translate(420,0);art.scale(-1,1);}
      const wingLight=art.createLinearGradient(80,220,180,350);
      wingLight.addColorStop(0,'rgba(112,111,127,.24)');wingLight.addColorStop(1,'rgba(25,21,31,0)');
      art.fillStyle=wingLight;art.fill(wing);
      const faceLight=art.createRadialGradient(150,129,14,150,129,78);
      faceLight.addColorStop(0,'#17141a');faceLight.addColorStop(.78,'#38303a');faceLight.addColorStop(1,'#1b1720');
      art.fillStyle=faceLight;art.fill(face);
      art.strokeStyle='rgba(190,176,182,.15)';art.lineWidth=.7;
      // Sparse curved feather cuts catch the light, then disappear into black.
      for(let feather=0;feather<7;feather++){
        const y=220+feather*17;
        art.beginPath();art.moveTo(108-feather*3,y);art.quadraticCurveTo(125,y+3,158-feather*2,y-19);art.stroke();
      }
      art.strokeStyle='rgba(191,173,154,.19)';
      art.beginPath();art.moveTo(83,37);art.quadraticCurveTo(106,66,142,69);art.stroke();
      art.restore();
    }
    art.restore();
    drawOwlEye(151,132,-1,Math.min(1,eyePresence));
    drawOwlEye(269,132,1,Math.min(1,eyePresence));
    art.globalAlpha=emergence;
    for(const mirror of [false,true]){
      art.save();if(mirror){art.translate(420,0);art.scale(-1,1);}
      const browLight=art.createLinearGradient(95,80,200,135);
      browLight.addColorStop(0,'#6a5b5f');browLight.addColorStop(.45,'#453944');browLight.addColorStop(1,'#25202a');
      art.fillStyle=browLight;art.fill(brow);art.restore();
    }
    const beak=art.createLinearGradient(203,162,217,201);
    beak.addColorStop(0,'#a38a67');beak.addColorStop(.45,'#51463f');beak.addColorStop(1,'#15121a');
    art.fillStyle=beak;art.beginPath();art.moveTo(210,159);art.quadraticCurveTo(193,178,210,201);art.quadraticCurveTo(227,178,210,159);art.fill();
    art.restore();
  }

  function resize() {
    const rect=hero.getBoundingClientRect();
    const mobile=window.innerWidth<700;
    const dpr=Math.min(window.devicePixelRatio||1,mobile?1.35:1.75);
    width=rect.width; height=rect.height;
    background.width=Math.round(width*dpr); background.height=Math.round(height*dpr);
    bg.setTransform(dpr,0,0,dpr,0,0);
    const size=atom.getBoundingClientRect().width;
    atom.width=Math.round(size*dpr); atom.height=Math.round(size*dpr);
    art.setTransform(atom.width/420,0,0,atom.height/420,0,0);
    stars=Array.from({length:Math.min(window.innerWidth<700?75:135,Math.ceil(width*height/6500))},()=>({
      x:Math.random()*width,y:Math.random()*height,depth:.3+Math.random()*.7,
      phase:Math.random()*Math.PI*2,color:colors[Math.floor(Math.random()*3)]
    }));
    drawBackground(0); drawAtom();
  }

  function drawBackground(delta) {
    bg.clearRect(0,0,width,height);
    for(const star of stars){
      star.y-=delta*(5+star.depth*13);
      star.x+=Math.sin(time*.16+star.phase)*delta*2.5;
      if(star.y< -16) star.y=height+16;
      const x=star.x+pointer.x*star.depth*12;
      const y=star.y+pointer.y*star.depth*9;
      const alpha=.24+star.depth*.3+Math.sin(time*.6+star.phase)*.08;
      bg.beginPath(); bg.fillStyle=`rgba(${star.color},${alpha})`;
      bg.arc(x,y,.45+star.depth*1.35,0,Math.PI*2); bg.fill();
    }
    // A few nearby stars connect softly on the decorative side of the hero.
    const nodes=stars.slice(0,22);
    bg.lineWidth=.65;
    for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
      const a=nodes[i],b=nodes[j];
      if(a.x<width*.62||b.x<width*.62)continue;
      const distance=Math.hypot(a.x-b.x,a.y-b.y);
      if(distance>125)continue;
      bg.strokeStyle=`rgba(183,190,220,${.14*(1-distance/125)})`;
      bg.beginPath();bg.moveTo(a.x+pointer.x*a.depth*12,a.y+pointer.y*a.depth*9);
      bg.lineTo(b.x+pointer.x*b.depth*12,b.y+pointer.y*b.depth*9);bg.stroke();
    }
  }

  function point(angle,plane) {
    const tilt=1.13+Math.sin(time*.17+plane)*.065;
    const rotation=plane*Math.PI/3-.55+Math.sin(time*.12)*.12+pointer.x*.06;
    const x=Math.cos(angle)*151,y=Math.sin(angle)*151*Math.cos(tilt);
    const z=Math.sin(angle)*151*Math.sin(tilt);
    const perspective=650/(650-z);
    return {x:(x*Math.cos(rotation)-y*Math.sin(rotation))*perspective,
      y:(x*Math.sin(rotation)+y*Math.cos(rotation))*perspective,z,scale:perspective};
  }

  function orbit(plane,front) {
    const color=colors[plane];
    art.lineWidth=front?1.15:.8;
    for(let step=0;step<120;step++){
      const p=point(step*Math.PI/60,plane),q=point((step+1)*Math.PI/60,plane);
      if((p.z>=0)!==front)continue;
      art.strokeStyle=`rgba(${color},${front?.38:.13})`;
      art.beginPath();art.moveTo(p.x,p.y);art.lineTo(q.x,q.y);art.stroke();
    }
    const speed=[.52,-.4,.31][plane];
    const angle=time*speed+plane*2.1;
    for(let tail=14;tail>=0;tail--){
      const p=point(angle-tail*.027*Math.sign(speed),plane);
      if((p.z>=0)!==front)continue;
      const alpha=(1-tail/15)*(front?.85:.36);
      art.beginPath();art.fillStyle=`rgba(${color},${alpha})`;
      art.arc(p.x,p.y,(tail===0?3.4:1.5)*p.scale,0,Math.PI*2);art.fill();
      if(tail===0){
        const glow=art.createRadialGradient(p.x,p.y,0,p.x,p.y,15*p.scale);
        glow.addColorStop(0,`rgba(${color},.65)`);glow.addColorStop(1,`rgba(${color},0)`);
        art.fillStyle=glow;art.beginPath();art.arc(p.x,p.y,15*p.scale,0,Math.PI*2);art.fill();
        art.fillStyle='#fff8ee';art.beginPath();art.arc(p.x,p.y,1.6*p.scale,0,Math.PI*2);art.fill();
      }
    }
  }

  function drawAtom(){
    art.clearRect(0,0,420,420);
    drawOwl();art.save();
    art.translate(210+pointer.x*7,278+Math.sin(time*.42)*6+pointer.y*5);
    art.scale(.76,.76);
    const halo=art.createRadialGradient(0,0,40,0,0,145);
    halo.addColorStop(0,'rgba(144,164,212,.13)');halo.addColorStop(1,'rgba(144,164,212,0)');
    art.fillStyle=halo;art.fillRect(-190,-190,380,380);
    for(let plane=0;plane<3;plane++)orbit(plane,false);
    const radius=66+Math.sin(time*.45)*1.5;
    const lightX=-24+Math.sin(time*.24)*7+pointer.x*5;
    const lightY=-27+pointer.y*5;
    const sphere=art.createRadialGradient(lightX,lightY,2,7,9,radius*1.15);
    sphere.addColorStop(0,'#fff1dc');sphere.addColorStop(.21,'#bfd7df');
    sphere.addColorStop(.48,'#9686b2');sphere.addColorStop(.72,'#65334c');sphere.addColorStop(1,'#170e20');
    art.fillStyle=sphere;art.beginPath();art.arc(0,0,radius,0,Math.PI*2);art.fill();
    art.strokeStyle='rgba(215,235,241,.28)';art.lineWidth=.8;
    art.beginPath();art.arc(0,0,radius-1,Math.PI*.9,Math.PI*1.7);art.stroke();
    for(let plane=0;plane<3;plane++)orbit(plane,true);
    art.restore();
  }

  function tick(timestamp){
    frame=0;
    if(document.hidden||!inView){last=0;return;}
    // Cap rendering at 30 fps; movement uses elapsed time, not frame count.
    if(last&&timestamp-last<1000/30-1){frame=requestAnimationFrame(tick);return;}
    const delta=last?Math.min((timestamp-last)/1000,.06):0;
    last=timestamp;time+=delta;
    const easing=1-Math.exp(-delta*4);
    pointer.x+=(pointer.targetX-pointer.x)*easing;pointer.y+=(pointer.targetY-pointer.y)*easing;
    drawBackground(delta);drawAtom();frame=requestAnimationFrame(tick);
  }
  function resume(){if(!frame&&!document.hidden&&inView)frame=requestAnimationFrame(tick);}
  hero.addEventListener('pointermove',event=>{
    if(event.pointerType!=='mouse')return;
    const rect=hero.getBoundingClientRect();
    pointer.targetX=(event.clientX-rect.left)/rect.width*2-1;
    pointer.targetY=(event.clientY-rect.top)/rect.height*2-1;
  },{passive:true});
  hero.addEventListener('pointerleave',()=>{pointer.targetX=0;pointer.targetY=0;});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){cancelAnimationFrame(frame);frame=0;last=0;}else resume();
  });
  new IntersectionObserver(entries=>{
    inView=entries[0].isIntersecting;
    hero.classList.toggle('visuals-idle',!inView);
    if(!inView){cancelAnimationFrame(frame);frame=0;last=0;}else resume();
  }).observe(hero);
  new ResizeObserver(resize).observe(hero);
  resize();resume();
})();
