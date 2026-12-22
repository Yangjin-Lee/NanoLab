const pages=['home','research','pi','members','publications','news','facilities','contact'];
const labels={home:['Home','홈'],research:['Research','연구'],pi:['PI','연구책임자'],members:['Members','구성원'],publications:['Publications','논문'],news:['News','소식'],facilities:['Facilities','연구장비'],contact:['Join Us / Contact','지원 및 문의']};
// Keep the Korean copy available for a future translation review.
const lang='en';
let current='home', anim=0;
const T=(a,b)=>lang==='kr'?b:a;
const E=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const $=s=>document.querySelector(s);

function pageHead(name,description,descKR,action=''){return '<section class="pagehead"><div class="wrap"><p class="eyebrow">NANO LAB · KIST</p><h1>'+T(labels[name][0],labels[name][1])+'</h1><p>'+T(description,descKR)+'</p>'+action+'</div></section>'}
const newsRows=n=>news.slice(0,n).map(v=>'<div class="newsrow"><time>'+v[0]+'</time><p>'+T(v[1],v[2])+'</p></div>').join('');
function home(){
 return `<section class="intro"><div class="wrap">
 <p class="affiliation">${T(...lab.name)} <span>${T(...lab.institution)}</span></p>
 <h1>${T(...headline.title)}</h1>
 <p class="summary">${T(...overview.summary)}</p>
 </div></section>
 <section class="wrap updates"><div class="section-title"><h2>${T('Latest News','최신 소식')}</h2><a href="#news">${T('All news','전체 소식')} →</a></div>${newsRows(5)}</section>`;
}
function selectedPaper(id){
 const paper=PUBLICATIONS.find(p=>p.id===id);
 return `<li><a href="${E(paper.link)}" target="_blank" rel="noopener noreferrer">${formulaText(E(paper.title))}</a><small>${E(paper.journal)} · ${paper.year}</small></li>`;
}
function research(){
 const content=topics.map((topic,i)=>`
   <section class="topic">
     <div class="topic-heading"><span aria-hidden="true">0${i+1}</span><h2>${T(...topic.title)}</h2></div>
     <div class="topic-body">
       <div class="focus-line">${T(...topic.focus)}</div>
       <p>${T(...topic.intro)}</p><p>${T(...topic.example)}</p>
     </div>
     ${topic.figure ? `<figure class="topic-visual"><a href="${E(topic.figure.src)}" target="_blank" rel="noopener" aria-label="Open full-size research illustration"><img loading="lazy" decoding="async" src="${E(topic.figure.src)}" alt="${E(T(...topic.figure.alt))}"></a><figcaption>Conceptual illustration · View full size</figcaption></figure>` : ''}
     <div class="selected">
       <h3>Selected publications</h3>
       <ul>${topic.papers.map(selectedPaper).join('')}</ul>
     </div>
   </section>`).join('');
 return pageHead('research',...researchIntro)+
   '<div class="wrap topics">'+content+'</div>';
}

function pi(){
 const sections=cv.map(([en,kr,rows])=>'<h2>'+T(en,kr)+'</h2><div class="timeline">'+rows.map(([date,title,ko,advisor])=>
  '<div><span class="period">'+date+(date.endsWith('–')?T('present','현재'):'')+'</span><h3>'+T(title,ko)+'</h3>'+
  (advisor?'<p>'+T('Advisor','지도')+' · '+E(advisor)+'</p>':'')+'</div>').join('')+'</div>').join('');
 return pageHead('pi','Principal Investigator','나노소재 연구실')+'<section class="wrap profile"><div><div class="avatar">YL</div><p class="eyebrow">Principal Investigator</p><h2>'+T(...profile.name)+'</h2><p>'+T(...profile.position)+'</p><p><a href="mailto:'+E(labContact.email)+'">'+E(labContact.email)+'</a></p><p><a href="tel:'+labContact.phone.replace(/[^+0-9]/g,"")+'">'+E(labContact.phone)+'</a></p></div><div>'+sections+'</div></section>'
}
function members(){return pageHead('members','Our team at the Nanomaterials Research Lab.','나노소재 연구실의 구성원을 소개합니다.')+'<section class="white"><div class="wrap"><div class="section-title"><h2>'+T('Current members','현재 구성원')+'</h2></div><div class="grid">'+currentMembers.map(person =>
    `<article class="card card-body"><div class="avatar">${E(person.initials)}</div><h3>${E(T(...person.name))}</h3><p>${E(T(...person.role))}</p><p>${E(person.period)}</p></article>`
  ).join('')+'</div><h3 class="minor">'+T('Alumni','이전 구성원')+'</h3>'+alumni.map(person =>
    `<div class="list">${E(T(...person.name))} | ${E(person.institution)} | ${E(person.period)}</div>`
  ).join('')+'<div class="callout"><h2>'+T('Join our lab','연구실 합류 안내')+'</h2><p>'+T('Interested in low-dimensional materials? Contact us.','저차원 나노소재 연구에 관심 있는 학생들의 문의를 환영합니다.')+'</p><a href="#contact">'+T('Contact the lab','문의하기')+'</a></div></div></section>'}
