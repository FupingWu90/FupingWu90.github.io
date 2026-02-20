// ============================================================
// data.js  —  所有内容数据，按需修改此文件即可
// All site content data. Edit this file to update the site.
// ============================================================


// ============================================================
// 论文 / Publications
// 字段说明:
//   year        {number}  发表年份
//   type        {string}  '文章' | '专利'
//   firstAuthor {boolean} 本人是否第一/通讯作者（蓝色高亮）
//   authors     {string}  作者列表，本人姓名用 <u>...</u> 包裹
//   title       {string}  论文标题
//   venue       {string}  期刊/会议名称
//   isOral      {boolean} 是否 Oral 汇报
//   links       {Array}   [{text:'PDF', url:'...'}, ...]
// ============================================================
const publications = [

  // ---- 2025 ----
  {year:2025, type:'文章', firstAuthor:false,
   authors:'Zhuang X, Ding W, <u>Wu F</u>, Gao S, Li L, Wang S.',
   title:'Comprehensive Analysis and Computing of Real-World Medical Images: First MICCAI Challenge, CARE 2024 (Vol. 15548).',
   venue:'Springer Nature', isOral:false,
   links:[{text:'Book', url:'https://books.google.co.uk/books?hl=en&lr=&id=ZlJTEQAAQBAJ&oi=fnd&pg=PR5&ots=rpWzxGljBd&sig=ex-qaqYXj37dEqFmyCJ2sRVVC5c#v=onepage&q&f=false'}]},

  {year:2025, type:'文章', firstAuthor:false,
   authors:'Liu Y, Gao Z, Shi N, <u>Wu F</u>, Shi Y, Chen Q, Zhuang X.',
   title:'MERIT: Multi-view evidential learning for reliable and interpretable liver fibrosis staging.',
   venue:'Medical Image Analysis', isOral:false,
   links:[{text:'PDF', url:'https://www.sciencedirect.com/science/article/pii/S1361841525000556?casa_token=xSjYfJDKoDUAAAAA:Sg8pIGLJ9s-DloDmGECxKHQhVZ1kO2PtVTHhu9YIyIoeq1qqslcmZpbGk346_oaUp4kzxuSFDw'}]},

  {year:2025, type:'文章', firstAuthor:false,
   authors:'Zhang L, <u>Wu F</u>, Bronik K, Papiez BW.',
   title:'Diffuseg: domain-driven diffusion for medical image segmentation.',
   venue:'IEEE Journal of Biomedical and Health Informatics', isOral:false,
   links:[{text:'PDF', url:'https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=10830519'}]},

  {year:2025, type:'文章', firstAuthor:false,
   authors:'Wang S, Gao S, <u>Wu F</u>, Zhuang X.',
   title:'InDeed: Interpretable image deep decomposition with guaranteed generalizability.',
   venue:'Submitted to IEEE TPAMI (under second round review)', isOral:false,
   links:[{text:'arXiv', url:'https://arxiv.org/abs/2501.01127'}]},

  {year:2025, type:'文章', firstAuthor:true,
   authors:'Yuzhu Li, An Sui, <u>Wu F*</u>, Xiahai Zhuang*.',
   title:'Uncertainty-Supervised Interpretable and Robust Evidential Segmentation.',
   venue:'MICCAI 2025', isOral:true,
   links:[]},

  // ---- 2024 ----
  {year:2024, type:'文章', firstAuthor:true,
   authors:'<u>Wu F#</u>, Zhang L, Sun Y, Mo Y, Nichols TE, Papiez BW.',
   title:'MT-CooL: Multi-Task Cooperative Learning via Flat Minima Searching.',
   venue:'IEEE Transactions on Medical Imaging (TMI)', isOral:false,
   links:[{text:'PDF', url:'https://ieeexplore.ieee.org/abstract/document/10778634?casa_token=4gA0rLrL2X8AAAAA:s4W4DHwwXxfiYmie7TIX4jdJbVn4i1wb9o09O6KxthxuO6NlvX4H94CSuyRAOD8QTB-omnuN'}]},

  {year:2024, type:'文章', firstAuthor:false,
   authors:'Li L#, <u>Wu F#</u>, Wang S#, et al.',
   title:'Multi-modality cardiac image analysis with deep learning.',
   venue:'Deep Learning for Medical Image Analysis (Book Chapter)', isOral:false,
   links:[{text:'PDF', url:'https://www.sciencedirect.com/science/article/abs/pii/B9780323851244000222'}]},

  {year:2024, type:'文章', firstAuthor:false,
   authors:'Mo Y, Liu F, Yang G, Wang S, Zheng J, <u>Wu F</u>, et al.',
   title:'Labelling with dynamics: A data-efficient learning paradigm for medical image segmentation.',
   venue:'Medical Image Analysis', isOral:false,
   links:[{text:'PDF', url:'https://www.sciencedirect.com/science/article/pii/S136184152400121X'}]},

  {year:2024, type:'文章', firstAuthor:false,
   authors:'Wan K, Wang B, <u>Wu F</u>, Gong H, Zhuang X.',
   title:'Context-Guided Continual Reinforcement Learning for Landmark Detection with Incomplete Data.',
   venue:'MICCAI 2024', isOral:false,
   links:[{text:'PDF', url:'https://link.springer.com/chapter/10.1007/978-3-031-72120-5_15'}]},

  {year:2024, type:'文章', firstAuthor:false,
   authors:'Wang Z, Ge X, Chen X, Li L, Ding W, Liu Y, <u>Wu F</u>, Jia D.',
   title:'Deep Combined Computing of Vascular Images with Tubular Shape-Guided Convolution.',
   venue:'International Workshop on Shape in Medical Imaging', isOral:false,
   links:[{text:'PDF', url:'https://link.springer.com/chapter/10.1007/978-3-031-75291-9_4'}]},

  // ---- 2023 ----
  {year:2023, type:'文章', firstAuthor:false,
   authors:'Pei C, <u>Wu F</u>, Yang M, et al.',
   title:'Multi-Source Domain Adaptation for Medical Image Segmentation.',
   venue:'IEEE Transactions on Medical Imaging (TMI)', isOral:false,
   links:[{text:'PDF', url:'https://ieeexplore.ieee.org/abstract/document/10371364?casa_token=PfdhMrqTkecAAAAA:8TQu-7nW99SPEcRV0YmMPlNMPYeAwMv8W3Wlyc4VHET3NvWYtCDtHy7w6Q4O3jY4dERKsQsB'}]},

  {year:2023, type:'文章', firstAuthor:false,
   authors:'Zhuang X, Li L, Wang S, <u>Wu F</u>.',
   title:'Left Atrial and Scar Quantification and Segmentation: First Challenge, LAScarQS 2022.',
   venue:'IEEE Transactions on Medical Imaging (TMI)', isOral:false,
   links:[{text:'Book', url:'https://books.google.co.uk/books?hl=en&lr=&id=dkq9EAAAQBAJ&oi=fnd&pg=PR5&dq=Left+Atrial+and+Scar+Quantification+and+Segmentation:+First+Challenge,+LAScarQS+2022&ots=IferE0yHFW&sig=RBnXO5Bypok6noqcCQ9w1em1_pU#v=onepage&q=Left%20Atrial%20and%20Scar%20Quantification%20and%20Segmentation%3A%20First%20Challenge%2C%20LAScarQS%202022&f=false'}]},

  {year:2023, type:'文章', firstAuthor:false,
   authors:'Li L#, <u>Wu F#</u>, Wang S#, et al. (Co-First Author)',
   title:'MyoPS: A benchmark of myocardial pathology segmentation combining three-sequence cardiac magnetic resonance images.',
   venue:'Medical Image Analysis', isOral:false,
   links:[{text:'PDF', url:'https://www.sciencedirect.com/science/article/pii/S1361841523000695'}]},

  {year:2023, type:'文章', firstAuthor:false,
   authors:'Wan K, Li L, Jia D, Gao S, Qian W, Wu Y, Lin H, Mu X, Gao X, Wang S, <u>Wu F</u>, Zhuang X.',
   title:'Multi-target landmark detection with incomplete images via reinforcement learning and shape prior embedding.',
   venue:'Medical Image Analysis', isOral:false,
   links:[{text:'PDF', url:'https://www.sciencedirect.com/science/article/pii/S1361841523001354'}]},

  {year:2023, type:'文章', firstAuthor:false,
   authors:'Gao Z, Liu Y, <u>Wu F</u>, Shi NN, Shi Y, Zhuang X.',
   title:'A Reliable and Interpretable Framework of Multi-view Learning for Liver Fibrosis Staging.',
   venue:'MICCAI 2023', isOral:true,
   links:[{text:'arXiv', url:'https://arxiv.org/abs/2306.12054'}]},

  {year:2023, type:'文章', firstAuthor:true,
   authors:'<u>Wu F</u>, Zhang L, Sun Y, Mo Y, Nichols T, Papiez BW.',
   title:'Multi-Task Cooperative Learning via Searching for Flat Minima.',
   venue:'MICCAI MedAGI Workshop 2023', isOral:true,
   links:[]},

  // ---- 2022 ----
  {year:2022, type:'文章', firstAuthor:true,
   authors:'<u>Wu F</u>, Zhuang X*.',
   title:'Minimizing Estimated Risks on Unlabeled Data: A New Formulation for Semi-Supervised Medical Image Segmentation.',
   venue:'IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)', isOral:false,
   links:[{text:'PDF', url:'https://ieeexplore.ieee.org/abstract/document/9921323'}, {text:'Code', url:'https://github.com/FupingWu90/MERU'}]},

  {year:2022, type:'文章', firstAuthor:false,
   authors:'Gao Z, <u>Wu F</u>, Gao W, Zhuang X*.',
   title:'A New Framework of Swarm Learning Consolidating Knowledge from Multi-Center Non-IID Data for Medical Image Segmentation.',
   venue:'IEEE Transactions on Medical Imaging (TMI)', isOral:false,
   links:[{text:'PDF', url:'https://ieeexplore.ieee.org/abstract/document/9943283'}, {text:'Code', url:'https://zmiclab.github.io/projects.html'}]},

  {year:2022, type:'文章', firstAuthor:false,
   authors:'Li L, <u>Wu F</u>, Wang S, et al. (Co-First Author)',
   title:'MyoPS: A Benchmark of Myocardial Pathology Segmentation Combining Three-Sequence Cardiac Magnetic Resonance Images.',
   venue:'Arxiv (2022)', isOral:false,
   links:[{text:'PDF', url:'https://arxiv.org/abs/2201.03186'}]},

  {year:2022, type:'文章', firstAuthor:false,
   authors:'Gao Z, Li L, <u>Wu F</u>, Wang S, Zhuang X*.',
   title:'Decoupling Predictions in Distributed Learning for Multi-center Left Atrial MRI Segmentation.',
   venue:'MICCAI 2022', isOral:false,
   links:[{text:'PDF', url:'https://link.springer.com/chapter/10.1007/978-3-031-16431-6_49'}, {text:'Code', url:'https://github.com/key1589745/decouple_predict'}]},

  {year:2022, type:'文章', firstAuthor:false,
   authors:'Zheng Y, <u>Wu F</u>, Papiez BW.',
   title:'An Ensemble Method to Automatically Grade Diabetic Retinopathy with Optical Coherence Tomography Angiography Images.',
   venue:'MICCAI 2022 Challenge-DRAC', isOral:false,
   links:[{text:'PDF', url:'https://arxiv.org/abs/2212.06265'}, {text:'Code', url:'https://github.com/Yuhanhani/DR-Grading-DRIMGA-'}]},

  // ---- 2021 ----
  {year:2021, type:'文章', firstAuthor:true,
   authors:'<u>Wu F</u>, Zhuang X*.',
   title:'Unsupervised Domain Adaptation with Variational Approximation for Cardiac Segmentation.',
   venue:'IEEE Transactions on Medical Imaging (TMI)', isOral:false,
   links:[{text:'PDF', url:'https://ieeexplore.ieee.org/document/9459711/'}, {text:'Code', url:'https://github.com/FupingWu90/VarDA'}]},

  {year:2021, type:'文章', firstAuthor:false,
   authors:'Pei C, <u>Wu F</u>, Huang L, Zhuang X*.',
   title:'Disentangle domain features for cross-modality cardiac image segmentation.',
   venue:'Medical Image Analysis', isOral:false,
   links:[{text:'PDF', url:'https://www.sciencedirect.com/science/article/abs/pii/S1361841521001249'}, {text:'Code', url:'https://github.com/Endless-Hao/DDFSeg'}]},

  {year:2021, type:'文章', firstAuthor:true,
   authors:'<u>Wu F</u>, Li L, Zhuang X*.',
   title:'Multi-modality cardiac segmentation via mixing domains for unsupervised adaptation.',
   venue:'MICCAI-STACOM 2021', isOral:false,
   links:[{text:'PDF', url:'https://link.springer.com/chapter/10.1007/978-3-030-93722-5_20'}]},

  // ---- 2020 ----
  {year:2020, type:'文章', firstAuthor:true,
   authors:'<u>Wu F</u>, Zhuang X*.',
   title:'CF Distance: A New Domain Discrepancy Metric and Application to Explicit Domain Adaptation for Cross-Modality Cardiac Image Segmentation.',
   venue:'IEEE Transactions on Medical Imaging (TMI)', isOral:false,
   links:[{text:'PDF', url:'https://ieeexplore.ieee.org/document/9165963'}, {text:'Code', url:'https://github.com/FupingWu90/CFDnet'}]},

  {year:2020, type:'文章', firstAuthor:false,
   authors:'Li L, <u>Wu F</u>, Yang G, Xu L, Wong T, Mohiaddin R, Firmin D, Keegan J, Zhuang X*.',
   title:'Atrial Scar Quantification via Multi-scale CNN in the Graph-cuts Framework.',
   venue:'Medical Image Analysis', isOral:false,
   links:[{text:'PDF', url:'https://www.sciencedirect.com/science/article/pii/S1361841519301355'}]},

  {year:2020, type:'文章', firstAuthor:false,
   authors:'Li L, Zimmer VA, Ding W, <u>Wu F</u>, Schnabel JA, Zhuang X*.',
   title:'Random Style Transfer based Domain Generalization Networks Integrating Shape and Spatial Information.',
   venue:'MICCAI-STACOM 2020', isOral:false,
   links:[{text:'PDF', url:'https://link.springer.com/chapter/10.1007/978-3-030-68107-4_21'}]},

  // ---- 2018 ----
  {year:2018, type:'文章', firstAuthor:false,
   authors:'Li L, Yang G, <u>Wu F</u>, Wong T, Mohiaddin R, Firmin D, Keegan J, Xu L, Zhuang X*.',
   title:'Atrial scarring segmentation via potential learning in the graph-cut framework.',
   venue:'MICCAI-STACOM 2018', isOral:false,
   links:[{text:'PDF', url:'https://link.springer.com/chapter/10.1007/978-3-030-12029-0_17'}]},

  {year:2018, type:'文章', firstAuthor:true,
   authors:'<u>Wu F</u>, Li L, Yang G, Wong T, Mohiaddin R, Firmin D, Keegan J, Xu L, Zhuang X*.',
   title:'Atrial fibrosis quantification based on maximum likelihood estimator of multivariate images.',
   venue:'MICCAI 2018', isOral:false,
   links:[{text:'PDF', url:'https://link.springer.com/chapter/10.1007/978-3-030-00937-3_69'}]},

];


