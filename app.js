const pages=['home','research','pi','members','publications','news',/* 'facilities', */'recent-activities','contact'];
const labels = {
  "home": "Home",
  "research": "Research",
  "pi": "PI",
  "members": "Members",
  "publications": "Publications",
  "news": "News",
  "facilities": "Facilities",
  "recent-activities": "Activities",
  "contact": "Join Us / Contact"
};
let current='home', anim=0;
const E=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const $=s=>document.querySelector(s);

function pageHead(name,description,action=''){return '<section class="pagehead"><div class="wrap"><p class="eyebrow">NANO LAB · KIST</p><h1>'+labels[name]+'</h1><p>'+description+'</p>'+action+'</div></section>'}
const newsRows=n=>news.slice(0,n).map(v=>'<div class="newsrow"><time>'+v[0]+'</time><p>'+v[1]+'</p></div>').join('');
function home(){
 return `<section class="intro"><div class="wrap">
 <p class="affiliation">${lab.name} <span>${lab.institution}</span></p>
 <h1>${headline.title}</h1>
 <p class="summary">${overview.summary}</p>
 </div></section>
 <section class="wrap updates"><div class="section-title"><h2>${'Latest News'}</h2><a href="#news">${'All news'} →</a></div>${newsRows(5)}</section>`;
}
function selectedPaper(id){
 const paper=PUBLICATIONS.find(p=>p.id===id);
 return `<li><a href="${E(paper.link)}" target="_blank" rel="noopener noreferrer">${formulaText(E(paper.title))}</a><small>${E(paper.journal)} · ${paper.year}</small></li>`;
}
function research(){
 const content=topics.map((topic,i)=>`
   <section class="topic">
     <div class="topic-heading"><span aria-hidden="true">0${i+1}</span><h2>${topic.title}</h2></div>
     <div class="topic-body">
       <div class="focus-line">${topic.focus}</div>
       <p>${topic.intro}</p><p>${topic.example}</p>
       ${topic.figure ? `<figure class="topic-visual"><img loading="lazy" decoding="async" src="${E(topic.figure.src)}" alt="${E(topic.figure.alt)}"></figure>` : ''}
       <div class="selected">
         <h3>Selected publications</h3>
         <ul>${topic.papers.map(selectedPaper).join('')}</ul>
       </div>
     </div>
   </section>`).join('');
 return pageHead('research',researchIntro)+
   '<div class="wrap topics">'+content+'</div>';
}

function pi(){
 const sections=cv.map(([section,rows])=>'<h2>'+section+'</h2><div class="timeline'+(section==='Awards and fellowships'?' awards':'')+'">'+rows.map(([date,title,advisor])=>
  '<div><span class="period">'+date+(date.endsWith('–')?'present':'')+'</span><h3>'+title+'</h3>'+
  (advisor?'<p>'+'Advisor'+' · '+E(advisor)+'</p>':'')+'</div>').join('')+'</div>').join('');
 return pageHead('pi','Principal Investigator')+'<section class="wrap profile"><div><img class="pi-portrait" src="images/members/yangjin-lee.webp" alt="Yangjin Lee" width="540" height="720"><p class="eyebrow">Principal Investigator</p><h2>'+profile.name+'</h2><p class="pi-role">'+E(profile.position)+'<span>'+E(profile.affiliation)+'</span></p><p><a href="mailto:'+E(labContact.email)+'">'+E(labContact.email)+'</a></p><p><a href="tel:'+labContact.phone.replace(/[^+0-9]/g,"")+'">'+E(labContact.phone)+'</a></p></div><div>'+sections+'</div></section>'
}
function members(){return pageHead('members','Our team at the Nanomaterials Research Lab.')+'<section class="white"><div class="wrap"><div class="section-title"><h2>'+'Current members'+'</h2></div><div class="grid student-grid">'+currentMembers.map(person =>
    `<article class="card card-body"><div class="avatar">${E(person.initials)}</div><h3>${E(person.name)}</h3><p>${E(person.role)}${person.institution ? `<br><span>${E(person.institution)}</span>` : ""}</p><p>${E(person.period)}</p></article>`
  ).join('')+'</div><h3 class="minor">'+'Alumni'+'</h3>'+alumni.map(person =>
    `<div class="list">${E(person.name)} | ${E(person.institution)} | ${E(person.period)}</div>`
  ).join('')+'<div class="callout"><h2>'+'Join our lab'+'</h2><p>'+'Interested in low-dimensional materials? Contact us.'+'</p><a href="#contact">'+'Contact the lab'+'</a></div></div></section>'}