function publications(){const scholar='<a class="scholar" href="https://scholar.google.com/citations?hl='+T('en','ko')+'&amp;user=GUnuFj8AAAAJ" target="_blank" rel="noopener noreferrer">'+T('Yangjin Lee on Google Scholar','이양진 박사 Google Scholar')+' <span aria-hidden="true">↗</span></a>';
 return pageHead('publications','A complete research publication record, organized by year.','연도별로 정리한 전체 연구 실적입니다.',scholar)+'<section class="wrap"><div class="filters"><input id="q" type="search" placeholder="'+T('Search titles, authors or journals…','논문 제목, 저자, 저널 검색…')+'" aria-label="Search publications"><select id="kind" aria-label="Authorship"><option value="">'+T('All publications','전체 논문')+'</option><option value="lead">'+T('First / Corresponding Author','제1·교신저자')+'</option></select></div><div id="years" role="group" aria-label="'+T('Jump to year','연도로 이동')+'"></div><p aria-live="polite" class="pcount" id="pcount"></p><div id="publist"></div></section>'}
const journals=['Micron','Appl. Microsc.','Adv. Funct. Mater.','ACS Mater. Lett.','J. Am. Chem. Soc.','ACS Nano','Adv. Mater.','Nano Convergence','npj 2D Mater. Appl.','Nanoscale','Nano Lett.','Angew. Chem. Int. Ed.','Sci. Adv.','Curr. Appl. Phys.','Small','Commun. Mater.','Chem. Mater.','ACS Appl. Mater. Interfaces','J. Phys. Chem. Lett.','Nature Commun.','Sci. Rep.','Adv. Sci.','Carbon','RSC Adv.','Mater. Lett.','J. Solid State Chem.','Appl. Phys. Lett.','J. Alloys Compd.','Nanoscale Res. Lett.','J. Mater. Chem. C','ACS Omega','FlatChem','Nano Res.','J. Phys. D: Appl. Phys.','Carbon lett.','Adv. Elect. Mater.','Adv. Bio.','Adv. Mater. Inter.'];
function formulaText(text){
 return text.replace(/\b(CrX|SiX|GeX|MX|MoTe|MoS|MoSe|WSe|SiO|HfO|NbS|TaS|CsPbBr|C)(60|[23])\b|\(Si–Ge\)X2|Ga2O3|SnSe\(1−x\)Sx|SnSxSe2−x/g,
   token=>token.replace(/\(1−x\)|2−x|x|\d+/g,'<sub>$&</sub>'));
}
function searchKey(text){
 return text.normalize('NFKC').toLowerCase().replace(/[−–]/g,'-').replace(/([a-z])\s+(?=\d)/g,'$1').replace(/\s*=\s*/g,'=');
}
function bib(c){let v=formulaText(E(c)).replace(/\bYang\s?jin Lee\s?[†*]*/gi,m=>'<strong>'+m.trim()+'</strong>');let at=-1,j='';for(const n of journals){let i=v.lastIndexOf(n);if(i>at && i>v.lastIndexOf(' and ')){at=i;j=n;}}if(at>=0)v=v.slice(0,at)+'<strong><em>'+j+'</em></strong>'+v.slice(at+j.length);return v.replace(/\([^()]*(?:Equal contribution|Corresponding Author)[^()]*\)/gi,m=>'<strong class="author-note">'+m+'</strong>')}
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
   const label=year>=2025 ? String(year) : year>=2021 ? '2021–2024' : T('Before 2021','2021년 이전');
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
 $('#pcount').textContent=T(items.length+' of '+PUBLICATIONS.length+' publications', '전체 '+PUBLICATIONS.length+'편 중 '+items.length+'편');
 const headings=new Map(Array.from(targets,([label,year])=>[year,label]));
 let out='';
 for(const p of items){
   if(headings.has(p.year)){
     out+='<h2 class="pubyear" tabindex="-1" id="year-'+p.year+'">'+headings.get(p.year)+'</h2>';
     headings.delete(p.year);
   }
   out+='<div class="pubrow"><div class="pubnum">['+p.id+']</div><p>'+bib(p.citation)+(p===PUBLICATIONS[0]?'<span class="newpill">NEW</span>':'')+'</p>'+(p.link?'<a target="_blank" rel="noopener" href="'+E(p.link)+'">'+T('Link','논문')+'</a>':'<span class="flag">In press</span>')+'</div>'}$('#publist').innerHTML=out||'<p class="empty">'+T('No matching publications.','검색 결과가 없습니다.')+'</p>'}