// ============================================================
// 消息 / News
// 字段说明:
//   date  {string}  显示的时间，如 '2025-06' 或 '2025'
//   tag   {string}  'paper' | 'award' | 'hiring' | 'event'
//   title {object}  {zh:'...', en:'...'}
//   body  {object}  {zh:'...', en:'...'}
// 最新的条目放在数组最前面；首页只显示前 6 条
// ============================================================
const newsData = [

  {date:'2025', tag:'paper',
   title:{zh:'MICCAI 2025 Oral 录用', en:'MICCAI 2025 Oral Acceptance'},
   body:{zh:'论文 "Uncertainty-Supervised Interpretable and Robust Evidential Segmentation" 被 MICCAI 2025 接收为 Oral 汇报。',
         en:'Paper "Uncertainty-Supervised Interpretable and Robust Evidential Segmentation" accepted as Oral at MICCAI 2025.'}},

  {date:'2025', tag:'paper',
   title:{zh:'Medical Image Analysis 新论文', en:'New Paper in Medical Image Analysis'},
   body:{zh:'MERIT: Multi-view evidential learning for reliable and interpretable liver fibrosis staging 发表于 Medical Image Analysis。',
         en:'MERIT: Multi-view evidential learning for reliable and interpretable liver fibrosis staging published in Medical Image Analysis.'}},

  {date:'2025', tag:'paper',
   title:{zh:'IEEE JBHI 论文发表', en:'Paper Published in IEEE JBHI'},
   body:{zh:'Diffuseg: domain-driven diffusion for medical image segmentation 发表于 IEEE Journal of Biomedical and Health Informatics。',
         en:'Diffuseg: domain-driven diffusion for medical image segmentation published in IEEE JBHI.'}},

  {date:'2025', tag:'event',
   title:{zh:'联合组织 CARE2025 挑战赛', en:'Co-organizing CARE2025 Challenge'},
   body:{zh:'正在联合组织 MICCAI 2025 挑战赛 CARE2025: Comprehensive Analysis & computing of REal-world medical images。',
         en:'Co-organizing MICCAI 2025 Challenge CARE2025: Comprehensive Analysis & computing of REal-world medical images.'}},

  {date:'2024', tag:'paper',
   title:{zh:'TMI 2024 论文发表', en:'TMI 2024 Paper Published'},
   body:{zh:'MT-CooL: Multi-Task Cooperative Learning via Flat Minima Searching 发表于 IEEE Transactions on Medical Imaging。',
         en:'MT-CooL: Multi-Task Cooperative Learning via Flat Minima Searching published in IEEE TMI.'}},

  {date:'2024', tag:'event',
   title:{zh:'联合组织 CARE2024 挑战赛', en:'Co-organized CARE2024 Challenge'},
   body:{zh:'成功联合组织了 MICCAI 2024 挑战赛 CARE2024: Comprehensive Analysis & computing of REal-world medical images。',
         en:'Successfully co-organized MICCAI 2024 Challenge CARE2024.'}},

  {date:'2023', tag:'paper',
   title:{zh:'MICCAI 2023 Oral 论文', en:'MICCAI 2023 Oral Paper'},
   body:{zh:'A Reliable and Interpretable Framework of Multi-view Learning for Liver Fibrosis Staging 被 MICCAI 2023 录用为 Oral 汇报。',
         en:'A Reliable and Interpretable Framework of Multi-view Learning for Liver Fibrosis Staging accepted as Oral at MICCAI 2023.'}},

  {date:'2022', tag:'paper',
   title:{zh:'TPAMI 论文发表', en:'TPAMI Paper Published'},
   body:{zh:'Minimizing Estimated Risks on Unlabeled Data 发表于 IEEE TPAMI。',
         en:'Minimizing Estimated Risks on Unlabeled Data published in IEEE TPAMI.'}},

  {date:'2022', tag:'event',
   title:{zh:'联合组织 LAScarQS 2022', en:'Co-organized LAScarQS 2022'},
   body:{zh:'成功联合组织了 MICCAI 2022 挑战赛 LAScarQS 2022: Left Atrial and Scar Quantification & Segmentation Challenge。',
         en:'Successfully co-organized MICCAI 2022 Challenge LAScarQS 2022.'}},

];


