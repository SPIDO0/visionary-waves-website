// script.js — animations: particles background, reveal on scroll, 3D tilt, smooth nav
document.getElementById('year').textContent = new Date().getFullYear();

/* Particle background (canvas) */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles;
function resize(){ W = canvas.width = innerWidth; H = canvas.height = innerHeight; initParticles(); }
window.addEventListener('resize', resize);
function initParticles(){
  particles = [];
  const count = Math.floor((W*H)/80000);
  for(let i=0;i<count;i++){
    particles.push({
      x: Math.random()*W,
      y: Math.random()*H,
      r: Math.random()*1.6 + 0.3,
      vx: (Math.random()-0.5)*0.3,
      vy: (Math.random()-0.5)*0.3,
      alpha: 0.2 + Math.random()*0.5
    });
  }
}
function draw(){
  ctx.clearRect(0,0,W,H);
  // subtle gradient overlay
  const g = ctx.createLinearGradient(0,0,W,H);
  g.addColorStop(0,'rgba(2,8,20,0.25)');
  g.addColorStop(1,'rgba(8,22,40,0.35)');
  ctx.fillStyle = g;
  ctx.fillRect(0,0,W,H);

  particles.forEach(p=>{
    p.x += p.vx;
    p.y += p.vy;
    if(p.x < -10) p.x = W+10;
    if(p.x > W+10) p.x = -10;
    if(p.y < -10) p.y = H+10;
    if(p.y > H+10) p.y = -10;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle = 'rgba(0,240,255,'+p.alpha+')';
    ctx.fill();
  });
  requestAnimationFrame(draw);
}
resize();
draw();

/* Intersection Observer reveal */
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('visible');
  });
},{threshold:0.12});
reveals.forEach(r=>obs.observe(r));

/* Simple tilt effect for elements with data-tilt */
const tilts = document.querySelectorAll('[data-tilt]');
tilts.forEach(el=>{
  el.addEventListener('mousemove', (ev)=>{
    const rect = el.getBoundingClientRect();
    const x = (ev.clientX - rect.left) / rect.width;
    const y = (ev.clientY - rect.top) / rect.height;
    const rx = (y - 0.5) * 10;
    const ry = (x - 0.5) * -10;
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
  });
  el.addEventListener('mouseleave', ()=> el.style.transform = 'none');
});

/* Smooth in-page nav */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

/* Lightweight form submission (demo) */
const form = document.querySelector('.contact-form');
form && form.addEventListener('submit', (e)=>{
  e.preventDefault();
  alert('Thanks! Your request was sent (demo). We will contact you.');
  form.reset();
});
