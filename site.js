const media = window.yoroMedia;
const nav = document.querySelector('nav');
const menu = document.querySelector('.menu');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
function picture(src, alt, eager = false) {
  const img = new Image();
  img.alt = alt;
  img.loading = eager ? 'eager' : 'lazy';
  img.src = src;
  return img;
}
function player(src) {
  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.preload = 'none';
  video.src = src;
  video.setAttribute('webkit-playsinline', '');
  return video;
}
document.querySelectorAll('[data-media]').forEach(box => {
  const value = media[box.dataset.media];
  const sources = Array.isArray(value) ? value : [value];
  if (!sources[0]) return;
  const alt = box.querySelector('figcaption')?.textContent.split(' · ')[0] || '首页电影背景';
  box.replaceChildren(picture(sources[0], alt, box.classList.contains('scene')));
  let previous = box;
  sources.slice(1).forEach(src => {
    const next = document.createElement('figure');
    next.className = 'panel';
    next.append(picture(src, alt));
    previous.after(next);
    previous = next;
  });
});
document.querySelectorAll('[data-video]').forEach(box => {
  if (media[box.dataset.video]) box.replaceChildren(player(media[box.dataset.video]));
});
if (media.heroFilm && document.querySelector('.hero')) {
  const trailer = document.createElement('section');
  const title = document.createElement('h2');
  title.textContent = '品牌宣传片';
  trailer.append(title, player(media.heroFilm));
  document.querySelector('.hero').after(trailer);
}
if (media.logo) document.querySelectorAll('.word').forEach(word => {
  const img = picture(media.logo, 'YORO AI STUDIO', true);
  img.style.cssText = 'max-width:150px;max-height:46px;object-fit:contain';
  word.replaceChildren(img);
});
const contact = document.querySelector('[data-contact]');
if (contact && (media.wechat || media.phone || media.qr)) {
  contact.replaceChildren();
  for (const [label, value] of [['商务微信',media.wechat],['联系电话',media.phone]]) {
    if (!value) continue;
    const p = document.createElement('p');
    p.textContent = label + '　' + value;
    contact.append(p);
  }
  if (media.qr) {
    const qr = picture(media.qr,'商务微信二维码');
    qr.width = 160;
    contact.append(qr);
  }
}
// 原创程序化光影：以细密曲线构成起伏的丝绸表面，不模拟真实剧照。
const palettes = {silk:[38,34,1],forest:[64,18,2],rose:[13,43,3],script:[32,18,4],lens:[40,20,5],light:[28,32,6]};
function paint(canvas) {
  const hero = canvas.parentElement.classList.contains('scene');
  const bounds = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 1.7);
  const w = canvas.width = Math.round(bounds.width * ratio);
  const h = canvas.height = Math.round(bounds.height * ratio);
  if (!w || !h) return;
  const ctx = canvas.getContext('2d');
  const [hue,sat,seed] = palettes[canvas.dataset.art];
  ctx.fillStyle = '#131211';
  ctx.fillRect(0,0,w,h);
  const glow = ctx.createRadialGradient(.76*w,.37*h,0,.76*w,.37*h,.72*w);
  glow.addColorStop(0,'hsla('+hue+',28%,33%,.48)');
  glow.addColorStop(1,'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0,0,w,h);
  ctx.lineWidth = Math.max(.7,w/1500);
  for (let layer=0; layer<2; layer++) {
    const phase = seed*.56 + layer*2.3;
    const count = hero ? 360 : 155;
    for (let n=0; n<count; n++) {
      const t = n/count;
      const bright = Math.pow(.5+.5*Math.cos(t*9.8+phase),2);
      ctx.strokeStyle = 'hsla('+hue+','+sat+'%,'+(20+bright*57)+'%,'+(.38+.4*bright)+')';
      ctx.beginPath();
      for(let j=0;j<=110;j++) {
        const u = j/110;
        const x = (u*1.42-.16+.09*Math.sin(t*4.4+u*5+phase))*w;
        const y = (.52 + (layer-.55)*.22 + .30*Math.sin(u*5.8+phase) +
          (t-.5)*(.28+.65*Math.sin(u*5+phase)) +
          .16*Math.sin(u*7.5+t*4.7+phase) - (hero && w<h ? .22 : 0))*h;
        if(j===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
  }
}
const canvases = [...document.querySelectorAll('canvas')];
function redraw() { canvases.forEach(paint); }
redraw();
let lastWidth = innerWidth;
window.addEventListener('resize', () => {
  if (innerWidth !== lastWidth) { lastWidth = innerWidth; redraw(); }
});
if ('IntersectionObserver' in window) {
  const active = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.hash === '#'+entry.target.id));
    entry.target.querySelector('h2')?.classList.add('reveal');
  }), {rootMargin:'-12% 0px -55% 0px'});
  document.querySelectorAll('section[id]').forEach(s => active.observe(s));
}
const scene = document.querySelector('.scene');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
if (scene) window.addEventListener('scroll', () => {
  if (scrollY < innerHeight) scene.style.transform = motion.matches ? '' : 'translateY('+scrollY*.13+'px)';
}, {passive:true});
