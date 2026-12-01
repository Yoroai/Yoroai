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

// 本地影片路径仅在成片确认后填写。点击后才创建播放器。
document.querySelectorAll('[data-watch]').forEach(slot => {
  const src = media[slot.dataset.watch];
  if (!src) return;
  const button = document.createElement('button');
  button.textContent = '▶ 播放影片';
  slot.append(button);
  button.onclick = () => {
    const video = player(src);
    slot.closest('article').append(video);
    button.hidden = true;
    video.focus();
    video.play().catch(() => video.scrollIntoView({block:'nearest'}));
  };
});
const scene = document.querySelector('.scene');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
if (scene && media.heroBackgroundVideo && !motion.matches && !navigator.connection?.saveData) {
  const ambient = player(media.heroBackgroundVideo);
  ambient.controls = false;
  ambient.muted = true;
  ambient.loop = true;
  ambient.setAttribute('aria-hidden','true');
  if (media.hero) ambient.poster = media.hero;
  scene.append(ambient);
  ambient.play().catch(() => ambient.remove());
  motion.addEventListener?.('change', e => { if (e.matches) ambient.remove(); });
}
function enlarge(image) {
  const dialog = document.createElement('dialog');
  if (!dialog.showModal) { window.open(image.src, '_blank', 'noopener'); return; }
  const close = document.createElement('button');
  close.textContent = '关闭大图';
  dialog.setAttribute('aria-label', image.alt);
  dialog.append(close, picture(image.src, image.alt, true));
  document.body.append(dialog);
  close.onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  dialog.onclose = () => dialog.remove();
  dialog.showModal();
}
document.querySelectorAll('.craftgrid .panel img, .story .panel img').forEach(image => {
  const zoom = document.createElement('button');
  zoom.className = 'zoom';
  image.alt = image.closest('article')?.querySelector('h3')?.textContent || image.alt;
  zoom.setAttribute('aria-label','放大查看' + image.alt);
  image.replaceWith(zoom);
  zoom.append(image);
  zoom.onclick = () => enlarge(image);
});
const quick = document.createElement('nav');
quick.className = 'quick';
quick.setAttribute('aria-label','底部快捷导航');
const labels = {home:'首页', films:'作品', partnership:'合作'};
const prefix = document.querySelector('#home') ? '' : 'index.html';
for (const key of new Set(media.quickNav || [])) {
  if (!Object.hasOwn(labels,key)) continue;
  const link = document.createElement('a');
  link.href = prefix + '#' + key;
  link.textContent = labels[key];
  quick.append(link);
}
if (quick.childElementCount) document.body.append(quick);
const sections = [...document.querySelectorAll('section[id]')];
const reader = document.querySelector('.reader');
if (reader && sections.length) {
  let scheduled = false;
  function highlight() {
    const threshold = reader.getBoundingClientRect().top + reader.clientHeight * .35;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= threshold) current = section;
    }
    for (const a of [...nav.children,...quick.children]) {
      if (a.hash === '#' + current.id) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
    scheduled = false;
  }
  reader.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(highlight); }
  }, {passive:true});
  highlight();
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting}) => {
      if (isIntersecting) { target.querySelector('h2')?.classList.add('reveal'); reveal.unobserve(target); }
    }), {root:reader});
    sections.forEach(section => reveal.observe(section));
  }
}
