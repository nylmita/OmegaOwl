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

  function resize() {
    const rect=hero.getBoundingClientRect();
    const dpr=Math.min(window.devicePixelRatio||1,1.75);
    width=rect.width; height=rect.height;
    background.width=Math.round(width*dpr); background.height=Math.round(height*dpr);
    bg.setTransform(dpr,0,0,dpr,0,0);
    const size=atom.getBoundingClientRect().width;
    atom.width=Math.round(size*dpr); atom.height=Math.round(size*dpr);
    art.setTransform(atom.width/420,0,0,atom.height/420,0,0);
    stars=Array.from({length:Math.min(135,Math.ceil(width*height/6500))},()=>({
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
    art.clearRect(0,0,420,420); art.save();
    art.translate(210+pointer.x*7,210+Math.sin(time*.42)*6+pointer.y*5);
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
