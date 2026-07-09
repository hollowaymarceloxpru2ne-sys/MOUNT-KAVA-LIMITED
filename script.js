document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('mk-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='Purring...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ Meow!';b.style.background='#fb923c';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.background=''},3000)},1500)})}
    // Floating paw prints + yarn balls + fish
    const cv=document.getElementById('paw-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    const items=[];for(let i=0;i<20;i++){const type=Math.random();items.push({x:Math.random()*w,y:Math.random()*h,type:type>.7?'paw':type>.4?'yarn':'fish',r:Math.random()*6+4,vy:-(Math.random()*.2+.08),vx:(Math.random()-.5)*.15,o:Math.random()*.04+.01,rot:Math.random()*360,rotS:(Math.random()-.5)*.6,phase:Math.random()*Math.PI*2})}
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.012;
    items.forEach(it=>{it.x+=it.vx+Math.sin(t+it.phase)*.2;it.y+=it.vy;it.rot+=it.rotS;
    if(it.y<-30){it.y=h+30;it.x=Math.random()*w}
    const fl=.7+.3*Math.sin(t*2+it.phase);
    ctx.save();ctx.translate(it.x,it.y);ctx.rotate(it.rot*Math.PI/180);ctx.globalAlpha=it.o*fl;
    if(it.type==='paw'){
    const s=it.r;ctx.fillStyle='rgba(20,184,166,1)';
    ctx.beginPath();ctx.ellipse(0,s*.2,s*.4,s*.5,0,0,Math.PI*2);ctx.fill();
    for(let j=0;j<3;j++){const a=-Math.PI*.3+Math.PI*.3*j;ctx.beginPath();ctx.arc(Math.cos(a)*s*.5,Math.sin(a)*s*.5-s*.2,s*.18,0,Math.PI*2);ctx.fill()}}
    else if(it.type==='yarn'){ctx.strokeStyle='rgba(251,146,60,1)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,it.r*.5,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(0,0,it.r*.3,0,Math.PI*1.5);ctx.stroke()}
    else{const s=it.r;ctx.fillStyle='rgba(251,191,36,1)';ctx.beginPath();ctx.moveTo(s*.5,0);ctx.quadraticCurveTo(0,-s*.4,-s*.5,0);ctx.quadraticCurveTo(0,s*.4,s*.5,0);ctx.fill();
    ctx.beginPath();ctx.moveTo(s*.5,0);ctx.lineTo(s*.8,-s*.2);ctx.lineTo(s*.8,s*.2);ctx.closePath();ctx.fill()}
    ctx.restore()});
    requestAnimationFrame(dr)}dr()}
});
