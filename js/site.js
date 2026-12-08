(function(){
  const S=window.SITE;
  const b=document.querySelector('.burger'),nav=document.querySelector('.nav');
  b.onclick=()=>{b.classList.toggle('open',nav.classList.toggle('open'))};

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
