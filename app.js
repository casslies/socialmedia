const S = window.SITE, app = document.getElementById('app');
document.getElementById('resume').href = S.resumeLink;
const star = (c, st = '') => `<svg class="star ${c}" style="${st}"><use href="#star"/></svg>`;
const img = (src, color, label) => src ? `<img src="${src}" alt="${label}" loading="lazy">`
  : `<div class="ph" style="--c:${color || '#9bb35f'}"><span>${label}</span></div>`;

function home() {
  const chips = S.jobs.map((j, i) => `<a class="chip c${i}" href="#/work/${j.id}">${j.company}</a>`).join('');
  return `
  <section class="hero">
    <h1 class="logo">${S.name}</h1>
    <div class="polaroid">${img(S.polaroidImage, '#e58fa8', '')}${chips}</div>
    ${star('s1')}${star('s2')}${star('s3')}${star('s4')}
    <div class="pitch"><span class="the">The</span>
      <div><h2>${S.headline[0]}<br><em>${S.headline[1]}</em></h2><p>${S.subline}</p></div></div>
  </section>
  <section class="work">
    <h3><span>Previous work</span> I think you'll like</h3>
    <div class="grid">${S.jobs.map((j, i) => `
      <a class="card" href="#/work/${j.id}" style="--d:${i * 90}ms;--c:${j.color}">
        <div class="thumb">${img(j.image, j.color, j.company)}${star('spark')}</div>
        <b>${j.company}</b><span>${j.role}</span><i class="pill">${j.dates}</i>
      </a>`).join('')}</div>
  </section>
  <div class="wave"></div>${star('s5')}${star('s6')}`;
}

function post(p) {
  const el = p.link ? 'a href="' + p.link + '" target="_blank" rel="noopener"' : 'div';
  const end = p.link ? 'a' : 'div';
  return `<${el} class="post"><div class="pimg">${img(p.image, '#c9d99a', p.platform)}</div>
    <small>${p.platform}</small><p>${p.caption}</p></${end}>`;
}

function work(id) {
  const k = S.jobs.findIndex(j => j.id === id), j = S.jobs[k];
  if (!j) return home();
  const nx = S.jobs[(k + 1) % S.jobs.length];
  return `
  <article class="detail" style="--c:${j.color}">
    <a class="back" href="#/">&larr; All work</a>
    <header class="dhead">
      <div><h1>${j.company}</h1>${j.featured ? '<span class="badge">Featured role</span>' : ''}
        <h4>${j.role}</h4><i class="pill">${j.dates}</i><p>${j.summary}</p></div>
      <div class="dimg">${img(j.image, j.color, j.company)}${star('spark on')}</div>
    </header>
    ${j.stats.length ? `<div class="stats">${j.stats.map(s => `<div><b>${s.n}</b>${s.l}</div>`).join('')}</div>` : ''}
    ${j.projects.map(p => `
      <section class="proj"><div class="ptxt"><h2>${p.title}</h2><p>${p.blurb}</p>
        <div>${p.results.map(r => `<i class="pill big">${r}</i>`).join('')}</div></div>
        ${p.posts.length ? `<div class="posts">${p.posts.map(post).join('')}</div>` : ''}
      </section>`).join('')}
    <a class="next" href="#/work/${nx.id}">Next: ${nx.company} &rarr;</a>
  </article>`;
}

function about() {
  const a = S.about;
  return `<article class="detail"><a class="back" href="#/">&larr; Home</a>
    <h1 class="abt">About</h1><p class="lead">${a.text}</p>
    <div>${a.skills.map(s => `<i class="pill big">${s}</i>`).join('')}</div>
    <p><a class="next" href="mailto:${a.email}">Say hello</a></p></article>`;
}

function route() {
  const h = location.hash.replace('#/', '').split('/');
  app.innerHTML = h[0] === 'work' ? work(h[1]) : h[0] === 'about' ? about() : home();
  document.body.dataset.page = h[0] || 'home';
  window.scrollTo(0, 0);
  app.classList.remove('in'); void app.offsetWidth; app.classList.add('in');
}
addEventListener('hashchange', route); route();
