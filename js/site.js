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
  const projLinks=(window.PROJECTS||[]).map(p=>`<li><a href="projects.html#${p.slug}">${p.name}<small>${[p.suburb].filter(Boolean).join('')}</small></a></li>`).join('');
  const svcLinks=(window.SERVICES||[]).map((x,i)=>`<li><a href="services.html#s${i+1}">${x.title}</a></li>`).join('');
  document.body.insertAdjacentHTML('beforeend',`<footer class="site-footer" itemscope itemtype="https://schema.org/RealEstateAgent">
    <div class="ft-brand"><a href="index.html" aria-label="${S.name} home"><img src="img/brand/wordmark-black.png" alt="Spinelli" width="900" height="105"></a></div>
    <div class="ft-grid">
      <div class="ft-about"><h2>${S.name} <em>Project Marketing</em></h2>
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

  const grid=document.getElementById('grid');
  if(grid){
    const pills=document.getElementById('pills');let st='all';
    const used=Object.keys(STATUSES).filter(k=>PROJECTS.some(p=>p.status===k));
    pills.innerHTML=used.length>1?[['all','All'],...used.map(k=>[k,STATUSES[k]])].map(([k,v])=>`<button data-k="${k}">${v}</button>`).join(''):'';
    function render(){
      pills.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.k===st));
      if(!PROJECTS.length){grid.outerHTML='<p class="empty">New projects will be announced here soon.</p>';return}
      grid.innerHTML=PROJECTS.filter(p=>st==='all'||p.status===st).map(p=>`<a class="tile" id="${p.slug}" href="contact.html?project=${encodeURIComponent(p.name)}"><div class="ph">${p.image?`<img src="${p.image}" alt="${p.name}, ${p.suburb||''}" loading="lazy">`:art(p.type||'apartments',PROJECTS.indexOf(p)+1,'day')}<span class="view">ENQUIRE</span></div><h3>${p.name}${p.suburb?', '+p.suburb:''}</h3></a>`).join('');
    }
    window.renderProjects=render;
    pills.onclick=e=>{if(e.target.dataset.k){st=e.target.dataset.k;render()}};
    render();
  }
  const cf=document.getElementById('contactform');
  if(cf){
    const pre=new URLSearchParams(location.search).get('project')||'';
    cf.innerHTML=`<div class="two"><div><label>Name</label><input required name="name"></div><div><label>Phone</label><input name="phone" type="tel"></div></div>
    <div><label>Email</label><input required type="email" name="email"></div>
    <div><label>Project</label><select name="project"><option value="">General enquiry</option>${PROJECTS.map(p=>`<option ${p.name===pre?'selected':''}>${p.name}</option>`).join('')}</select></div>
    <div><label>Message</label><textarea name="msg"></textarea></div>
    <div><button class="btn solid" type="submit">Send</button></div><div class="ok">Thank you. Your enquiry has been received.</div>`;
    cf.onsubmit=e=>{e.preventDefault();/* TODO: connect to a form backend */cf.querySelector('.ok').style.display='block';cf.reset()};
  }
})();
