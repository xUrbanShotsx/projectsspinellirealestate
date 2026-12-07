(function(){
  const S=window.SITE,page=document.body.dataset.page;
  const NAV=[['projects.html','Projects','projects'],['services.html','Services','services'],['contact.html','Contact','contact']];
  const initial=(S.name||'S').trim()[0]+'.';
  document.head.insertAdjacentHTML('beforeend','<link rel="icon" type="image/png" href="img/brand/favicon.png">');
  document.body.insertAdjacentHTML('afterbegin',`<header class="site-header"><div class="in">
    <a class="logo" href="index.html" aria-label="${S.name}"><img class="mono" src="img/brand/monogram-black.png" alt="Spinelli"><span>Project Marketing</span></a>
    <button class="burger" aria-label="Menu"><i></i><i></i></button>
    <ul class="nav">${NAV.map(n=>`<li><a href="${n[0]}" class="${page===n[2]?'on':''}">${n[1]}</a></li>`).join('')}</ul></div></header>`);
  const o0=(S.offices||[])[0]||{};
  const addr=(o0.address||[]).join(', ');
  const tel=(S.phone||'').replace(/[^\d+]/g,'').replace(/^0/,'+61');
  const projLinks=(window.PROJECTS||[]).map(p=>`<li><a href="project.html?p=${p.slug}">${p.name}<small>${[p.suburb].filter(Boolean).join('')}</small></a></li>`).join('');
  const svcLinks=(window.SERVICES||[]).map((x,i)=>`<li><a href="services.html#s${i+1}">${x.title}</a></li>`).join('');
  document.body.insertAdjacentHTML('beforeend',`<footer class="site-footer" itemscope itemtype="https://schema.org/RealEstateAgent">
        <div class="ft-grid">
      <div class="ft-about"><h2><a href="index.html" aria-label="${S.name} home"><img src="img/brand/wordmark-black.png" alt="Spinelli" width="900" height="105"></a><em>Project Marketing</em></h2>
        <p>Specialist project marketing and off-the-plan sales for residential and mixed-use developments across the Illawarra and South Coast of NSW.</p></div>
      <nav aria-label="Projects"><h3>Projects</h3><ul>${projLinks}<li><a href="projects.html">All projects</a></li></ul></nav>
      <nav aria-label="Services"><h3>Services</h3><ul>${svcLinks}</ul></nav>
      <div><h3>Contact</h3><address>
        <strong itemprop="name">${S.name} Projects</strong>
        <span itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">${(o0.address||[]).map(l=>`<span>${l}</span>`).join('')}</span>
        ${S.phone?`<a href="tel:${tel}" itemprop="telephone">${S.phone}</a>`:''}
        ${S.email?`<a href="mailto:${S.email}" itemprop="email">${S.email}</a>`:''}
        <a class="btn" href="contact.html">Enquire</a></address></div>
    </div>
    <div class="ft-base"><span>© ${new Date().getFullYear()} ${S.name}. All rights reserved.</span><span>Renders and images are indicative only.</span><a href="#top">Back to top ↑</a></div>
  </footer>`);
  const b=document.querySelector('.burger'),nav=document.querySelector('.nav');
  b.onclick=()=>{b.classList.toggle('open',nav.classList.toggle('open'))};

  const heroEl=document.getElementById('hero');
  if(heroEl&&!heroEl.children.length) heroEl.innerHTML=S.heroImage?`<img src="${S.heroImage}" alt="">`:art('apartments',2,'dusk');


  /* project tile (grid + carousel) — links to the project page */
  function tileHTML(p){return `<a class="tile" id="${p.slug}" href="project.html?p=${p.slug}"><div class="ph">${p.image?`<img src="${p.image}" alt="${p.name}, ${p.suburb||''}" loading="lazy">`:art(p.type||'apartments',PROJECTS.indexOf(p)+1,'day')}<span class="view">VIEW</span></div><h3>${p.name}${p.suburb?', '+p.suburb:''}</h3></a>`}
  window.tileHTML=tileHTML;

  /* individual project page */
  const pj=document.getElementById('proj');
  if(pj){
    const slug=new URLSearchParams(location.search).get('p');
    const p=PROJECTS.find(x=>x.slug===slug), d=(window.PAGES||{})[slug];
    if(!p||!d){pj.innerHTML='<section class="pj-info"><h2>Project not found</h2><div><p class="lead-serif">We couldn\u2019t find that project.</p><a class="btn" href="projects.html">All projects</a></div></section>';}
    else{
      const full=SITE.name+' '+SITE.tagline, title=`${p.name}, ${p.suburb} — ${SITE.name} Project Marketing`;
      document.title=title;
      const setm=(sel,v)=>{const e=document.querySelector(sel);if(e)e.setAttribute('content',v)};
      setm('meta[name="description"]',d.headline+' '+d.intro);
      const can=document.querySelector('link[rel="canonical"]'); if(can)can.href='https://projects.spinellirealestate.com.au/project?p='+slug;
      const img=(src,alt)=>`<img src="${src}" alt="${alt}" loading="lazy">`;
      const media=m=>!m?'':m.layout==='full'?`<div class="pj-full">${img(m.imgs[0],p.name)}</div>`:m.layout==='inset'?`<div class="pj-inset">${img(m.imgs[0],p.name)}</div>`:`<div class="pj-pair">${m.imgs.map(x=>img(x,p.name)).join('')}</div>`;
      const others=PROJECTS.filter(x=>x.slug!==slug);
      pj.innerHTML=`
      <section class="pj-hero"><img src="${d.hero}" alt="${p.name}, ${p.suburb}"><h1>${p.name}<span>${p.suburb}</span></h1></section>
      <section class="pj-info">
        <dl class="pj-facts"><div><dt>Address</dt><dd>${d.address}</dd></div><div><dt>Project type</dt><dd>${d.category}</dd></div><div><dt>Status</dt><dd>${STATUSES[p.status]||''}</dd></div>${d.price?`<div><dt>Details</dt><dd>${d.price}</dd></div>`:''}</dl>
        <div><h2>${d.headline}</h2><p class="lead-serif">${d.intro}</p>${p.status==='selling'||p.status==='soon'?`<a class="btn" href="contact.html?project=${encodeURIComponent(p.name)}">Enquire</a>`:`<a class="btn" href="contact.html">Contact our team</a>`}</div>
      </section>
      ${media(d.lead)}
      ${d.sections.map(s=>`<section class="pj-sec"><h3>${s.h}</h3><p class="lead-serif">${s.p}</p></section>${media(s.media)}`).join('')}
      <section class="pj-more"><div class="pj-more-h"><h2>Projects</h2><div class="pj-arrows"><button type="button" aria-label="Previous" data-d="-1">&larr;</button><button type="button" aria-label="Next" data-d="1">&rarr;</button></div></div>
        <div class="pj-track" id="pjtrack">${others.map(tileHTML).join('')}</div></section>`;
      const tr=document.getElementById('pjtrack');
      pj.querySelectorAll('.pj-arrows button').forEach(b=>b.onclick=()=>tr.scrollBy({left:+b.dataset.d*tr.clientWidth*.8,behavior:'smooth'}));
    }
  }
  const grid=document.getElementById('grid');
  if(grid){
    function render(){
      if(!PROJECTS.length){grid.outerHTML='<p class="empty">New projects will be announced here soon.</p>';return}
      grid.innerHTML=PROJECTS.map(tileHTML).join('');
    }
    window.renderProjects=render;
    render();
  }
  const cf=document.getElementById('contactform');
  if(cf){
    const pre=new URLSearchParams(location.search).get('project')||'';
    cf.innerHTML=`<div class="two"><div><label>Name</label><input required name="name"></div><div><label>Phone</label><input name="phone" type="tel"></div></div>
    <div><label>Email</label><input required type="email" name="email"></div>
    <div><label id="f-proj-l">Project</label><div class="dd" id="dd"><input type="hidden" name="project" value="${pre}"><button type="button" class="dd-btn" id="dd-btn" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="f-proj-l dd-btn"><span class="dd-val">${pre||'General enquiry'}</span><svg width="14" height="8" viewBox="0 0 14 8" aria-hidden="true"><path d="M1 1l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button><ul class="dd-list" role="listbox" aria-labelledby="f-proj-l" tabindex="-1">${[''].concat(PROJECTS.map(p=>p.name)).map(n=>`<li role="option" data-v="${n}" aria-selected="${n===pre}">${n||'General enquiry'}</li>`).join('')}</ul></div></div>
    <div><label>Message</label><textarea name="msg"></textarea></div>
    <div><button class="btn solid" type="submit">Send</button></div><div class="ok">Thank you. Your enquiry has been received.</div>`;
    (function(){const dd=document.getElementById('dd'),btn=document.getElementById('dd-btn'),list=dd.querySelector('.dd-list'),val=dd.querySelector('.dd-val'),inp=dd.querySelector('input'),opts=[...list.children];let idx=Math.max(0,opts.findIndex(o=>o.dataset.v===pre));
      const open=o=>{dd.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);if(o){mark(idx);setTimeout(()=>list.focus(),30)}};
      const mark=i=>{idx=(i+opts.length)%opts.length;opts.forEach((o,k)=>o.classList.toggle('hl',k===idx));opts[idx].scrollIntoView({block:'nearest'})};
      const pick=i=>{idx=i;inp.value=opts[i].dataset.v;val.textContent=opts[i].textContent;opts.forEach((o,k)=>o.setAttribute('aria-selected',k===i));dd.classList.remove('open');btn.setAttribute('aria-expanded',false);btn.focus()};
      btn.onclick=()=>open(!dd.classList.contains('open'));
      opts.forEach((o,i)=>{o.onclick=()=>pick(i);o.onmousemove=()=>mark(i)});
      list.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();mark(idx+1)}else if(e.key==='ArrowUp'){e.preventDefault();mark(idx-1)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(idx)}else if(e.key==='Escape'||e.key==='Tab'){dd.classList.remove('open');btn.setAttribute('aria-expanded',false);btn.focus()}};
      btn.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open(true)}};
      document.addEventListener('click',e=>{if(!dd.contains(e.target)){dd.classList.remove('open');btn.setAttribute('aria-expanded',false)}});
      cf.addEventListener('reset',()=>{inp.value='';val.textContent='General enquiry';idx=0;opts.forEach((o,k)=>o.setAttribute('aria-selected',k===0))});
    })();
    cf.onsubmit=e=>{e.preventDefault();/* TODO: connect to a form backend */cf.querySelector('.ok').style.display='block';cf.reset()};
  }
})();