function publications(){const scholar='<a class="scholar" href="https://scholar.google.com/citations?hl='+'en'+'&amp;user=GUnuFj8AAAAJ" target="_blank" rel="noopener noreferrer">'+'Yangjin Lee on Google Scholar'+' <span aria-hidden="true">↗</span></a>';
 return pageHead('publications','A complete research publication record, organized by year.',scholar)+'<section class="wrap"><div class="filters"><input id="q" type="search" placeholder="'+'Search titles, authors or journals…'+'" aria-label="Search publications"><select id="kind" aria-label="Authorship"><option value="">'+'All publications'+'</option><option value="lead">'+'First / Corresponding Author'+'</option></select></div><div id="years" role="group" aria-label="'+'Jump to year'+'"></div><p aria-live="polite" class="pcount" id="pcount"></p><div id="publist"></div></section>'}
const journals=['Micron','Appl. Microsc.','Adv. Funct. Mater.','ACS Mater. Lett.','J. Am. Chem. Soc.','ACS Nano','Adv. Mater.','Nano Convergence','npj 2D Mater. Appl.','Nanoscale','Nano Lett.','Angew. Chem. Int. Ed.','Sci. Adv.','Curr. Appl. Phys.','Small','Commun. Mater.','Chem. Mater.','ACS Appl. Mater. Interfaces','J. Phys. Chem. Lett.','Nature Commun.','Sci. Rep.','Adv. Sci.','Carbon','RSC Adv.','Mater. Lett.','J. Solid State Chem.','Appl. Phys. Lett.','J. Alloys Compd.','Nanoscale Res. Lett.','J. Mater. Chem. C','ACS Omega','FlatChem','Nano Res.','J. Phys. D: Appl. Phys.','Carbon lett.','Adv. Elect. Mater.','Adv. Bio.','Adv. Mater. Inter.'];
function formulaText(text){
 return text.replace(/\b(CrX|SiX|GeX|MX|MoTe|MoS|MoSe|WSe|SiO|HfO|NbS|TaS|CsPbBr|C)(60|[23])\b|\(Si–Ge\)X2|Ga2O3|SnSe\(1−x\)Sx|SnSxSe2−x/g,
   token=>token.replace(/\(1−x\)|2−x|x|\d+/g,'<sub>$&</sub>'));
}
function searchKey(text){
 return text.normalize('NFKC').toLowerCase().replace(/[−–]/g,'-').replace(/([a-z])\s+(?=\d)/g,'$1').replace(/\s*=\s*/g,'=');
}
function bib(c){let v=formulaText(E(c)).replace(/\bYang\s?jin Lee\s?[†*]*/gi,m=>'<strong>'+m.trim()+'</strong>'); 
 // Match a complete journal after the title, including prefixes such as ACS.
 let at = -1, journal = '';
 for (const name of journals) {
   const start = v.lastIndexOf(', ' + name) + 2;
   if (start < 2 || start < at || (start === at && name.length <= journal.length)) continue;
   if (!/^,?\s+(?:\d|e[a-z]*\d|in press)/i.test(v.slice(start + name.length))) continue;
   at = start;
   journal = name;
 }
 if (at >= 0) {
   const details = v.slice(at + journal.length).replace(/^,?\s+/, '');
   v = v.slice(0, at) + '<strong><em>' + journal + '</em></strong>, ' + details;
 }
 return v.replace(/\([^()]*(?:Equal contribution|Corresponding Author)[^()]*\)/gi,m=>'<strong class="author-note">'+m+'</strong>')}
