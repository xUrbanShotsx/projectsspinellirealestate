/* Sample project data — replace with real Spinelli projects. */
window.TYPES = {
  duplex: 'Duplexes',
  townhouse: 'Townhouses',
  apartments: 'Multi-level Apartments',
  mixed: 'Mixed Use & Commercial',
  land: 'Land Subdivision'
};
window.STATUSES = { selling: 'Now Selling', soon: 'Coming Soon', complete: 'Completed' };

window.PROJECTS = [
  { slug:'alder-row', name:'Alder Row', loc:'Suburb TBC', type:'townhouse', status:'selling', mood:'dusk', units:'14 townhouses', year:'2027', beds:'3–4 bed',
    short:'Fourteen light-filled three and four bedroom townhouses arranged around a shared landscaped laneway.',
    body:['Alder Row brings generous family living to a walkable pocket close to schools, parks and transport. Each residence is designed with double-height voids, private courtyards and a rooftop terrace.','A shared green laneway replaces the traditional driveway, creating a quiet, pedestrian-first street at the heart of the community.'],
    features:['Private courtyard and rooftop terrace to every home','Double garage with EV-ready charging','Engineered timber floors and stone benchtops','Shared landscaped laneway and communal herb garden'] },
  { slug:'marlow-duplexes', name:'Marlow Duplexes', loc:'Suburb TBC', type:'duplex', status:'selling', mood:'day', units:'8 duplexes (16 dwellings)', year:'2026', beds:'4 bed',
    short:'Eight architecturally designed duplex pairs with the scale and privacy of a standalone home.',
    body:['Marlow pairs two substantial residences under a single, sculpted roofline. Staggered upper levels and deep eaves deliver privacy, cross-ventilation and generous natural light.','Every dwelling has its own street address, garden and garage.'],
    features:['Separate titles and street frontages','North-facing living and alfresco areas','Passive solar design, 7.5+ star NatHERS rating','Landscaped front gardens by a registered designer'] },
  { slug:'the-parkline', name:'The Parkline', loc:'Suburb TBC', type:'apartments', status:'soon', mood:'dusk', units:'96 apartments', year:'2028', beds:'1–3 bed',
    short:'A nine-level residential address overlooking parkland, with rooftop dining and a resident wellness club.',
    body:['The Parkline rises above a leafy park edge with a slender, articulated façade of deep balconies and warm masonry tones.','Residents enjoy a rooftop garden, lap pool, gym and co-working lounge, all within a short walk of the station.'],
    features:['1, 2 and 3 bedroom apartments with large terraces','Rooftop garden, dining pavilion and BBQ terraces','Resident gym, pool and co-working lounge','Basement parking with EV charging and storage cages'] },
  { slug:'station-and-main', name:'Station & Main', loc:'Suburb TBC', type:'mixed', status:'soon', mood:'dawn', units:'6 retail · 3,200 m² office · 64 apartments', year:'2028', beds:'Mixed',
    short:'A mixed-use landmark combining street-level retail, boutique offices and apartments above.',
    body:['Station & Main activates the town centre with a fine-grain retail podium, a landscaped arcade and a commercial floor designed for growing businesses.','Above, sixty-four apartments take advantage of elevated outlooks and direct access to public transport.'],
    features:['Ground-floor retail and hospitality tenancies','Flexible A-grade commercial floorplates','64 apartments above the podium','Public arcade and plaza with outdoor dining'] },
  { slug:'wattle-rise', name:'Wattle Rise', loc:'Suburb TBC', type:'land', status:'selling', mood:'day', units:'42 residential lots', year:'2026', beds:'Lots 375–620 m²',
    short:'Forty-two titled residential lots in a master-planned estate with parks, tree-lined streets and walking trails.',
    body:['Wattle Rise offers the chance to build your own home in a thoughtfully planned community. Lots range from 375 m² to 620 m², with design guidelines that protect streetscape quality and long-term value.','Parks, a central playground and walking trails are delivered up-front.'],
    features:['Titled lots, ready to build','Underground power, NBN and sealed roads','Tree-lined streets and pocket parks','House-and-land packages available'] },
  { slug:'ferndale-terraces', name:'Ferndale Terraces', loc:'Suburb TBC', type:'townhouse', status:'complete', mood:'day', units:'10 townhouses', year:'2024', beds:'3 bed',
    short:'A completed collection of ten brick-and-timber terraces, fully sold and settled.',
    body:['Ferndale Terraces celebrates the neighbourhood’s heritage with warm brick, black steel and timber details, while delivering modern open-plan living.'],
    features:['100% sold','Delivered on time and on budget','Award-nominated medium-density design'] },
  { slug:'harbour-and-vine', name:'Harbour & Vine', loc:'Suburb TBC', type:'apartments', status:'complete', mood:'dawn', units:'58 apartments', year:'2023', beds:'1–3 bed',
    short:'Fifty-eight apartments across six levels, completed in 2023 with a landscaped podium garden.',
    body:['Harbour & Vine set a new standard for boutique apartment living in the area, with generous floorplans and a calm, textured façade.'],
    features:['100% sold','Landscaped podium garden','Concierge and secure parcel lockers'] },
  { slug:'kestrel-lane', name:'Kestrel Lane', loc:'Suburb TBC', type:'duplex', status:'complete', mood:'dusk', units:'6 duplexes (12 dwellings)', year:'2022', beds:'4 bed',
    short:'Six contemporary duplex pairs, completed and occupied.',
    body:['Kestrel Lane introduced a cohesive, low-rise streetscape with strong architectural character and quality finishes.'],
    features:['100% sold','Separate titles','Premium fixtures and fittings'] }
];

