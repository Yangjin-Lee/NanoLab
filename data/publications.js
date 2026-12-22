// 최신 논문을 맨 위에 추가하고 기존 id는 유지하세요. 새 id는 기존 최댓값 + 1입니다.
// citation은 저자·제목·저널·연도를 포함한 인용문, year는 숫자, link는 원문 주소입니다.
// 제1·교신저자 필터를 위해 †, * 및 equal contribution 표기를 원문에 맞춰 유지하세요.
const PUBLICATIONS = [
  {
    "id": 64,
    "citation": "Wonki Lee, Jong-Hee Kim, Hu-Jun Lee, Yangjin Lee, Young Chul Choi, Kay-Hyeok An, Haeseong Lee, and Jun Yeon Hwang, Mapping the π*/σ* peak amplitude ratio in graphene under magic-angle STEM-EELS conditions, Micron, 210, 104156 (2027).",
    "year": 2027,
    "link": "https://sciencedirect.com/science/article/pii/S0968432826001708?dgcid=coauthor"
  },
  {
    "id": 63,
    "citation": "Myeongjin Jang, Doyeop Kim, Kihyun Lee, Jun Woo Choi, Yangjin Lee*, and Kwanpyo Kim*, Moiré-mediated spatial mapping of structural disorder in α-Bi(110)/black phosphorus heterostructures, Appl. Microsc., 56, 32 (2026). (*Corresponding Author)",
    "year": 2026,
    "link": "https://doi.org/10.1186/s42649-026-00154-6"
  },
  {
    "id": 62,
    "title": "Intermixing–Driven Growth of Highly Oriented Indium Phosphide on Black Phosphorus",
    "journal": "Adv. Funct. Mater.",
    "citation": "Tae Keun Yun, Min Gyeong Shin, Uje Choi, Jieun Yeon, Jae Joon Kim, Yangjin Lee*, and Kwanpyo Kim*, Intermixing–Driven Growth of Highly Oriented Indium Phosphide on Black Phosphorus, Adv. Funct. Mater., e21722 (2026). (*Corresponding Author)",
    "year": 2026,
    "link": "https://advanced.onlinelibrary.wiley.com/doi/10.1002/adfm.202521722"
  },
  {
    "id": 61,
    "citation": "Do Hyoung Koo, Jung Hoon Kang, Jin Seok Kim, Jihoon Chang, Ki Jae Jang, Sol Lee, Yangjin Lee, Kwanpyo Kim, Gunuk Wang, Yong-Sung Kim, Donghun Lee, and Chul-Ho Lee, Wafer-Scale Homogenous Growth of Tungsten Disulfide via Promoter-Assisted Metal-Organic Chemical Vapor Deposition, ACS Mater. Lett., 7, 3573-3580 (2025).",
    "year": 2025,
    "link": "https://pubs.acs.org/doi/10.1021/acsmaterialslett.5c00993"
  },
  {
    "id": 60,
    "title": "Robust High-Spin State in One-Dimensional CrX2 (X = Cl, Br, I) at the Single-Chain Limit",
    "journal": "J. Am. Chem. Soc.",
    "citation": "Yangjin Lee†*, Linxuan Li†, Weihan Zhang†, Uje Choi, Kihyun Lee, Young-Min Kim, Wei Ji*, Wu Zhou*, Kwanpyo Kim*, and Alex Zettl*, Robust High-Spin State in One-Dimensional CrX2 (X = Cl, Br, I) at the Single-Chain Limit, J. Am. Chem. Soc., 147, 26776–26785 (2025). (†Equal contribution, *Corresponding Author)",
    "year": 2025,
    "link": "https://pubs.acs.org/doi/10.1021/jacs.5c07656"
  },
  {
    "id": 59,
    "citation": "Young Woo Choi†, Yangjin Lee†, Kwanpyo Kim, Alex Zettl, and Marvin L. Cohen, Atomic and Electronic Structure of 1D Phosphorus Nanoring and Nanohelix, ACS Nano, 19, 12155-12160 (2025). (†Equal contribution)",
    "year": 2025,
    "link": "https://pubs.acs.org/doi/full/10.1021/acsnano.5c00034"
  },
  {
    "id": 58,
    "title": "Deep Learning Analysis of Localized Interlayer Stacking Displacement and Dynamics in Bilayer Phosphorene",
    "journal": "Adv. Mater.",
    "citation": "Kihyun Lee, Sol Lee, Yangjin Lee*, and Kwanpyo Kim*, Deep Learning Analysis of Localized Interlayer Stacking Displacement and Dynamics in Bilayer Phosphorene, Adv. Mater., 2416480 (2025). (*Corresponding Author)",
    "year": 2025,
    "link": "https://advanced.onlinelibrary.wiley.com/doi/10.1002/adma.202416480"
  },
  {
    "id": 57,
    "citation": "Yangjin Lee, Uje Choi, Kwanpyo Kim, and Alex Zettl, Recent progress in realizing novel one-dimensional polymorphs via nanotube encapsulation, Nano Convergence, 11, 52 (2024).",
    "year": 2024,
    "link": "https://link.springer.com/article/10.1186/s40580-024-00460-3"
  },
  {
    "id": 56,
    "title": "SiX2 (X = S, Se) Single Chains and (Si–Ge)X2 Quaternary Alloys",
    "journal": "ACS Nano",
    "citation": "Yangjin Lee†*, Young Woo Choi†, Linxuan Li, Wu Zhou, Marvin L. Cohen, Kwanpyo Kim*, and Alex Zettl*, SiX2 (X = S, Se) Single Chains and (Si–Ge)X2 Quaternary Alloys, ACS Nano, 18, 17882-17889 (2024). (†Equal contribution, *Corresponding Author)",
    "year": 2024,
    "link": "https://pubs.acs.org/doi/10.1021/acsnano.4c04184"
  },
  {
    "id": 55,
    "citation": "Myeongjin Jang, Minseol Kim, Sol Lee, Minseok Kwon, Hani Kang, Kihyun Lee, Jinsub Park, Anh Tuan Hoang, Jong-Hyun Ahn, Yangjin Lee, and Kwanpyo Kim, Controlled epitaxy and patterned growth of one-dimensional crystals via surface treatment of two-dimensional templates, npj 2D Mater. Appl., 8, 36 (2024).",
    "year": 2024,
    "link": "https://nature.com/articles/s41699-024-00473-w"
  },
  {
    "id": 54,
    "citation": "Huije Ryu, Seong Chul Hong, Kangwon Kim, Yeonjoon Jung, Yangjin Lee, Kihyun Lee, Youngbum Kim, Hyunjun Kim, Kenji Watanabe, Takashi Taniguchi, Jeongyong Kim, Kwanpyo Kim, Hyeonsik Cheong, and Gwan-Hyoung Lee, Optical Grade Transformation of Monolayer Transition Metal Dichalcogenides via Encapsulation Annealing, Nanoscale, 16, 5836-5844 (2024).",
    "year": 2024,
    "link": "https://pubs.rsc.org/en/content/articlelanding/2024/nr/d3nr06641j"
  },
  {
    "id": 53,
    "citation": "Weifeng Zhang, Mengwei Wu, Yan Zhang, Hongyi Yan, Yangjin Lee, Zihan Zhao, He Hao, Xiaohu Shi, Zhaoxian Zhang, Kwanpyo Kim, Nan Liu, Paraffin-Enabled Superlattice Customization for a Photostimulated Gradient-Responsive Artificial Reflex Arc, Adv. Mater., 2313267 (2024).",
    "year": 2024,
    "link": "https://onlinelibrary.wiley.com/doi/10.1002/adma.202313267"
  },
  {
    "id": 52,
    "title": "1D Magnetic MX3 Single-Chains (M = Cr, V and X = Cl, Br, I)",
    "journal": "Adv. Mater.",
    "citation": "Yangjin Lee†, Young Woo Choi†, Kihyun Lee, Chengyu Song, Peter Ercius, Marvin L. Cohen, Kwanpyo Kim, and Alex Zettl, 1D Magnetic MX3 Single-Chains (M = Cr, V and X = Cl, Br, I), Adv. Mater., 2307942 (2023). (†Equal contribution)",
    "year": 2023,
    "link": "https://onlinelibrary.wiley.com/doi/10.1002/adma.202307942"
  },
  {
    "id": 51,
    "citation": "Dekui Song, Xueli Li, Myeongjin Jang, Yangjin Lee, Yu Zhai, Wenya Hu, Hongping Yan, Song Zhang, Luyao Chen, Chunming Lu, Kwanpyo Kim, and Nan Liu, An Ultra-thin MXene Film for Multimodal Sensing of Neuroelectrical Signals with Artifacts Removal, Adv. Mater., 2304956 (2023).",
    "year": 2023,
    "link": "https://onlinelibrary.wiley.com/doi/10.1002/adma.202304956"
  },
  {
    "id": 50,
    "citation": "Jun-Yeong Yoon, Yangjin Lee, Dong-Gyu Kim, Dong Gun Oh, Jin Kyun Kim, Linshuo Guo, Jungcheol Kim, Jeongheon Choe, Kihyun Lee, Hyeonsik Cheong, Chae Un Kim, Young Jai Choi, Yanhang Ma, and Kwanpyo Kim, Type-II Red Phosphorus: Wavy Packing of Twisted Pentagonal Tubes, Angew. Chem. Int. Ed., e202307102 (2023).",
    "year": 2023,
    "link": "https://onlinelibrary.wiley.com/doi/10.1002/anie.202307102"
  },
  {
    "id": 49,
    "citation": "Sungjae Hong, Chang-Ui Hong, Sol Lee, Myeongjin Jang, Chorom Jang, Yangjin Lee, Livia Janice Widiapradja, Sam Park, Kwanpyo Kim, Young-Woo Son, Jong-Gwan Yook, and Seongil Im, Ultrafast van der Waals diode using graphene quantum capacitance and Fermi-level depinning, Sci. Adv., 9, eadh9770 (2023).",
    "year": 2023,
    "link": "https://science.org/doi/full/10.1126/sciadv.adh9770"
  },
  {
    "id": 48,
    "citation": "Kihyun Lee, Jun-Yeong Yoon, Sol Lee, Myeongjin Jang, Yangjin Lee*, and Kwanpyo Kim*, Anisotropic assembly and reorganization of noble metals on black phosphorus van der Waals template, Curr. Appl. Phys., 51, 98-103 (2023). (*Corresponding Author)",
    "year": 2023,
    "link": "https://sciencedirect.com/science/article/abs/pii/S1567173923001098"
  },
  {
    "id": 47,
    "citation": "Yangjin Lee†, Young Woo Choi†, Kihyun Lee, Chengyu Song, Peter Ercius, Marvin L. Cohen, Kwanpyo Kim, and Alex Zettl , Tuning the Sharing Modes and Composition in a Tetrahedral GeX2 (X = S, Se) System via One-Dimensional Confinement, ACS Nano, 17, 8734-8742 (2023). (†Equal contribution)",
    "year": 2023,
    "link": "https://pubs.acs.org/doi/10.1021/acsnano.3c01968"
  },
  {
    "id": 46,
    "citation": "Yan Zhang, Yangjin Lee, Weifeng Zhang, Dekui Song, Kihyun Lee, Yan Zhao, He Hao, Zihan Zhao, Shiyu Wang, Kwanpyo Kim, and Nan Liu, Deterministic Fabrication of Twisted van der Waals Structures, Adv. Funct. Mater., 2212210 (2023).",
    "year": 2023,
    "link": "https://onlinelibrary.wiley.com/doi/10.1002/adfm.202212210"
  },
  {
    "id": 45,
    "citation": "Ye-Jin Kim, Yangjin Lee, WonJae Choi, Myeongjin Jang, Won-Woo Park, Kwanpyo Kim, Q-Han Park, and Oh-Hoon Kwon, Tailoring Two-Dimensional Matter Using Strong Light-Matter Interactions, Nano Lett., 23, 3645-3652 (2023).",
    "year": 2023,
    "link": "https://pubs.acs.org/doi/10.1021/acs.nanolett.2c04467"
  },
  {
    "id": 44,
    "citation": "Huije Ryu, Yunah Lee, Jae Hwan Jeong, Yangjin Lee, Yeryun Cheon, Kenji Watanabe, Takashi Taniguchi, Kwanpyo Kim, Hyeonsik Cheong, Chul-Ho Lee, and Gwan-Hyoung Lee, Laser-induced Phase Transition and Patterning of hBN-encapsulated MoTe2, Small, 2205224 (2023).",
    "year": 2023,
    "link": "https://onlinelibrary.wiley.com/doi/full/10.1002/smll.202205224"
  },
  {
    "id": 43,
    "citation": "Chia-Hao Lee, Huije Ryu, Gillian Nolan, Yichao Zhang, Yangjin Lee, Siwon Oh, Hyeonsik Cheong, Kenji Watanabe, Takashi Taniguchi, Kwanpyo Kim, Gwan-Hyoung Lee, and Pinshane Huang, In situ Imaging of an Anisotropic Layer-by-layer Phase Transition in Few-layer MoTe2, Nano Lett., 23, 677-684 (2023).",
    "year": 2023,
    "link": "https://pubs.acs.org/doi/full/10.1021/acs.nanolett.2c04550"
  },
  {
    "id": 42,
    "title": "Atomically Sharp, Closed Bilayer Phosphorene Edges by Self-Passivation",
    "journal": "ACS Nano",
    "citation": "Sol Lee†, Yangjin Lee†*, Li Ping Ding†, Kihyun Lee, Feng Ding*, and Kwanpyo Kim*, Atomically Sharp, Closed Bilayer Phosphorene Edges by Self-Passivation, ACS Nano, 16, 12822–12830 (2022). (†Equal contribution, *Corresponding Author)",
    "year": 2022,
    "link": "https://pubs.acs.org/doi/full/10.1021/acsnano.2c05014"
  },
  {
    "id": 41,
    "citation": "Kihyun Lee, Jinsub Park, Soyeon Choi, Yangjin Lee, Sol Lee, Joowon Jung, Jong-Young Lee, Farman Ullah, Zeeshan Tahir, Yong Soo Kim, Gwan-Hyoung Lee, and Kwanpyo Kim, STEM image analysis based on deep learning: identification of vacancy defects and polymorphs of MoS2, Nano Lett., 22, 4677–4685 (2022).",
    "year": 2022,
    "link": "https://pubs.acs.org/doi/10.1021/acs.nanolett.2c00550"
  },
  {
    "id": 40,
    "citation": "Hyuk Jin Kim, Nguyen Van Quang, Thi Huong Nguyen, Sera Kim, Yangjin Lee, In Hak Lee, Sunglae Cho, Maeng‑Je Seong, Kwanpyo Kim, and Young Jun Chang, Tuning of Thermoelectric Properties of MoSe2 Thin Films Under Helium Ion Irradiation, Nanoscale Res. Lett., 17, 26 (2022).",
    "year": 2022,
    "link": "https://nanoscalereslett.springeropen.com/articles/10.1186/s11671-022-03665-9"
  },
  {
    "id": 39,
    "citation": "Weifeng Zhang, He Hao, Yangjin Lee, Yan Zhao, Lianming Tong, Kwanpyo Kim, and Nan Liu, One-Interlayer-Twisted Multilayer MoS2 Moiré Superlattices, Adv. Funct. Mater., 2111529 (2022).",
    "year": 2022,
    "link": "https://onlinelibrary.wiley.com/doi/abs/10.1002/adfm.202111529"
  },
  {
    "id": 38,
    "citation": "Tae Keun Yun, Yangjin Lee, Min Je Kim, Jeongwoo Park, Donghee Kang, Seongchan Kim, Young Jin Choi, Yeonjin Yi, Bonggeun Shong, Jeong Ho Cho, and Kwanpyo Kim, Commensurate Assembly of C60 on Black Phosphorus for Mixed-dimensional van der Waals Transistors, Small, 2105916 (2022).",
    "year": 2022,
    "link": "https://onlinelibrary.wiley.com/doi/10.1002/smll.202105916"
  },
  {
    "id": 37,
    "citation": "Guanmeng Li, Weifeng Zhang, Yan Zhang, Yangjin Lee, Zihan Zhao, Xue-zhi Song, Zhenquan Tan, Kwanpyo Kim, and Nan Liu, Ammonium Salts: New Synergistic Additive for Chemical Vapor Deposition Growth of MoS2, J. Phys. Chem. Lett., 12, 12384-12390 (2021).",
    "year": 2021,
    "link": "https://pubs.acs.org/doi/full/10.1021/acs.jpclett.1c03742"
  },
  {
    "id": 36,
    "citation": "Huije Ryu, Yangjin Lee, Hyun-Jung Kim, Seoung-Hun Kang, Yoongu Kang, Kangwon Kim, Jungcheol Kim, Blanka E. Janicek, Kenji Watanabe, Takashi Taniguchi, Pinshane Y. Huang, Hyeonsik Cheong, In-Ho Jung, Kwanpyo Kim, Young-Woo Son, and Gwan-Hyoung Lee, Anomalous Dimensionality-driven Phase Transition of MoTe2 in van der Waals Heterostructure, Adv. Funct. Mater., 2107376 (2021).",
    "year": 2021,
    "link": "https://onlinelibrary.wiley.com/doi/10.1002/adfm.202107376"
  },
  {
    "id": 35,
    "citation": "Jong-Young Lee, Jonghun Kim, Yeonjoon Jung, June-Chul Shin, Yangjin Lee, Kwanpyo Kim, Namwon Kim, Arend van der Zande, Jangyup Son, and Gwan-Hyoung Lee, Evolution of defect formation during atomically precise desulfurization of monolayer MoS2, Commun. Mater., 2, 80 (2021).",
    "year": 2021,
    "link": "https://nature.com/articles/s43246-021-00185-4"
  },
  {
    "id": 34,
    "citation": "Sol Lee, Joong-Eon Jung, Han-gyu Kim, Yangjin Lee, Je Myoung Park, Jeongsu Jang, Sangho Yoon, Arnab Ghosh, Minseol Kim, Joonho Kim, Woongki Na, Jonghwan Kim, Hyoung Joon Choi, Hyeonsik Cheong, and Kwanpyo Kim, γ-GeSe: a new hexagonal polymorph from group IV–VI monochalcogenides, Nano Lett., 21, 4305-4313 (2021).",
    "year": 2021,
    "link": "https://pubs.acs.org/doi/10.1021/acs.nanolett.1c00714"
  },
  {
    "id": 33,
    "title": "Single-Crystalline Metallic Films Induced by van der Waals Epitaxy on Black Phosphorus",
    "journal": "Chem. Mater.",
    "citation": "Yangjin Lee, Han-gyu Kim, Tae Keun Yun, Jong Chan Kim, Sol Lee, Sung Jin Yang, Myeongjin Jang, Donggyu Kim, Huije Ryu, Gwan-Hyoung Lee, Seongil Im, Hu Young Jeong, Hyoung Joon Choi, and Kwanpyo Kim, Single-Crystalline Metallic Films Induced by van der Waals Epitaxy on Black Phosphorus, Chem. Mater., 33, 3593-3601 (2021).",
    "year": 2021,
    "link": "https://pubs.acs.org/doi/full/10.1021/acs.chemmater.1c00267"
  },
  {
    "id": 32,
    "citation": "Xiaojia Du, Yangjin Lee, Yan Zhang, Tianhao Yu, Kwanpyo Kim, and Nan Liu, Electronically Weak Coupled Bilayer MoS2 at Various Twist Angles via Folding, ACS Appl. Mater. Interfaces, 13, 22819-22827 (2021).",
    "year": 2021,
    "link": "https://pubs.acs.org/doi/full/10.1021/acsami.1c03135"
  },
  {
    "id": 31,
    "citation": "Hyunmin Cho, Donghee Kang, Yangjin Lee, Heesun Bae, Sungjae Hong, Yongjae Cho, Kwanpyo Kim, Yeonjin Yi, Ji Hoon Park, and Seongil Im, Dramatic reduction of contact resistance via ultrathin LiF in two-dimensional MoS2 field effect transistors, Nano Lett., 21, 3503-3510 (2021).",
    "year": 2021,
    "link": "https://pubs.acs.org/doi/abs/10.1021/acs.nanolett.1c00180"
  },
  {
    "id": 30,
    "citation": "Livia Janice Widiapradja, Taewook Nam, Yeonsu Jeong, Hye-Jin Jin, Yangjin Lee, Kwanpyo Kim, Sangyoon Lee, Hyungjun Kim, Heesun Bae, and Seongil Im, 2D MoS2 Charge Injection Memory Transistors Utilizing Hetero‐Stack SiO2/HfO2 Dielectrics and Oxide Interface Traps, Adv. Elect. Mater., 2100074 (2021).",
    "year": 2021,
    "link": "https://onlinelibrary.wiley.com/doi/full/10.1002/aelm.202100074"
  },
  {
    "id": 29,
    "citation": "Ki-Tae Kim, Hye-Jin Jin, Wonjun Choi, Yeonsu Jeong, Hyung Gon Shin, Yangjin Lee, Kwanpyo Kim, and Seongil Im, High Performance β‐Ga2O3 Schottky Barrier Transistors with Large Work Function TMD Gate of NbS2 and TaS2, Adv. Funct. Mater., 2010303 (2021).",
    "year": 2021,
    "link": "https://doi.org/10.1002/adfm.202010303"
  },
  {
    "id": 28,
    "citation": "Myeongjin Jang, Hyeonhu Bae, Yangjin Lee, Woongki Na, Byungkyu Yu, Soyeon Choi, Hyeonsik Cheong, Hoonkyung Lee, and Kwanpyo Kim, Unidirectional Alignment of AgCN Microwires on Distorted Transition Metal Dichalcogenide Crystals, ACS Appl. Mater. Interfaces, 13, 8727-8735 (2021).",
    "year": 2021,
    "link": "https://pubs.acs.org/doi/10.1021/acsami.0c20246"
  },
  {
    "id": 27,
    "citation": "Matteo Moschetta, Jong-Young Lee, João Rodrigues, Alice Podestà, Omar Varvicchio, Jangyup Son, Yangjin Lee, Kwanpyo Kim, Gwan-Hyoung Lee, Fabio Benfenati, Mattia Bramini, and Andrea Capasso, Hydrogenated Graphene Improves Neuronal Network Maturation and Excitatory Transmission, Adv. Bio., 2000177 (2021).",
    "year": 2021,
    "link": "https://onlinelibrary.wiley.com/doi/10.1002/adbi.202000177"
  },
  {
    "id": 26,
    "year": 2020,
    "citation": "Daniel Rossi, Xiaohan Liu, Yangjin Lee, Mohit Khurana, Joseph Puthenpurayil, Kwanpyo Kim, Alexey V. Akimov, Jinwoo Cheon, and Dong Hee Son, Intense Dark Exciton Emission from Strongly Quantum Confined CsPbBr3 Nanocrystals, Nano Lett., 20, 7321-7326 (2020).",
    "link": "https://pubs.acs.org/doi/10.1021/acs.nanolett.0c02714"
  },
  {
    "id": 25,
    "citation": "Ye-Jin Kim, Yangjin Lee, Kwanpyo Kim, and Oh-Hoon Kwon, Light-Induced Anisotropic Morphological Dynamics of Black Phosphorus Membranes Visualized by Dark-Field Ultrafast Electron Microscopy, ACS Nano, 14, 11383-11393 (2020).",
    "year": 2020,
    "link": "https://pubs.acs.org/doi/10.1021/acsnano.0c03644"
  },
  {
    "id": 24,
    "citation": "Taewook Kim, Donghee Kang, Yangjin Lee, Sungjae Hong, Hyung Gon Shin, Heesun Bae, Yeonjin Yi, Kwanpyo Kim, and Seongil Im, 2D TMD Channel Transistors with ZnO Nanowire Gate for Extended Nonvolatile Memory Applications, Adv. Funct. Mater., 2004140 (2020).",
    "year": 2020,
    "link": "https://onlinelibrary.wiley.com/doi/full/10.1002/adfm.202004140"
  },
  {
    "id": 23,
    "citation": "Tharith Sriv, Thi Minh Hai Nguyen, Yangjin Lee, Soo Yeon Lim, Van Quang Nguen, Kwanpyo Kim, Sunglae Cho, and Hyeonsik Cheong, Optical phonons of SnSe(1−x)Sx layered semiconductor alloys, Sci. Rep., 10, 11761 (2020).",
    "year": 2020,
    "link": "https://nature.com/articles/s41598-020-68744-2"
  },
  {
    "id": 22,
    "citation": "Shinyoung Choi, Nguyen Ngan Nguyen, Yangjin Lee, Seong‐Jun Yang, Kwanpyo Kim, Kilwon Cho, and Cheol‐Joo Kim, Nanoscale Molecular Building Blocks for Layer‐by‐Layer Assembly, Adv. Mater. Inter., 7, 2000522 (2020).",
    "year": 2020,
    "link": "https://onlinelibrary.wiley.com/doi/full/10.1002/admi.202000522"
  },
  {
    "id": 21,
    "citation": "Sung Jin Yang, Kyu-Tae Park, Jaeho Im, Sungjae Hong, Yangjin Lee, Byung-Wook Min, Kwanpyo Kim, and Seongil Im, Ultrafast 27 GHz cutoff frequency in semitransparent vertical WSe2 Schottky diodes with extremely low contact resistance, Nature Commun., 11, 1574 (2020).",
    "year": 2020,
    "link": "https://nature.com/articles/s41467-020-15419-1"
  },
  {
    "id": 20,
    "citation": "Hye-Jin Jin, Jayeong Kim, Yejin Kim, Seokhyun Yoon, Yangjin Lee, Kwanpyo Kim, and William Jo, Photo-response in 2D metal chalcogenide-ferroelectric oxide heterostructure controlled by spontaneous polarization, J. Mater. Chem. C, 8, 3724 (2020).",
    "year": 2020,
    "link": "https://pubs.rsc.org/en/content/articlelanding/2020/tc/c9tc05621a#!divAbstract"
  },
  {
    "id": 19,
    "title": "Fabrication and Imaging of Monolayer Phosphorene with Preferred Edge Configurations via Graphene-Assisted Layer-by-Layer Thinning",
    "journal": "Nano Lett.",
    "citation": "Yangjin Lee, Sol Lee, Jun-Yeong Yoon, Jinwoo Cheon, Hu Young Jeong, and Kwanpyo Kim, Fabrication and Imaging of Monolayer Phosphorene with Preferred Edge Configurations via Graphene-Assisted Layer-by-Layer Thinning, Nano Lett., 20, 559-566 (2020).",
    "year": 2020,
    "link": "https://pubs.acs.org/doi/abs/10.1021/acs.nanolett.9b04292"
  },
  {
    "id": 18,
    "title": "Universal Oriented van der Waals Epitaxy of 1D Cyanide Chains on Hexagonal 2D Crystals",
    "journal": "Adv. Sci.",
    "citation": "Yangjin Lee, Jahyun Koo, Sol Lee, Jun-Yeong Yoon, Kangwon Kim, Myeongjin Jang, Jeongsu Jang, Jeongheon Choe, Bao-Wen Li, Chinh Tam Le, Farman Ullah, Yong Soo Kim, Jun Yeon Hwang, Won Chul Lee, Rodney S. Ruoff, Hyeonsik Cheong, Jinwoo Cheon, Hoonkyung Lee, and Kwanpyo Kim, Universal Oriented van der Waals Epitaxy of 1D Cyanide Chains on Hexagonal 2D Crystals, Adv. Sci., 1900757 (2020).",
    "year": 2020,
    "link": "https://onlinelibrary.wiley.com/doi/full/10.1002/advs.201900757"
  },
  {
    "id": 17,
    "citation": "Anh Duc Nguyen, Tri Khoa Nguyen, Chinh Tam Le, Sungdo Kim, Farman Ullah, Yangjin Lee, Sol Lee, Kwanpyo Kim, Dooyong Lee, Sungkyun Park, Jong-Seong Bae, Joon I. Jang, and Yong Soo Kim, Nitrogen Plasma Treated Continuous Monolayer MoS2 for Improving Hydrogen Evolution Reaction, ACS Omega, 4, 21509 (2019).",
    "year": 2019,
    "link": "https://pubs.acs.org/doi/10.1021/acsomega.9b03205"
  },
  {
    "id": 16,
    "year": 2019,
    "citation": "Jeongheon Choe, Yangjin Lee, Jungwon Park, Yunho Kim, Chae Un Kim, and Kwanpyo Kim, Direct imaging of structural disordering and heterogeneous dynamics of fullerene molecular liquid, Nature Commun., 10, 4395 (2019).",
    "link": "https://nature.com/articles/s41467-019-12320-4"
  },
  {
    "id": 15,
    "year": 2019,
    "citation": "Jong Kook Won, Chahwan Hwang, Kyunghan Ahn, Seong-Young Choi, Yongkyu Lee, Jaehyun Kim, Yangjin Lee, Sung Kyu Park, In Chung, Choongik Kim, Kwanpyo Kim, Sang Hyun Ahn, Minhyung Lee, and Myung-Gil Kim, Controlled synthesis of SnSxSe2−x nanoplate alloys via synergetic control of reactant activity and surface defect passivation control with surfactant and co-surfactant mixture, J. Solid State Chem., 278, 120887 (2019).",
    "link": "https://sciencedirect.com/science/article/pii/S0022459619303822"
  },
  {
    "id": 14,
    "year": 2019,
    "citation": "Seung Jun Yang, Yangjin Lee, Jin Hong Kim, Byoung Ki Choi, Hyuk Jin Kim, Hu Young Jeong, Kwanpyo Kim, Jin Sik Choi, Young Jun Chang, Single-step synthesis of wrinkled MoSe2 thin films, Curr. Appl. Phys., 19, 273 (2019).",
    "link": "https://sciencedirect.com/science/article/pii/S1567173918303274"
  },
  {
    "id": 13,
    "citation": "Jeongsu Jang†, Yangjin Lee†, Jun-Yeong Yoon, Hoon Hahn Yoon, Jahyun Koo, Jeongheon Choe, Sungho Jeon, Jongbaek Sung, Jungwon Park, Won Chul Lee, Hoonkyung Lee, Hu Young Jeong, Kibog Park, and Kwanpyo Kim, One-Dimensional Assembly on Two-Dimensions: AuCN Nanowire Epitaxy on Graphene for Hybrid Phototransistors, Nano Lett., 18, 6214-6221 (2018). (†Equal contribution)",
    "year": 2018,
    "link": "https://pubs.acs.org/doi/10.1021/acs.nanolett.8b02259"
  },
  {
    "id": 12,
    "citation": "Jiwoong Yang, Kihwan Kim, Yangjin Lee, Kwanpyo Kim, Won Chul Lee, and Jungwon Park, Self-organized growth and self-assembly of nanostructures on 2D materials, FlatChem, 5, 50 (2017).",
    "year": 2017,
    "link": "https://sciencedirect.com/science/article/pii/S245226271730065X"
  },
  {
    "id": 11,
    "citation": "Farman Ullah, Yumin Sim, Chinh Tam Le, Maeng-Je Seong, Joon I. Jang, Sonny H. Rhim, Bien Cuong Tran Khac, Koo-Hyun Chung, Kibog Park, Yangjin Lee, Kwanpyo Kim, Hu Young Jeong, and Yong Soo Kim, Growth and Simultaneous Valleys Manipulation of Two-Dimensional MoSe2-WSe2 Lateral Heterostructure, ACS Nano, 11, 8822 (2017).",
    "year": 2017,
    "link": "https://pubs.acs.org/doi/abs/10.1021/acsnano.7b02914"
  },
  {
    "id": 10,
    "citation": "John W. F. To, Jia Wei Desmond Ng, Samira Siahrostami, Ai Leen Koh, Yangjin Lee, Zhihua Chen, Kara D. Fong, Shucheng Chen, Jiajun He, Won-Gyu Bae, Jennifer Wilcox, Hu Young Jeong, Kwanpyo Kim, Felix Studt, Jens K. Nørskov, Thomas F. Jaramillo, and Zhenan Bao, High-performance oxygen reduction and evolution carbon catalysis: From mechanistic studies to device integration, Nano Res., 10, 1163 (2017).",
    "year": 2017,
    "link": "https://link.springer.com/article/10.1007/s12274-016-1347-8"
  },
  {
    "id": 9,
    "citation": "Yangjin Lee, Jun-Yeong Yoon, Declan Scullion, Jeongsu Jang, Elton J. G. Santos, Hu Young Jeong, and Kwanpyo Kim, Atomic-scale imaging of few-layer black phosphorus and its reconstructed edge, J. Phys. D: Appl. Phys., 50, 084003 (2017).",
    "year": 2017,
    "link": "https://iopscience.iop.org/article/10.1088/1361-6463/aa5583"
  },
  {
    "id": 8,
    "citation": "Jonghyeok Kim, Kitaek Lim, Yangjin Lee, Jongin Kim, Kihwan Kim, Jungwon Park, Kwanpyo Kim, Won Chul Lee, Precise Identification of Graphene's Crystal Structures by Removable Nanowire Epitaxy, J. Phys. Chem. Lett., 8, 1302 (2017).",
    "year": 2017,
    "link": "https://pubs.acs.org/doi/full/10.1021/acs.jpclett.7b00279"
  },
  {
    "id": 7,
    "citation": "Jeongheon Choe, Yangjin Lee, Lei Fang, Gun-Do Lee, Zhenan Bao, and Kwanpyo Kim, Direct imaging of rotating molecules anchored on graphene, Nanoscale, 8, 13174 (2016).",
    "year": 2016,
    "link": "https://pubs.rsc.org/en/content/articlelanding/2016/nr/c6nr04251a#!divAbstract"
  },
  {
    "id": 6,
    "citation": "Byung Soo Lee, Yangjin Lee, Jun Yeon Hwang, and Young Chul Choi, Structural properties of reduced graphene oxides prepared using various reducing agents, Carbon lett., 16, 255 (2015).",
    "year": 2015,
    "link": "https://koreascience.or.kr/article/JAKO201536553086545.page"
  },
  {
    "id": 5,
    "citation": "Moo Sung Kim, Dong Hun Lee, Chang Hyo Kim, Yang Jin Lee, Jun Yeon Hwang, Cheol-Min Yang, Yoong Ahm Kim, and Kap Seung Yang, Shell–core structured carbon fibers via melt spinning of petroleum- and wood-processing waste blends, Carbon, 85, 194 (2015).",
    "year": 2015,
    "link": "https://sciencedirect.com/science/article/pii/S0008622314012615"
  },
  {
    "id": 4,
    "citation": "Chang Hyo Kim, Moo Sung Kim, Yoong Ahm Kim, Kap Seung Yang, Seung Jo Baek, Young-Jun Lee, Cheol-Min Yang, Yang Jin Lee, and Jun Yeon Hwang, Electro-conductively deposited carbon fibers for power controllable heating elements, RSC Adv., 5, 26998 (2015).",
    "year": 2015,
    "link": "https://pubs.rsc.org/en/content/articlelanding/2015/ra/c5ra01296a#!divAbstract"
  },
  {
    "id": 3,
    "citation": "Hanbin Jeong, Hwa Jung Kim, Yang Jin Lee, Jun Yeon Hwang, Ok-Kyung Park, Jae-Hyeung Wee, Cheol-Min Yang, Bon-Cheol Ku, and Jae Kwan Lee, Amino acids derived nitrogen-doped carbon materials for electrochemical capacitive energy storage, Mater. Lett., 145, 273 (2015).",
    "year": 2015,
    "link": "https://sciencedirect.com/science/article/pii/S0167577X15000804"
  },
  {
    "id": 2,
    "citation": "Ki-Heon Lee, Jeong-Hoon Lee, Hee-Don Kang, Chang-Yeol Han, Seung Muk Bae, Yangjin Lee, Jun Yeon Hwang, and Heesun Yang, Highly fluorescence-stable blue CdZnS/ZnS quantum dots against degradable environmental conditions, J. Alloys Compd., 610, 511 (2014).",
    "year": 2014,
    "link": "https://sciencedirect.com/science/article/pii/S092583881401127X"
  },
  {
    "id": 1,
    "citation": "Jong-Hoon Kim, Ki-Heon Lee, Dae-Yeon Jo, Yangjin Lee, Jun Yeon Hwang, and Heesun Yang, Cu−In−Ga−S quantum dot composition-dependent device performance of electrically driven light-emitting diodes, Appl. Phys. Lett., 105, 133104 (2014).",
    "year": 2014,
    "link": "https://aip.scitation.org/doi/10.1063/1.4896911"
  }
];
