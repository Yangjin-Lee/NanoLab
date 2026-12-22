const pages=['home','research','pi','members','publications','news','facilities','contact'];
const labels={home:['Home','홈'],research:['Research','연구'],pi:['PI','연구책임자'],members:['Members','구성원'],publications:['Publications','논문'],news:['News','소식'],facilities:['Facilities','연구장비'],contact:['Join Us / Contact','지원 및 문의']};
// Keep the Korean copy available for a future translation review.
const lang='en';
let current='home', anim=0;
const T=(a,b)=>lang==='kr'?b:a;
const E=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const $=s=>document.querySelector(s);
const topics=[
 {
  focus:['Dimensionality · Structure · Physical properties', '공간 구속 · 결정 구조 · 자성'],
  papers:[60, 56, 52],
  figure:{src:'images/confinement-v2.webp',alt:['Nanotubes as one-dimensional nanoreactors: confined synthesis, geometrical confinement, structural stabilization, and emergent structures','Nanotubes as one-dimensional nanoreactors: confined synthesis, geometrical confinement, structural stabilization, and emergent structures']},
  title:['Low-Dimensional Materials under Nanoscale Confinement','나노튜브 내부의 새로운 나노구조'],
  intro:['We use the narrow interiors of nanotubes as reaction environments to synthesize low-dimensional materials. Confinement allows us to study familiar materials at reduced dimensions and to explore crystal structures that are difficult to obtain in bulk.','나노튜브 내부에 물질을 넣고 결정이 성장할 수 있는 공간을 제한해 새로운 나노구조를 합성합니다. 결정의 폭을 단일 사슬 수준까지 줄였을 때 원자 배열과 물성이 어떻게 달라지는지 연구합니다.'],
  example:['How do atoms rearrange as the available space narrows, and which structures remain stable? We combine controlled synthesis, atomic-scale imaging and theoretical studies to investigate how these changes affect electronic and magnetic properties.','GeX₂(X = S, Se) 사슬에서는 이웃한 사면체가 서로 연결되는 방식을 분석합니다. 자성 소재인 CrX₂(X = Cl, Br, I)에서는 단일 사슬에서도 높은 스핀 상태가 유지되는 원리를 탐구합니다.']
 },
 {
  focus:['Imaging · Spectroscopy · Atomic manipulation', '이미징 · 분광 분석 · 원자 구조 제어'],
  papers:[58, 42, 19],
  figure:{src:'images/microscopy-v2.webp',alt:['Research overview of atomic-resolution imaging, spectroscopy, and in situ transmission electron microscopy','Research overview of atomic-resolution imaging, spectroscopy, and in situ transmission electron microscopy']},
  title:['Atomic-Scale Imaging and Structural Dynamics','수차보정 TEM/STEM'],
  intro:['We use aberration-corrected transmission and scanning transmission electron microscopy (TEM and STEM) to resolve individual atoms. By combining imaging with spectroscopy, we investigate how local bonding and structural defects influence material properties.','수차보정 투과전자현미경(TEM)과 주사투과전자현미경(STEM)으로 원자 배열을 관찰하고 분광 분석을 병행해 구조와 물성의 관계를 밝힙니다. 포스포린에서는 가장자리의 원자 재배열과 층 사이의 상대적인 움직임을 분석합니다.'],
  example:['We also use the electron beam to manipulate atomic structures. In situ TEM lets us follow structural changes during heating, under an applied voltage and in liquid or gaseous environments.','전자빔을 이용해 원자 구조를 제어합니다. 또한 실시간 투과전자현미경(in situ TEM)으로 시료에 열이나 전압을 가할 때, 또는 액체나 기체 환경에 놓였을 때 일어나는 구조 변화를 추적합니다.']
 },
 {
  focus:['Synthesis · Epitaxy · Interfaces', '합성 · 에피택시 · 계면'],
  papers:[62, 33, 18],
  figure:{src:'images/interfaces-v2.webp',alt:['Research overview of two-dimensional materials, epitaxial growth, and mixed-dimensional interfaces','Research overview of two-dimensional materials, epitaxial growth, and mixed-dimensional interfaces']},
  title:['Two-Dimensional Materials and Interface Engineering','원자층 두께의 2차원 소재'],
  intro:['We synthesize and characterize graphene, transition metal dichalcogenides, phosphorene and other layered van der Waals materials. Their atomically thin surfaces also serve as substrates for growing nanowires and thin films.','그래핀, 전이금속 디칼코게나이드(TMDC), 포스포린 등 반데르발스 층상 소재를 합성하고 구조와 물성을 분석합니다. 이들 2차원 결정을 기판으로 활용해 서로 다른 차원의 소재를 결합한 이종구조를 만듭니다.'],
  example:['We study how the atomic arrangement of a substrate guides crystal growth and orientation. By examining the interfaces in these mixed-dimensional heterostructures, we investigate how materials of different dimensionalities interact.','그래핀 위에 1차원 AgCN 나노선이 정렬되는 과정과 흑린 위에 단결정 금속 박막이 성장하는 과정을 비교해 기판의 결정 구조가 성장 방향에 미치는 영향을 연구합니다.']
 }
];
const news=[['2026.12','Two new publications added: Micron (2027) and Applied Microscopy (in press).','Micron (2027) 및 Applied Microscopy (in press) 논문이 추가되었습니다.'],['2026.06','Goeun Lee joined the group as an undergraduate research intern.','이고은 학생이 학부연구생으로 합류했습니다.'],['2026.01','Uje Choi joined the group as a graduate student.','최우제 학생이 대학원생으로 합류했습니다.'],['2025.12','Yangjin gave an invited talk at ICAMD 2025 in Busan.','이양진 박사가 부산 ICAMD 2025에서 초청발표를 진행했습니다.'],['2025.11','Our work on highly oriented indium phosphide growth was published in Advanced Functional Materials.','인듐 포스파이드 배향 성장 연구가 Advanced Functional Materials에 출판되었습니다.'],['2025.07','Our work on high-spin CrX₂ single chains was published in JACS.','CrX₂ 단일 사슬의 high-spin 연구가 JACS에 출판되었습니다.'],['2025.03','Yangjin joined KIST as a senior researcher.','이양진 박사가 KIST 선임연구원으로 합류했습니다.']];
function pageHead(name,description,descKR,action=''){return '<section class="pagehead"><div class="wrap"><p class="eyebrow">NANO LAB · KIST</p><h1>'+T(labels[name][0],labels[name][1])+'</h1><p>'+T(description,descKR)+'</p>'+action+'</div></section>'}
const newsRows=n=>news.slice(0,n).map(v=>'<div class="newsrow"><time>'+v[0]+'</time><p>'+T(v[1],v[2])+'</p></div>').join('');
function home(){
 return `<section class="intro"><div class="wrap">
 <p class="affiliation">${T('Nanomaterials Research Lab','나노소재 연구실')} <span>${T('Korea Institute of Science and Technology (KIST)','한국과학기술연구원 (KIST)')}</span></p>
 <h1>${T('Exploring Nanomaterials<br>at the <em>Atomic Scale</em>','원자 수준에서<br>나노소재를 탐구합니다')}</h1>
 <p class="summary">${T('We synthesize low-dimensional nanomaterials and use atomic-resolution electron microscopy to study how their structures shape their physical properties.','저차원 나노소재를 합성하고 원자 분해능 전자현미경으로 구조와 물성의 관계를 연구합니다.')}</p>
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
 return pageHead('research','Our research focuses on low-dimensional materials, combining controlled synthesis with atomic-scale characterization. We aim to understand how reduced dimensionality, nanoscale confinement, and interfacial interactions govern their atomic structures and physical properties.','나노튜브 내부와 원자층 두께의 소재 표면에서 결정을 성장시킵니다. 전자현미경으로 원자 배열을 관찰해 성장 환경이 결정 구조와 물성에 미치는 영향을 연구합니다.')+
   '<div class="wrap topics">'+content+'</div>';
}
const cv=[
  [
    "Research experience",
    "연구 경력",
    [
      [
        "2025.03–",
        "Senior Researcher, Institute of Advanced Composite Materials, KIST",
        "한국과학기술연구원 복합소재기술연구소 선임연구원"
      ],
      [
        "2024.09–2025.02",
        "Research Professor, Energy Science, Sungkyunkwan University",
        "성균관대학교 에너지과학과 연구교수",
        "Prof. Young-Min Kim"
      ],
      [
        "2021.06–2023.06",
        "Visiting Scholar (Postdoc), Physics, UC Berkeley",
        "UC Berkeley 물리학과 방문연구원 (박사후연구원)",
        "Prof. Alex Zettl"
      ],
      [
        "2021.03–2024.08",
        "Postdoctoral Fellow and Research Professor, Physics, Yonsei University",
        "연세대학교 물리학과 박사후연구원 및 연구교수",
        "Prof. Kwanpyo Kim"
      ]
    ]
  ],
  [
    "Education",
    "학력",
    [
      [
        "2018.03–2021.02",
        "Ph.D. in Physics, Yonsei University",
        "연세대학교 물리학 박사",
        "Prof. Kwanpyo Kim"
      ],
      [
        "2015.03–2018.02",
        "Doctoral studies in Physics, UNIST (transferred to Yonsei University)",
        "울산과학기술원 물리학과 박사과정 (연세대학교로 이동)",
        "Prof. Kwanpyo Kim"
      ],
      [
        "2013.03–2015.02",
        "M.S. in Materials Science and Engineering, Jeonbuk National University",
        "전북대학교 신소재공학 석사",
        "Prof. Byung Soo Lee & Dr. Jun Yeon Hwang (KIST)"
      ],
      [
        "2007.03–2013.02",
        "B.S. in Electronic Materials Engineering, Jeonbuk National University",
        "전북대학교 전자재료공학 학사"
      ]
    ]
  ],
  [
    "Awards and fellowships",
    "수상 및 연구지원",
    [
      [
        "2021.03–2026.02",
        "Sejong Science Fellowship, National Research Foundation of Korea",
        "한국연구재단 세종과학펠로우십"
      ],
      [
        "2020.11",
        "Presentation Award, Korean Physical Society Fall Meeting",
        "한국물리학회 추계학술대회 발표상"
      ],
      [
        "2020.06",
        "Grand Prize, Spring Graduate Paper Award, Yonsei University",
        "연세대학교 대학원 봄 학기 논문상 대상"
      ],
      [
        "2020.06–2021.02",
        "NRF doctoral research grant",
        "한국연구재단 박사과정생 연구장려금"
      ],
      [
        "2019.12",
        "Poster Award, 11th International Conference on Advanced Materials and Devices (ICAMD)",
        "제11회 ICAMD 포스터 발표상"
      ],
      [
        "2019.04",
        "Presentation Award, Korean Physical Society Spring Meeting",
        "한국물리학회 춘계학술대회 발표상"
      ],
      [
        "2018.11",
        "Presentation Award, 5th SGPF Annual Conference",
        "제5회 SGPF 연례학술대회 발표상"
      ],
      [
        "2018.10",
        "Presentation Award, Korean Physical Society Fall Meeting",
        "한국물리학회 추계학술대회 발표상"
      ],
      [
        "2018.06",
        "Poster Award, Korean Society of Microscopy Spring Meeting",
        "한국현미경학회 춘계학술대회 포스터 발표상"
      ],
      [
        "2018.04",
        "Poster Presentation Award, Korean Physical Society Spring Meeting",
        "한국물리학회 춘계학술대회 포스터 발표상"
      ],
      [
        "2018.02",
        "Honor Prize, 24th Samsung HumanTech Paper Award",
        "제24회 삼성휴먼테크논문대상 장려상"
      ],
      [
        "2017.10",
        "Poster Presentation Award, Korean Physical Society Fall Meeting",
        "한국물리학회 추계학술대회 포스터 발표상"
      ],
      [
        "2017.04",
        "Presentation Award, Korean Physical Society Spring Meeting",
        "한국물리학회 춘계학술대회 발표상"
      ],
      [
        "2016.10",
        "Presentation Award, Korean Physical Society Fall Meeting",
        "한국물리학회 추계학술대회 발표상"
      ],
      [
        "2016.04",
        "Presentation Award, Korean Physical Society Spring Meeting",
        "한국물리학회 춘계학술대회 발표상"
      ],
      [
        "2015.03–2018.02",
        "Global Ph.D. Fellowship, NRF Korea",
        "한국연구재단 글로벌박사펠로우십"
      ],
      [
        "2014.10",
        "Excellent Analysis Support Award, KIST Jeonbuk",
        "KIST 전북분원 우수 분석지원상"
      ],
      [
        "2013.03–2015.02",
        "Graduate Research Scholarship, Jeonbuk National University",
        "전북대학교 대학원 연구장학금"
      ]
    ]
  ]
];
function pi(){
 const sections=cv.map(([en,kr,rows])=>'<h2>'+T(en,kr)+'</h2><div class="timeline">'+rows.map(([date,title,ko,advisor])=>
  '<div><span class="period">'+date+(date.endsWith('–')?T('present','현재'):'')+'</span><h3>'+T(title,ko)+'</h3>'+
  (advisor?'<p>'+T('Advisor','지도')+' · '+E(advisor)+'</p>':'')+'</div>').join('')+'</div>').join('');
 return pageHead('pi','Principal Investigator','나노소재 연구실')+'<section class="wrap profile"><div><div class="avatar">YL</div><p class="eyebrow">Principal Investigator</p><h2>'+T('Yangjin Lee, Ph.D.','이양진 박사')+'</h2><p>'+T('Senior Researcher · Institute of Advanced Composite Materials, KIST','선임연구원 · KIST 복합소재기술연구소')+'</p><p><a href="mailto:yangjinlee@kist.re.kr">yangjinlee@kist.re.kr</a></p><p><a href="tel:+82632198161">+82 63 219 8161</a></p></div><div>'+sections+'</div></section>'
}
function members(){return pageHead('members','Our team at the Nanomaterials Research Lab.','나노소재 연구실의 구성원을 소개합니다.')+'<section class="white"><div class="wrap"><div class="section-title"><h2>'+T('Current members','현재 구성원')+'</h2></div><div class="grid"><article class="card card-body"><div class="avatar">UC</div><h3>'+T('Uje Choi','최우제')+'</h3><p>'+T('Ph.D. Student · Yonsei University','박사과정 · 연세대학교')+'</p><p>2026.01–</p></article><article class="card card-body"><div class="avatar">GL</div><h3>'+T('Goeun Lee','이고은')+'</h3><p>'+T('Undergraduate Student · Chonnam National University','학부연구생 · 전남대학교')+'</p><p>2026.06–</p></article></div><h3 class="minor">'+T('Alumni','이전 구성원')+'</h3><div class="list">'+T('Jihoon Ham','함지훈')+' | Jeonbuk National Univ. | 2025.07–08</div><div class="list">'+T('Seung Pyo Lee','이승표')+' | Jeonbuk National Univ. | 2025.09–12</div><div class="list">'+T('Sowon Moon','문소원')+' | Jeonbuk National Univ. | 2026.01–02</div><div class="callout"><h2>'+T('Join our lab','연구실 합류 안내')+'</h2><p>'+T('Interested in low-dimensional materials? Contact us.','저차원 나노소재 연구에 관심 있는 학생들의 문의를 환영합니다.')+'</p><a href="#contact">'+T('Contact the lab','문의하기')+'</a></div></div></section>'}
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
   out+='<div class="pubrow"><div class="pubnum">['+p.id+']</div><p>'+bib(p.citation)+(p.id===64?'<span class="newpill">NEW</span>':'')+'</p>'+(p.link?'<a target="_blank" rel="noopener" href="'+E(p.link)+'">'+T('Link','논문')+'</a>':'<span class="flag">In press</span>')+'</div>'}$('#publist').innerHTML=out||'<p class="empty">'+T('No matching publications.','검색 결과가 없습니다.')+'</p>'}
function newsPage(){return pageHead('news','Updates from our laboratory: papers, conference presentations and people.','논문, 학회 발표와 연구실 활동을 소개합니다.')+'<section class="wrap">'+newsRows(news.length)+'<div class="callout"><h2>'+T('Activities & gallery','활동 및 사진')+'</h2><p>'+T('View previous conference and lab activities on the original site.','기존 홈페이지에서 학회 및 연구실 활동 사진을 확인할 수 있습니다.')+'</p><a href="https://www.yangjinlee.com/recent-activities" target="_blank" rel="noopener">'+T('Original activities archive','기존 활동 아카이브')+'</a></div></section>'}
function facilities(){let groups=[['Synthesis','합성',['2-zone CVD and tube furnaces (up to 1200 °C)','Muffle furnace and rapid thermal annealing system','Quartz ampule sealing system']],['Sample preparation','시료 준비',['Glove boxes with optical microscope / 2D transfer system','Refrigerated centrifuge (15,000 rpm)','Tip & bath sonicators; quartz tube cutter']],['Shared characterization','공동 분석 장비',['FE-TEM (Tecnai F20)','Aberration-corrected TEM (Titan G2)','FIB (Helios / Scios)','SEM (Nova Nanolab / Verios)']]];return pageHead('facilities','Materials synthesis and atomic-scale analysis infrastructure.','소재 합성 및 원자 구조 분석을 위한 연구 인프라입니다.')+'<section class="wrap"><div class="grid">'+groups.map(g=>'<article class="card card-body"><h3>'+T(g[0],g[1])+'</h3>'+g[2].map(v=>'<p class="list">'+v+'</p>').join('')+'</article>').join('')+'</div><p class="draft">'+T('Shared facilities are operated at KIST Jeonbuk. Equipment photos will be migrated separately.','공동 분석 장비는 KIST 전북분원에서 운영합니다. 장비 사진은 별도로 이전할 예정입니다.')+'</p></section>'}
function contact(){return pageHead('contact','Explore opportunities to work with us.','함께 연구할 동료를 찾고 있습니다.')+'<section class="wrap"><div class="profile"><div><h2>'+T('Join Nano Lab','연구실 합류')+'</h2><p>'+T('Students interested in low-dimensional materials, materials synthesis and atomic-scale characterization are welcome to contact Yangjin Lee.','저차원 나노소재, 소재 합성 및 원자 단위 분석 연구에 관심 있는 학생들은 이양진 박사에게 문의해 주세요.')+'</p><a class="btn" href="mailto:yangjinlee@kist.re.kr">'+T('Email Yangjin Lee','이양진 박사에게 이메일 보내기')+'</a></div><div><h2>'+T('Contact','연락처')+'</h2><p>Nanomaterials Research Lab<br>Institute of Advanced Composite Materials, KIST</p><p>R1254, 92 Chudong-ro, Bongdong-eup, Wanju-gun, Jeonbuk 55324, Republic of Korea</p><p>+82-63-219-8161<br>yangjinlee@kist.re.kr</p></div></div></section>'}
function render(){cancelAnimationFrame(anim);current=location.hash.slice(1)||'home';if(current==='people')current='members';if(!pages.includes(current))current='home';document.documentElement.lang=lang==='kr'?'ko':'en';$('#nav').innerHTML=pages.map(p=>'<a href="#'+p+'" class="'+(current===p?'active':'')+'">'+T(...labels[p])+'</a>').join('');$('#foot').textContent=T('Korea Institute of Science and Technology · Jeonbuk','한국과학기술연구원 전북분원');$('#main').innerHTML=({home,research,pi,members,publications,news:newsPage,facilities,contact}[current])();if(current==='publications'){for(const k of ['#q','#kind'])$(k).addEventListener(k==='#q'?'input':'change',showPubs);showPubs()}document.title=T(...labels[current])+' | Nano Lab @ KIST'}
window.addEventListener('hashchange',()=>{window.scrollTo(0,0);render()});
render();
