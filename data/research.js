// 첫 문장이 영어입니다. papers에는 논문 id를, figure.src에는 저장소 루트 기준 이미지 경로를 적습니다.
// 예시 경로는 images/research/example.webp 입니다.
const researchIntro = [
  "Our research focuses on low-dimensional materials, combining controlled synthesis with atomic-scale characterization. We aim to understand how reduced dimensionality, nanoscale confinement, and interfacial interactions govern their atomic structures and physical properties.",
  "나노튜브 내부와 원자층 두께의 소재 표면에서 결정을 성장시킵니다. 전자현미경으로 원자 배열을 관찰해 성장 환경이 결정 구조와 물성에 미치는 영향을 연구합니다."
];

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