function newsPage(){return pageHead('news','Updates from our laboratory: papers, conference presentations and people.','논문, 학회 발표와 연구실 활동을 소개합니다.')+'<section class="wrap">'+newsRows(news.length)+'<div class="callout"><h2>'+T('Activities & gallery','활동 및 사진')+'</h2><p>'+T('View previous conference and lab activities on the original site.','기존 홈페이지에서 학회 및 연구실 활동 사진을 확인할 수 있습니다.')+'</p><a href="https://www.yangjinlee.com/recent-activities" target="_blank" rel="noopener">'+T('Original activities archive','기존 활동 아카이브')+'</a></div></section>'}
function facilities(){return pageHead('facilities','Materials synthesis and atomic-scale analysis infrastructure.','소재 합성 및 원자 구조 분석을 위한 연구 인프라입니다.')+'<section class="wrap"><div class="grid">'+groups.map(g=>'<article class="card card-body"><h3>'+T(g[0],g[1])+'</h3>'+g[2].map(v=>'<p class="list">'+v+'</p>').join('')+'</article>').join('')+'</div><p class="draft">'+T('Shared facilities are operated at KIST Jeonbuk. Equipment photos will be migrated separately.','공동 분석 장비는 KIST 전북분원에서 운영합니다. 장비 사진은 별도로 이전할 예정입니다.')+'</p></section>'}
function contact(){return pageHead('contact','Explore opportunities to work with us.','함께 연구할 동료를 찾고 있습니다.')+'<section class="wrap"><div class="profile"><div><h2>'+T('Join Nano Lab','연구실 합류')+'</h2><p>'+T(...labContact.invitation)+'</p><a class="btn" href="mailto:'+E(labContact.email)+'">'+T('Email Yangjin Lee','이양진 박사에게 이메일 보내기')+'</a></div><div><h2>'+T('Contact','연락처')+'</h2><p>'+labContact.institution+'</p><p>'+E(labContact.address)+'</p><p>'+E(labContact.phone.replaceAll(" ","-"))+'<br>'+E(labContact.email)+'</p></div></div></section>'}
function render(){cancelAnimationFrame(anim);current=location.hash.slice(1)||'home';if(current==='people')current='members';if(!pages.includes(current))current='home';document.documentElement.lang=lang==='kr'?'ko':'en';$('#nav').innerHTML=pages.map(p=>'<a href="#'+p+'" class="'+(current===p?'active':'')+'">'+T(...labels[p])+'</a>').join('');$('#foot').textContent=T('Korea Institute of Science and Technology · Jeonbuk','한국과학기술연구원 전북분원');$('#main').innerHTML=({home,research,pi,members,publications,news:newsPage,facilities,contact}[current])();if(current==='publications'){for(const k of ['#q','#kind'])$(k).addEventListener(k==='#q'?'input':'change',showPubs);showPubs()}document.title=T(...labels[current])+' | Nano Lab @ KIST'}
window.addEventListener('hashchange',()=>{window.scrollTo(0,0);render()});
$('#lab-email').href = 'mailto:' + labContact.email;
$('#lab-email').textContent = labContact.email;
$('#updated').textContent = 'Last update · ' + labContact.lastUpdate;
render();
