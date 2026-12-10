/* Renders every page from content.js, then wires up the lightbox and slider. No libraries. */
{
  const S = window.SITE, SZ = window.SIZES || {}, TXT = window.PROJECT_TEXT || {};
  const page = document.body.dataset.page;
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ext = (id) => (SZ[id] && SZ[id][2]) || 'jpg';
  const full = (id) => `img/${id}.${ext(id)}`;
  const thumb = (id) => `img/t/${id}.${ext(id)}`;
  const ratio = (id) => SZ[id] ? (SZ[id][0] / SZ[id][1]).toFixed(4) : 1.3333;
  const wh = (id) => SZ[id] ? ` width="${SZ[id][0]}" height="${SZ[id][1]}"` : '';
  const paras = (a) => (a || []).map(p => `<p>${esc(p)}</p>`).join('');
  const LI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.95c0-1.18-.02-2.7-1.65-2.7-1.65 0-1.9 1.29-1.9 2.62V21h-4z"/></svg>';
  const FB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46H16.6V4.45A20 20 0 0 0 14.3 4.3c-2.3 0-3.8 1.4-3.8 3.95v2.25H8v3h2.5V21z"/></svg>';
  const MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zm2 2v.4l7 4.6 7-4.6V7zm0 2.8V17h14V9.8l-7 4.6z"/></svg>';
  const PDF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M6 2h8l6 6v14H6zm7 1.5V9h5.5zM8.5 12h7v1.5h-7zm0 3h7v1.5h-7zm0 3h5v1.5h-5z"/></svg>';
  /* 3D model viewer (viewer.js brings it to life) */
  const viewer = (m) => !m ? '' : `<figure class="v3d" data-stl="${esc(m.src)}">
      <div class="v3d-stage"><p class="v3d-status">Loading model…</p></div>
      <div class="v3d-bar"><figcaption><strong>${esc(m.title)}</strong>${m.caption ? ` <span>${esc(m.caption)}</span>` : ''}</figcaption>
        <div class="v3d-tools" role="toolbar" aria-label="3D view controls">
          <button type="button" data-act="spin" aria-pressed="true">Spin</button>
          <button type="button" data-act="edges" aria-pressed="false">Edges</button>
          <button type="button" data-act="reset">Reset view</button>
          <button type="button" data-act="full">Full screen</button></div></div>
      <p class="v3d-hint">Drag to rotate, scroll or pinch to zoom, right-drag to pan.</p></figure>`;
  const docList = (d) => !d || !d.length ? '' : `<ul class="docs">${d.map(([t, f, info]) =>
      `<li><a href="${esc(f)}" target="_blank" rel="noopener">${PDF}<span><strong>${esc(t)}</strong><small>${esc(info || '')}</small></span></a></li>`).join('')}</ul>`;
  const proj = (p) => Object.assign({}, p, TXT[p.slug] || {});
  const projects = S.projects.map(proj);

  const nav = [['home','Home','index.html'],['about','About','about.html'],['portfolio','Portfolio','portfolio.html'],['contact','Contact','contact.html']];
  const active = page === 'project' ? 'portfolio' : page;
  const header = `<header class="site-head"><div class="wrap">
    <a class="brand" href="index.html">${esc(S.name)}</a>
    <nav class="nav" aria-label="Main">${nav.map(([k,n,h]) => `<a href="${h}"${k === active ? ' aria-current="page"' : ''}>${n}</a>`).join('')}
    <a class="icon" href="${esc(S.linkedin)}" aria-label="LinkedIn" target="_blank" rel="noopener">${LI}</a></nav></div></header>`;
  const footer = `<footer class="site-foot"><div class="wrap">&copy; ${new Date().getFullYear()} ${esc(S.name)}</div></footer>`;

  let main = '', title = `${S.name} | ${S.tagline}`;
  if (page === 'home') {
    main = `<h1 class="page-title wrap">${esc(S.name)} | ${esc(S.tagline)}</h1>
      <div class="slider"><div class="slides" data-gallery>${S.homeSlider.map((id, i) =>
        `<a href="${full(id)}"><img src="${thumb(id)}"${wh(id)} alt="Project photo ${i + 1}" loading="${i < 3 ? 'eager' : 'lazy'}"></a>`).join('')}</div>
      <button class="arrow prev" aria-label="Previous photos">&#8249;</button><button class="arrow next" aria-label="Next photos">&#8250;</button></div>
      <section class="home-about wrap"><h2>About ${esc(S.name)}</h2>${paras(S.homeAbout)}<p><a class="btn" href="contact.html">Get in touch</a></p></section>`;
  } else if (page === 'about') {
    title = `About | ${S.name}`;
    main = `<section class="photo-page"><div class="bg" style="background-image:url('${full(S.aboutBg)}')"></div>
      <div class="wrap"><h1 class="page-title">ABOUT</h1><div class="glass">${paras(S.about)}</div></div></section>`;
  } else if (page === 'portfolio') {
    title = `Portfolio | ${S.name}`;
    main = `<div class="wrap"><h1 class="page-title">My Portfolio</h1><p class="lede">${esc(S.portfolioIntro)}</p>
      <div class="masonry">${projects.map(p => `<a class="card" href="project.html?p=${p.slug}">
        <div class="thumb"><img src="${thumb(p.cover)}"${wh(p.cover)} alt="" loading="lazy"></div>
        <h3>${esc(p.title)}</h3><p>${esc((p.body || [''])[0])}</p></a>`).join('')}</div></div>`;
  } else if (page === 'project') {
    const slug = new URLSearchParams(location.search).get('p');
    const i = Math.max(0, projects.findIndex(p => p.slug === slug));
    const p = projects[i], prev = projects[i - 1], next = projects[i + 1];
    title = `${p.title} | ${S.name}`;
    const projNav = `<nav class="proj-nav" aria-label="Projects">${prev ? `<a href="project.html?p=${prev.slug}"><small>&#8249; Previous project</small>${esc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a href="project.html?p=${next.slug}" style="text-align:right"><small>Next project &#8250;</small>${esc(next.title)}</a>` : ''}</nav>`;
    /* Title + intro, cover beside a details panel, then text and photos side by side.
       Photos beyond rowPhotos (or beyond the number of paragraphs) go in a photo grid at the end. */
    const body = p.body || [], rest = body.slice(1), pics = p.gallery || [];
    const n = Math.min(pics.length, rest.length, p.rowPhotos || Infinity) || 1;
    const base = Math.floor(rest.length / n), extra = rest.length % n;
    let rows = '', k = 0, modelDone = !p.model;
    for (let c = 0; c < n; c++) {
      const size = base + (c < extra ? 1 : 0), chunk = rest.slice(k, k + size); k += size;
      const id = pics[c];
      if (!chunk.length && !id) continue;
      rows += `<section class="cs-row${c % 2 ? ' flip' : ''}${id ? '' : ' solo'}"${id ? ` style="--r:${ratio(id)}"` : ''}>
        <div class="cs-text">${paras(chunk)}</div>
        ${id ? `<a class="cs-pic" href="${full(id)}"><img src="${full(id)}"${wh(id)} alt="${esc(p.title)} photo ${c + 2}" loading="lazy"></a>` : ''}</section>`;
      if (!modelDone && k >= (p.model.after || 1)) { rows += `<section class="cs-model">${viewer(p.model)}</section>`; modelDone = true; }
    }
    if (!modelDone) rows += `<section class="cs-model">${viewer(p.model)}</section>`;
    const more = pics.slice(n);
    main = `<article class="cs" data-gallery>
      <header class="cs-head wrap"><a class="cs-back" href="portfolio.html">&#8249; All projects</a>
        <h1>${esc(p.title)}</h1>${body[0] ? `<p class="cs-lede">${esc(body[0])}</p>` : ''}</header>
      <section class="cs-intro wrap">
        <a class="cs-cover" href="${full(p.cover)}"><img src="${full(p.cover)}"${wh(p.cover)} alt="${esc(p.title)}"></a>
        <aside class="cs-facts"><dl>${p.meta.map(([kk, v]) => `<div><dt>${esc(kk)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          ${p.docs ? `<h2>Documents</h2>${docList(p.docs)}` : ''}</aside></section>
      <div class="cs-body wrap">${rows}
      ${p.highlights ? `<ul class="cs-stats" aria-label="Results">${p.highlights.map(([v, l]) => `<li><b>${esc(v)}</b><span>${esc(l)}</span></li>`).join('')}</ul>` : ''}
      ${more.length ? `<section class="cs-more"><h2 class="section-h">${esc(p.galleryTitle || 'More photos')}</h2><div class="gallery">${more.map((id, j) =>
        `<a href="${full(id)}" style="--r:${ratio(id)}"><img src="${thumb(id)}" alt="${esc(p.title)} photo ${n + j + 2}" loading="lazy"></a>`).join('')}<span class="fill"></span></div></section>` : ''}
      ${projNav}</div></article>`;
  } else if (page === 'contact') {
    title = `Contact | ${S.name}`;
    main = `<section class="photo-page"><div class="bg" style="background-image:url('${full(S.contactBg)}')"></div>
      <div class="wrap"><h1 class="page-title">Contact John</h1><div class="glass"><div class="contact-grid">
        <div><h3>Email</h3><p><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p></div>
        <div><h3>Find me online</h3><div class="socials">
          <a href="${esc(S.linkedin)}" aria-label="LinkedIn" target="_blank" rel="noopener">${LI}</a>
          <a href="${esc(S.facebook)}" aria-label="Facebook" target="_blank" rel="noopener">${FB}</a>
          <a href="mailto:${esc(S.email)}" aria-label="Email">${MAIL}</a></div></div>
        <div><h3>Résumé</h3><p><a class="btn" href="${esc(S.resume)}" target="_blank" rel="noopener">View my résumé (PDF)</a></p></div>
      </div><p>Please reach out with any questions about me or my projects.</p></div></div></section>`;
  }
  document.title = title;
  document.body.insertAdjacentHTML('afterbegin', header + `<main>${main}</main>` + (page === 'about' || page === 'contact' ? footer.replace('site-foot', 'site-foot flush') : footer));

  /* Lightbox */
  const lb = document.createElement('div');
  lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure><button class="x" aria-label="Close">&times;</button><button class="lp" aria-label="Previous photo">&#8249;</button><button class="ln" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(lb);
  const img = lb.querySelector('img'), cap = lb.querySelector('figcaption');
  let items = [], idx = 0, last = null;
  const show = (n) => {
    idx = (n + items.length) % items.length;
    img.src = items[idx].getAttribute('href');
    cap.textContent = (idx + 1) + ' / ' + items.length;
    [idx + 1, idx - 1].forEach(j => { new Image().src = items[(j + items.length) % items.length].getAttribute('href'); });
  };
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; if (last) last.focus(); };
  const PIC = 'a[href$=".jpg"],a[href$=".png"]';   /* only photo links open the lightbox */
  document.querySelectorAll('[data-gallery]').forEach(g => g.addEventListener('click', e => {
    const a = e.target.closest(PIC); if (!a) return;
    e.preventDefault(); items = [...g.querySelectorAll(PIC)]; last = a; show(items.indexOf(a));
    lb.classList.add('open'); document.body.style.overflow = 'hidden'; lb.querySelector('.x').focus();
  }));
  lb.querySelector('.x').onclick = close;
  lb.querySelector('.lp').onclick = () => show(idx - 1);
  lb.querySelector('.ln').onclick = () => show(idx + 1);
  lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'FIGURE') close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(idx - 1); else if (e.key === 'ArrowRight') show(idx + 1);
  });
  let sx = null;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); sx = null; });

  /* Home slider arrows */
  document.querySelectorAll('.slider').forEach(s => {
    const t = s.querySelector('.slides');
    s.querySelector('.prev').onclick = () => t.scrollBy({ left: -t.clientWidth * 0.8, behavior: 'smooth' });
    s.querySelector('.next').onclick = () => t.scrollBy({ left: t.clientWidth * 0.8, behavior: 'smooth' });
  });
}