function isLeadAuthor(citation){
 const author=/(^|,)\s*(?:and\s+)?Yang[\s-]*jin\s+Lee\b((?:\s*[†*])*)/i.exec(citation);
 if(!author) return false;
 const marks=author[2];
 return author.index===0 || marks.includes('*') ||
   (marks.includes('†') && /†\s*equal\s+contributions?\b/i.test(citation));
}
function showPubs(){let q=searchKey($('#q').value.trim()),k=$('#kind').value;let items=PUBLICATIONS.filter(p=>(!q||searchKey(p.citation).includes(q))&&(!k||isLeadAuthor(p.citation)));
 // Keep career milestones fixed and give each year from 2025 its own shortcut.
 const targets=new Map();
 for(const {year} of items){
   const label=year>=2025 ? String(year) : year>=2021 ? '2021–2024' : 'Before 2021';
   if(!targets.has(label) || year>targets.get(label)) targets.set(label,year);
 }
 $('#years').replaceChildren(...Array.from(targets,([label,year])=>{
   const button=document.createElement('button');
   button.type='button';
   button.textContent=label;
   button.onclick=()=>{
     const heading=document.getElementById('year-'+year);
     heading.style.scrollMarginTop=($('header').offsetHeight+16)+'px';
     heading.focus({preventScroll:true});
     heading.scrollIntoView({block:'start'});
   };
   return button;
 }));
 $('#pcount').textContent=items.length+' of '+PUBLICATIONS.length+' publications';
 const headings=new Map(Array.from(targets,([label,year])=>[year,label]));
 let out='';
 for(const p of items){
   if(headings.has(p.year)){
     out+='<h2 class="pubyear" tabindex="-1" id="year-'+p.year+'">'+headings.get(p.year)+'</h2>';
     headings.delete(p.year);
   }
   out+='<div class="pubrow"><div class="pubnum">['+p.id+']</div><p>'+bib(p.citation)+'</p>'+(p.link?'<a target="_blank" rel="noopener" href="'+E(p.link)+'">'+'Link'+'</a>':'<span class="flag">In press</span>')+'</div>'}$('#publist').innerHTML=out||'<p class="empty">'+'No matching publications.'+'</p>'}