/* ---------- generated architectural illustrations (placeholders for photography) ---------- */
(function(){
  function rng(s){ return function(){ s=(s*9301+49297)%233280; return s/233280; }; }
  const MOODS = {
    day:  { s1:'#cfe0ea', s2:'#f6ebe2', ground:'#4a4540', glow:'#fff3c8', lit:.25 },
    dusk: { s1:'#3b2f4a', s2:'#e9a27f', ground:'#25201f', glow:'#ffd27a', lit:.7 },
    dawn: { s1:'#9fb2c9', s2:'#f7d6c0', ground:'#3b3533', glow:'#ffe2a8', lit:.5 }
  };
  const WALLS = ['#b4553d','#e8dccd','#3a3634','#c9a27a','#8a6a55','#efe6da','#6b3a2e'];
  function tree(x,y,r,c){ return `<rect x="${x-2}" y="${y-r*.4}" width="4" height="${r*.9}" fill="#2b2420"/><circle cx="${x}" cy="${y-r}" r="${r}" fill="${c}"/><circle cx="${x+r*.5}" cy="${y-r*.7}" r="${r*.7}" fill="${c}" opacity=".85"/>`; }
  function win(x,y,w,h,m,R){ const lit=R()<m.lit; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lit?m.glow:'#1f2a33'}" opacity="${lit?.95:.78}"/>`; }
  function scene(type,seed,mood){
    const R=rng(seed*7+3), m=MOODS[mood]||MOODS.day, g=440;
    let o=`<defs><linearGradient id="sk${seed}${type}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m.s1}"/><stop offset="1" stop-color="${m.s2}"/></linearGradient></defs>`;
    if(type==='land'){
      o+=`<rect width="800" height="560" fill="#b7c196"/>`;
      o+=`<rect x="0" y="262" width="800" height="36" fill="#7d7873"/><rect x="380" y="0" width="36" height="560" fill="#7d7873"/><rect x="0" y="262" width="800" height="2" fill="#f3e9dc" opacity=".5"/>`;
      [[40,40],[40,150]].forEach(()=>{});
      const lots=(x0,y0,cols,rows,w,h)=>{let s='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=x0+c*w,y=y0+r*h,b=R();s+=`<rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" fill="${b>.5?'#a9b682':'#c4cca4'}" stroke="#f3e9dc" stroke-width="1.5"/>`;if(b>.45){s+=`<rect x="${x+w*.25}" y="${y+h*.3}" width="${w*.5}" height="${h*.35}" fill="${WALLS[Math.floor(R()*WALLS.length)]}"/>`;}
        if(R()>.5)s+=`<circle cx="${x+w*.2}" cy="${y+h*.2}" r="7" fill="#5f7a4a"/>`;}return s;};
      o+=lots(24,16,5,3,70,80)+lots(24,300,5,3,70,80)+lots(430,16,5,3,70,80)+lots(430,300,5,3,70,80);
      o+=`<circle cx="396" cy="280" r="26" fill="#7d7873"/><circle cx="396" cy="280" r="10" fill="#8fa06f"/>`;
      return o;
    }
    o+=`<rect width="800" height="560" fill="url(#sk${seed}${type})"/>`;
    // distant skyline
    for(let i=0;i<9;i++){const w=50+R()*50,h=60+R()*120;o+=`<rect x="${i*95-10}" y="${g-h}" width="${w}" height="${h}" fill="#000" opacity=".08"/>`;}
    o+=`<rect y="${g}" width="800" height="120" fill="${m.ground}"/><rect y="${g+58}" width="800" height="3" fill="#f3e9dc" opacity=".35"/>`;
    if(type==='duplex'){
      for(let i=0;i<2;i++){const x=95+i*300,a=WALLS[(seed+i*2)%WALLS.length],b=WALLS[(seed+i*2+3)%WALLS.length];
        o+=`<rect x="${x}" y="${g-95}" width="270" height="95" fill="${a}"/><rect x="${x+(i?-10:40)}" y="${g-185}" width="230" height="90" fill="${b}"/>`;
        o+=`<rect x="${x+(i?-22:28)}" y="${g-192}" width="254" height="9" fill="#1d1a19"/>`;
        for(let k=0;k<3;k++)o+=win(x+(i?10:56)+k*66,g-170,48,60,m,R);
        o+=win(x+20,g-80,100,60,m,R)+`<rect x="${x+140}" y="${g-62}" width="100" height="62" fill="#26211f"/>`;
        o+=`<rect x="${x+130}" y="${g-95}" width="120" height="6" fill="#1d1a19"/>`;}
      o+=tree(60,g,28,'#4f6b3f')+tree(745,g,30,'#5c7a47')+tree(400,g,22,'#4f6b3f');
    } else if(type==='townhouse'){
      const n=5,w=124;for(let i=0;i<n;i++){const x=90+i*w,c=WALLS[(seed+i*3)%WALLS.length],h=210+(i%2)*26;
        o+=`<rect x="${x}" y="${g-h}" width="${w-3}" height="${h}" fill="${c}"/><rect x="${x-3}" y="${g-h-8}" width="${w+3}" height="9" fill="#1d1a19"/>`;
        for(let f=0;f<3;f++){o+=win(x+14,g-h+22+f*64,34,44,m,R)+win(x+66,g-h+22+f*64,34,44,m,R);if(f===1)o+=`<rect x="${x+10}" y="${g-h+22+f*64+46}" width="94" height="3" fill="#1d1a19"/>`;}
        o+=`<rect x="${x+44}" y="${g-48}" width="34" height="48" fill="#1d1a19"/>`;}
      o+=tree(62,g,26,'#4f6b3f')+tree(742,g,26,'#5c7a47');
    } else if(type==='apartments'){
      for(let t=0;t<2;t++){const x=t?520:90,w=t?190:130,h=t?220:180;o+=`<rect x="${x}" y="${g-h}" width="${w}" height="${h}" fill="${t?'#8a6a55':'#6b3a2e'}"/>`;}
      const x=250,w=270,h=370;o+=`<rect x="${x}" y="${g-h}" width="${w}" height="${h}" fill="#e8dccd"/><rect x="${x}" y="${g-h-8}" width="${w}" height="10" fill="#1d1a19"/>`;
      for(let r=0;r<10;r++){o+=`<rect x="${x}" y="${g-h+34+r*35}" width="${w}" height="3" fill="#1d1a19" opacity=".7"/>`;for(let c=0;c<5;c++)o+=win(x+14+c*51,g-h+12+r*35,38,22,m,R);}
      o+=`<rect x="${x+90}" y="${g-52}" width="90" height="52" fill="#1d1a19"/>`;
      o+=tree(220,g,24,'#4f6b3f')+tree(560,g,24,'#5c7a47')+tree(760,g,22,'#4f6b3f');
    } else if(type==='mixed'){
      o+=`<rect x="70" y="${g-110}" width="660" height="110" fill="#3a3634"/>`;
      for(let i=0;i<6;i++){const x=82+i*107;o+=`<rect x="${x}" y="${g-88}" width="94" height="88" fill="${m.glow}" opacity=".85"/><rect x="${x-4}" y="${g-100}" width="102" height="14" fill="${['#b4553d','#c9a27a','#6b3a2e'][i%3]}"/>`;}
      o+=`<rect x="250" y="${g-340}" width="300" height="230" fill="#efe6da"/><rect x="250" y="${g-346}" width="300" height="8" fill="#1d1a19"/>`;
      for(let r=0;r<6;r++){o+=`<rect x="250" y="${g-332+r*38}" width="300" height="2" fill="#1d1a19" opacity=".6"/>`;for(let c=0;c<7;c++)o+=win(x0(c),g-326+r*38,30,28,m,R);}
      function x0(c){return 262+c*41;}
      o+=`<rect x="560" y="${g-220}" width="170" height="110" fill="#8a6a55"/>`;
      o+=tree(50,g,24,'#4f6b3f')+tree(765,g,24,'#5c7a47');
    }
    return o;
  }
  window.art=function(type,seed,mood,cls){
    return `<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Artist impression" ${cls?`class="${cls}"`:''} xmlns="http://www.w3.org/2000/svg">${scene(type,seed||1,mood||'day')}</svg>`;
  };
})();