// ============================================================
// 团队成员 / Team Members
// 字段说明:
//   name     {string}  姓名
//   role     {string}  '博后' | '博士' | '硕士' | '已毕业'
//   photo    {string}  图片路径，如 './team/zhangsan.jpg'；无照片留空字符串
//   zh_desc  {string}  中文简介
//   en_desc  {string}  英文简介
// ============================================================
const teamMembers = [

  {name:'Fuping Wu', role:'博后',
   photo:'./selfish.jpg',
   zh_desc:'牛津大学/帝国理工学院博士后研究员。研究方向：医学图像分析、影像遗传学。',
   en_desc:'Postdoctoral Researcher at University of Oxford/Imperial College London. Research: medical image analysis, domain adaptation, multi-task learning, imaging genetics.'},

  // ---- 以下为招募占位，请用真实成员替换 ----
  // ---- Placeholder entries — replace with real members ----
//   {name:'待招募 / Opening', role:'博士',
//    photo:'',
//    zh_desc:'正在招募对医学图像分析、机器学习感兴趣的博士生，欢迎联系！',
//    en_desc:'We are recruiting PhD students interested in medical image analysis and machine learning. Feel free to reach out!'},

//   {name:'待招募 / Opening', role:'硕士',
//    photo:'',
//    zh_desc:'正在招募对医学图像分析感兴趣的硕士生，欢迎联系！',
//    en_desc:'We are recruiting Master students interested in medical image analysis. Feel free to reach out!'},

];


// ============================================================
// 课程 / Courses
// 字段说明:
//   year      {string}  学年，如 '2024-2025'
//   semester  {object}  {zh:'秋季', en:'Autumn'}
//   name      {string}  课程名称（中英文通用则一个字段即可）
//   level     {object}  {zh:'研究生', en:'Graduate'}
//   desc      {object}  {zh:'...', en:'...'}
// ============================================================
const courses = [

  // 示例（取消注释并修改）/ Example (uncomment and edit):
  // {year:'2024-2025',
  //  semester:{zh:'秋季', en:'Autumn'},
  //  name:'Machine Learning for Medical Imaging',
  //  level:{zh:'研究生', en:'Graduate'},
  //  desc:{zh:'介绍医学图像分析中的机器学习方法。', en:'Introduction to machine learning methods in medical image analysis.'}},

];