function newsPage(){
  return pageHead('news','Updates from our laboratory: papers, conference presentations and people.')+
    '<section class="wrap">'+newsRows(news.length)+'</section>';
}
function activityPage(){
  let year = '';
  const items = activities.map(item => {
    const y = item.date.slice(0,4);
    const heading = y === year ? '' : `<h2>${E(y)}</h2>`;
    year = y;
    const month = new Date(item.date+'-01T00:00:00Z').toLocaleString('en-US',{month:'long',year:'numeric',timeZone:'UTC'});
    return `${heading}<article class="meeting">
      <time datetime="${E(item.date)}">${month}</time>
      <div><h3>${E(item.title)}</h3><span>${E(item.location)}</span>
      <p>${E(item.description)}</p>
      ${item.photo ? `<img loading="lazy" src="images/activities/${encodeURIComponent(item.photo)}" alt="${E(item.alt)}">` : ''}</div>
    </article>`;
  }).join('');
  return pageHead('recent-activities','A year-by-year record of our group’s conference presentations, invited talks and other activities.')+
    '<section class="wrap meetings">'+items+'</section>';
}
function facilities(){return pageHead('facilities','Materials synthesis and atomic-scale analysis infrastructure.')+'<section class="wrap"><div class="grid">'+groups.map(g=>'<article class="card card-body"><h3>'+g[0]+'</h3>'+g[1].map(v=>'<p class="list">'+v+'</p>').join('')+'</article>').join('')+'</div><p class="draft">'+'Shared facilities are operated at KIST Jeonbuk. Equipment photos will be migrated separately.'+'</p></section>'}
function contact(){return pageHead('contact','Explore opportunities to work with us.')+'<section class="wrap"><div class="profile"><div><h2>'+'Join Nano Lab'+'</h2><p>'+labContact.invitation+'</p><a class="btn" href="mailto:'+E(labContact.email)+'">'+'Email Yangjin Lee'+'</a></div><div><h2>'+'Contact'+'</h2><p>'+labContact.institution+'</p><p>'+E(labContact.address)+'</p><p>'+E(labContact.phone.replaceAll(" ","-"))+'<br>'+E(labContact.email)+'</p></div></div></section>'}
function renderNav() {
  const link = p => `<a href="#${p}" class="${current===p || (p==='home' && current==='news') ? 'active' : ''}"${current===p ? ' aria-current="page"' : ''}>${labels[p]}</a>`;
  function dropdown(id, title, items) {
    return `<div class="nav-group" id="${id}-menu">
      ${id==='home' ? link('home') : ''}
      <button type="button" class="nav-toggle ${items.includes(current)?'active':''}" aria-label="${title || 'News submenu'}" aria-expanded="false" aria-controls="${id}-panel">${title}</button>
      <div class="nav-panel" id="${id}-panel" hidden>${items.map(link).join('')}</div>
    </div>`;
  }
  const nav = $('#nav');
  nav.innerHTML = [dropdown('home','',['news']),link('research'),link('pi'),link('members'),
    link('publications'),link('recent-activities'),link('contact')].join('');
  for (const group of nav.querySelectorAll('.nav-group')) {
    const button = group.querySelector('button'), panel = group.querySelector('.nav-panel');
    let pinned = false;
    function show(open) {
      if (open) for (const other of nav.querySelectorAll('.nav-group')) {
        if (other !== group) other.closeMenu();
      }
      if (!open) pinned = false;
      panel.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
    }
    group.closeMenu = () => show(false);
    group.onpointerenter = e => { if (e.pointerType==='mouse') show(true); };
    group.onpointerleave = e => {
      if (e.pointerType==='mouse' && !pinned && !panel.contains(document.activeElement)) show(false);
    };
    button.onclick = () => { pinned = !pinned; show(pinned); };
    group.onclick = e => { if (e.target.closest('a')) show(false); };
    group.onfocusout = e => { if (e.relatedTarget && !group.contains(e.relatedTarget)) show(false); };
    group.onkeydown = e => {
      if (e.key==='Escape') { show(false); button.focus(); }
      if (e.key==='ArrowDown' || e.key==='ArrowUp') {
        e.preventDefault();
        show(true);
        const links = [...panel.querySelectorAll('a')];
        const i = links.indexOf(document.activeElement);
        links[e.key==='ArrowDown' ? (i+1)%links.length : i<=0 ? links.length-1 : i-1].focus();
      }
    };
  }
}
window.addEventListener('pointerdown', e => {
  for (const group of document.querySelectorAll('.nav-group')) {
    if (!group.contains(e.target)) group.closeMenu();
  }
});
function render(){cancelAnimationFrame(anim);current=location.hash.slice(1)||'home';if(current==='people')current='members';if(!pages.includes(current))current='home';renderNav();$('#foot').textContent='Korea Institute of Science and Technology · Jeonbuk';$('#main').innerHTML=({home,research,pi,members,publications,news:newsPage,"recent-activities":activityPage,facilities,contact}[current])();if(current==='publications'){for(const k of ['#q','#kind'])$(k).addEventListener(k==='#q'?'input':'change',showPubs);showPubs()}document.title=labels[current]+' | Nano Lab @ KIST'}
window.addEventListener('hashchange',()=>{window.scrollTo(0,0);render()});
$('#lab-email').href = 'mailto:' + labContact.email;
$('#lab-email').textContent = labContact.email;
$('#updated').textContent = 'Last update · ' + labContact.lastUpdate;
render();
