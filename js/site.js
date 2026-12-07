(function(){
  const page = document.body.dataset.page;
  const NAV = [['projects.html','Projects','projects'],['services.html','Services','services'],['about.html','About','about'],['contact.html','Contact','contact']];
  const header = `<header class="site-header"><div class="wrap">
    <a class="logo" href="index.html" aria-label="Spinelli Real Estate Projects"><b>S.</b><span>Spinelli Real Estate<br>Projects Division</span></a>
    <button class="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>
    <ul class="nav">${NAV.map(n=>`<li><a href="${n[0]}" class="${page===n[2]?'on':''}">${n[1]}</a></li>`).join('')}</ul>
  </div></header>`;
  const footer = `<footer class="site-footer"><div class="wrap">
    <div class="foot">
      <div><a class="logo" href="index.html"><b>S.</b></a><p style="color:var(--muted);margin-top:14px;max-width:300px">Spinelli Real Estate Projects Division. Designing, developing and delivering quality residential and mixed-use communities.</p></div>
      <div><h5>Projects</h5><ul>${Object.entries(window.TYPES).map(([k,v])=>`<li><a href="projects.html#${k}">${v}</a></li>`).join('')}</ul></div>
      <div><h5>Company</h5><ul><li><a href="services.html">Services</a></li><li><a href="about.html">About &amp; Team</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h5>Enquiries</h5><ul><li>projects@example.com</li><li>+61 0 0000 0000</li><li>Address to be confirmed</li></ul></div>
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} Spinelli Real Estate. All rights reserved.</span><span>Artist impressions are indicative only and subject to change.</span></div>
  </div></footer>`;
  document.body.insertAdjacentHTML('afterbegin',header);
  document.body.insertAdjacentHTML('beforeend',footer);
  const b=document.querySelector('.burger'),nav=document.querySelector('.nav');
  b.addEventListener('click',()=>{const o=nav.classList.toggle('open');b.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});

  window.reveal=function(){
    const els=document.querySelectorAll('.row:not(.in)');
    if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
    els.forEach(e=>io.observe(e));
  };
  window.seedOf=p=>window.PROJECTS.indexOf(p)+1;
  window.artOf=(p,cls)=>art(p.type,seedOf(p),p.mood,cls);

  // projects listing
  const list=document.getElementById('rows');
  if(list){
    let status='all',type='all';
    const hash=location.hash.slice(1); if(window.TYPES[hash])type=hash; if(window.STATUSES[hash])status=hash;
    const sb=document.getElementById('status'),tb=document.getElementById('types');
    sb.innerHTML=[['all','All Projects'],...Object.entries(window.STATUSES)].map(([k,v])=>`<button data-k="${k}">${v}</button>`).join('');
    tb.innerHTML=[['all','All types'],...Object.entries(window.TYPES)].map(([k,v])=>`<button data-k="${k}">${v}</button>`).join('');
    function render(){
      sb.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.k===status));
      tb.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.k===type));
      const items=window.PROJECTS.filter(p=>(status==='all'||p.status===status)&&(type==='all'||p.type===type));
      list.innerHTML=items.length?items.map(p=>`<article class="row">
        <a class="img" href="project.html?p=${p.slug}">${artOf(p)}</a>
        <div class="txt"><h2>${p.name}</h2><div class="loc">${p.loc}</div>
        <div class="tags"><span class="tag">${window.TYPES[p.type]}</span><span class="tag">${window.STATUSES[p.status]}</span></div>
        <p>${p.short}</p><p>${p.units} · ${p.beds}</p>
        <a class="btn" href="project.html?p=${p.slug}">Enquire</a></div></article>`).join(''):'<p class="empty">No projects in this category right now. Please check back soon.</p>';
      reveal();
    }
    sb.addEventListener('click',e=>{if(e.target.dataset.k){status=e.target.dataset.k;render()}});
    tb.addEventListener('click',e=>{if(e.target.dataset.k){type=e.target.dataset.k;render()}});
    render();
  }

  // home featured + types
  const feat=document.getElementById('featured');
  if(feat) feat.innerHTML=window.PROJECTS.filter(p=>p.status!=='complete').slice(0,3).map(p=>`<a class="card" href="project.html?p=${p.slug}"><div class="img">${artOf(p)}</div><h3>${p.name}</h3><div class="loc">${window.TYPES[p.type]} · ${window.STATUSES[p.status]}</div></a>`).join('');
  const tl=document.getElementById('typelist');
  if(tl) tl.innerHTML=Object.entries(window.TYPES).map(([k,v],i)=>`<li><a href="projects.html#${k}"><span class="n">0${i+1}</span><span class="t">${v}</span><span class="c">${window.PROJECTS.filter(p=>p.type===k).length} projects →</span></a></li>`).join('');
  const hero=document.getElementById('heroart');
  if(hero) hero.innerHTML=art('apartments',2,'dusk');

  // project detail
  const det=document.getElementById('detail');
  if(det){
    const p=window.PROJECTS.find(x=>x.slug===new URLSearchParams(location.search).get('p'))||window.PROJECTS[0];
    document.title=p.name+' — Spinelli Real Estate Projects';
    const alt=['day','dusk','dawn'].filter(x=>x!==p.mood);
    det.innerHTML=`<section class="hero"><div class="wrap"><div class="frame">${artOf(p)}<span class="cap">Artist impression</span></div></div></section>
    <div class="wrap"><div class="divider"><a href="#info" aria-label="Scroll"></a></div>
    <h1 class="page-title" id="info" style="padding-bottom:6px">${p.name}</h1>
    <p style="text-align:center;font-size:13px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:10px">${p.loc}</p>
    <div class="facts"><div><small>Type</small><b>${window.TYPES[p.type]}</b></div><div><small>Status</small><b>${window.STATUSES[p.status]}</b></div><div><small>Scale</small><b>${p.units}</b></div><div><small>Completion</small><b>${p.year}</b></div></div>
    <div class="split"><div><p class="eyebrow">About the project</p><h2 class="h2">${p.short}</h2></div>
    <div>${p.body.map(t=>`<p style="color:var(--muted);margin-bottom:16px;font-size:17px">${t}</p>`).join('')}<ul class="feat">${p.features.map(f=>`<li>${f}</li>`).join('')}</ul></div></div>
    <div class="gallery"><div class="g">${art(p.type,seedOf(p)+3,alt[0])}</div><div class="g">${art(p.type,seedOf(p)+5,alt[1])}</div><div class="g">${art(p.type,seedOf(p)+8,p.mood)}</div></div></div>
    <section class="block" style="margin-top:80px"><div class="wrap split"><div><p class="eyebrow">Register your interest</p><h2 class="h2">Enquire about ${p.name}</h2><p class="lead">Leave your details and our projects team will be in touch with pricing, plans and availability.</p></div>
    <form id="enq">${formFields(p.name)}</form></div></section>`;
    wire(document.getElementById('enq'));
  }
  const cf=document.getElementById('contactform');
  if(cf){cf.innerHTML=formFields('');wire(cf)}

  function formFields(proj){
    return `<div class="two"><div><label>Name</label><input required name="name"></div><div><label>Phone</label><input name="phone" type="tel"></div></div>
    <div><label>Email</label><input required type="email" name="email"></div>
    <div><label>Project of interest</label><select name="project"><option value="">General enquiry</option>${window.PROJECTS.map(p=>`<option ${p.name===proj?'selected':''}>${p.name}</option>`).join('')}</select></div>
    <div><label>Message</label><textarea name="msg"></textarea></div>
    <div><button class="btn solid" type="submit">Send enquiry</button></div><div class="ok">Thank you — your enquiry has been received. We’ll be in touch shortly.</div>`;
  }
  function wire(f){f.addEventListener('submit',e=>{e.preventDefault();/* TODO: connect to a form backend */f.querySelector('.ok').style.display='block';f.reset()})}
})();
