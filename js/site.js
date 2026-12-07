(function(){
  const S=window.SITE,page=document.body.dataset.page,P=window.PROJECTS||[];
  const q=new URLSearchParams(location.search);
  const NAV=[['projects.html','Projects','projects'],['services.html','Services','services'],['contact.html','Contact','contact']];
  const tel=(S.phone||'').replace(/[^\d+]/g,'').replace(/^0/,'+61');
  const o0=(S.offices||[])[0]||{};
  const tileSub=p=>[p.suburb].filter(Boolean).join('');
  const img=(p,cls)=>p.image?`<img src="${p.image}" alt="${p.name}, ${p.suburb||''}" loading="lazy">`:art(p.type||'apartments',P.indexOf(p)+1,'day');

  document.head.insertAdjacentHTML('beforeend','<link rel="icon" type="image/png" href="img/brand/favicon.png">');
  /* header + full-screen menu */
  document.body.insertAdjacentHTML('afterbegin',`<header class="site-header">
    <a class="logo" href="index.html" aria-label="${S.name} home"><img src="img/brand/monogram-white.png" alt="Spinelli"><span>Project Marketing</span></a>
    <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><i></i><i></i></button></header>
    <nav class="menu" id="menu" aria-label="Main"><ul><li><a href="index.html" class="${page==='home'?'on':''}">Home</a></li>${NAV.map(n=>`<li><a href="${n[0]}" class="${page===n[2]?'on':''}">${n[1]}</a></li>`).join('')}</ul>
    <div class="mi">${S.email?`<a href="mailto:${S.email}">${S.email}</a>`:''}${S.phone?`<a href="tel:${tel}">${S.phone}</a>`:''}${(o0.address||[]).length?`<span>${o0.address.join(', ')}</span>`:''}</div></nav>`);
  const b=document.querySelector('.burger'),menu=document.getElementById('menu');
  const setMenu=o=>{menu.classList.toggle('open',o);b.classList.toggle('open',o);b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
  b.onclick=()=>setMenu(!menu.classList.contains('open'));
  menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

  /* footer */
  const projLinks=P.map(p=>`<li><a href="project.html?p=${p.slug}">${p.name}<small>${tileSub(p)}</small></a></li>`).join('');
  const svcLinks=(window.SERVICES||[]).map((x,i)=>`<li><a href="services.html#s${i+1}">${x.title}</a></li>`).join('');
  document.body.insertAdjacentHTML('beforeend',`<footer class="site-footer" itemscope itemtype="https://schema.org/RealEstateAgent">
    <div class="ft-brand"><a href="index.html" aria-label="${S.name} home"><img src="img/brand/wordmark-white.png" alt="Spinelli" width="900" height="105"></a></div>
    <div class="ft-grid">
      <div><h2>${S.name}<em>Project Marketing</em></h2>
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

  /* projects listing (Boston-style grid) */
  const grid=document.getElementById('grid');
  if(grid){
    const pills=document.getElementById('pills');let st='all';
    const used=Object.keys(STATUSES).filter(k=>P.some(p=>p.status===k));
    pills.innerHTML=used.length>1?[['all','All'],...used.map(k=>[k,STATUSES[k]])].map(([k,v])=>`<button data-k="${k}">${v}</button>`).join(''):'';
    function render(){
      pills.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.k===st));
      const items=P.filter(p=>st==='all'||p.status===st);
      grid.innerHTML=items.map(p=>`<a class="tile" href="project.html?p=${p.slug}" id="${p.slug}"><div class="ph">${img(p)}<span class="view">VIEW</span></div><h3>${p.name}${p.suburb?', '+p.suburb:''}</h3></a>`).join('');
      if(!P.length)grid.outerHTML='<p class="empty">New projects will be announced here soon.</p>';
    }
    pills.onclick=e=>{if(e.target.dataset.k){st=e.target.dataset.k;render()}};
    render();
  }
  const heroEl=document.getElementById('hero');
  if(heroEl&&!heroEl.children.length)heroEl.innerHTML=S.heroImage?`<img src="${S.heroImage}" alt="">`:(P[0]?img(P[0]):'');

  /* home featured */
  const feat=document.getElementById('featured');
  if(feat)feat.innerHTML=P.filter(p=>p.image).slice(0,3).map(p=>`<a class="tile" href="project.html?p=${p.slug}"><div class="ph">${img(p)}<span class="view">VIEW</span></div><h3>${p.name}${p.suburb?', '+p.suburb:''}</h3></a>`).join('');

  /* project detail */
  const det=document.getElementById('detail');
  if(det){
    const p=P.find(x=>x.slug===q.get('p'))||P[0];
    if(!p){det.innerHTML='<p class="empty">Project not found.</p>';return}
    document.title=`${p.name}, ${p.suburb} — Spinelli Real Estate Project Marketing`;
    const md=document.querySelector('meta[name="description"]');if(md)md.content=(p.description||[''])[0];
    const can=document.querySelector('link[rel="canonical"]');if(can)can.href=location.origin+location.pathname+'?p='+p.slug;
    const fact=(k,v)=>v?`<div><small>${k}</small><b>${v}</b></div>`:'';
    det.innerHTML=`<section class="phero"><img src="${p.image}" alt="${p.name}, ${p.suburb}"><h1>${p.name}</h1></section>
    <div class="pdet"><div><h2>${p.suburb||p.name}</h2></div><div><p class="lead-serif">${(p.description||[''])[0]}</p></div></div>
    <div class="facts">${fact('Status',STATUSES[p.status])}${fact('Type',TYPES[p.type])}${fact('Homes',p.homes)}${fact('Storeys',p.storeys)}${fact('Completed',p.year)}</div>
    ${p.details?`<div class="pdet"><div><h2>About</h2></div><div><p class="muted">${p.details}</p>${(p.timeline||[]).length?`<ul class="tl">${p.timeline.map(t=>`<li><span>${t.label}</span><span>${t.date}</span></li>`).join('')}</ul>`:''}</div></div>`:''}
    ${(p.gallery||[]).length?`<div class="gal">${p.gallery.map((g,i)=>`<img src="${g}" alt="${p.name} image ${i+1}" loading="lazy">`).join('')}</div>`:''}
    <section class="pcta"><h2>Enquire about ${p.name}</h2><a class="btn solid" href="contact.html?project=${encodeURIComponent(p.name)}">Enquire</a></section>`;
    const nx=P[(P.indexOf(p)+1)%P.length];
    if(P.length>1)det.insertAdjacentHTML('beforeend',`<div class="sec-h"><h2>Next project</h2><a href="projects.html">All projects</a></div><div class="grid three" style="grid-template-columns:repeat(2,1fr)"><a class="tile" href="project.html?p=${nx.slug}"><div class="ph">${img(nx)}<span class="view">VIEW</span></div><h3>${nx.name}, ${nx.suburb}</h3></a></div>`);
  }

  /* contact form */
  const cf=document.getElementById('contactform');
  if(cf){
    const pre=q.get('project')||'';
    cf.innerHTML=`<div class="two"><div><label for="f-name">Name</label><input id="f-name" required name="name"></div><div><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel"></div></div>
    <div><label for="f-email">Email</label><input id="f-email" required type="email" name="email"></div>
    <div><label for="f-proj">Project</label><select id="f-proj" name="project"><option value="">General enquiry</option>${P.map(p=>`<option ${p.name===pre?'selected':''}>${p.name}</option>`).join('')}</select></div>
    <div><label for="f-msg">Message</label><textarea id="f-msg" name="msg"></textarea></div>
    <div><button class="btn solid" type="submit">Send</button></div><div class="ok" role="status">Thank you. Your enquiry has been received.</div>`;
    cf.onsubmit=e=>{e.preventDefault();/* TODO: connect to a form backend */cf.querySelector('.ok').style.display='block';cf.reset()};
  }
})();
