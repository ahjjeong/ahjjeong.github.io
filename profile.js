// 내 정보는 이 파일에서 수정하세요. 내용은 최아정_cv.pdf, 포트폴리오_최아정.pdf, research projects 보고서 기준으로 채웠습니다.
// HTML 태그 대신 일반 텍스트를 입력하세요. 비워 둔 링크는 표시하지 않습니다.
window.PROFILE = {
  name: 'Ahjeong Choi',
  description: 'M.S. student at Seoul National University (DSBA Lab), working on retrieval strategies for agentic RAG and LLM reasoning.',
  role: 'M.S. Student',
  department: 'Industrial Engineering',
  affiliation: 'Seoul National University',
  lab: 'Data Science & Business Analytics (DSBA) Lab.',
  labUrl: 'https://dsba.snu.ac.kr/',
  location: 'Seoul, Republic of Korea',
  photo: 'assets/profile/photo.jpg', // 프로필 사진(정사각형)
  photoDark: '', // 다크 모드용 사진을 따로 쓰려면 경로를 넣으세요(비우면 photo를 그대로 씁니다)
  email: 'ahjeong_choi@snu.ac.kr',
  github: 'https://github.com/ahjjeong',
  linkedin: 'https://www.linkedin.com/in/choi-ahjeong/',
  scholar: '',
  cv: 'assets/cv/AhjeongChoi_CV.pdf',
  // 본문에서 이 문구는 파란색으로 강조됩니다.
  highlights: ['agentic RAG systems'],
  // 본문·교육 항목에서 이 이름이 나오면 자동으로 링크가 걸립니다.
  inlineLinks: {
    'Pilsung Kang': 'https://scholar.google.com/citations?user=I2pcWZIAAAAJ&hl=en',
  },
  greeting: "Hi, I'm Ahjeong Choi.",
  bio: [
    "I'm an M.S. student in Industrial Engineering at Seoul National University, advised by Prof. Pilsung Kang.\nMy research focuses on retrieval strategies for agentic RAG systems, deciding when and what to retrieve so that LLM agents can reason efficiently and reliably over large corpora.",
    {
      lead: 'My current research interests include:',
      items: ['Natural Language Processing', 'Retrieval-Augmented Generation (RAG) and Agentic Search', 'LLM Reasoning and Agentic AI'],
    },
  ],
  // 배열을 []로 비우면 해당 섹션과 메뉴가 함께 숨겨집니다. 최근 시작한 항목이 위로 옵니다.
  education: [
    {
      title: 'Seoul National University',
      subtitle: 'M.S. in Industrial Engineering',
      description: 'Data Science & Business Analytics (DSBA) Lab. (Advisor: Prof. Pilsung Kang)',
      period: 'Mar 2026 - Feb 2028 (exp.)',
      logo: 'assets/logos/snu.svg',
    },
    {
      title: 'University of Sheffield',
      subtitle: 'Exchange Student',
      description: 'Sheffield, United Kingdom',
      period: 'Feb 2024 - Jul 2024',
      logo: 'assets/logos/sheffield.png',
    },
    {
      title: 'Korea University',
      subtitle: 'B.S. in Industrial Management Engineering',
      description: 'GPA 4.24/4.5 (Major GPA 4.29/4.5)',
      period: 'Mar 2021 - Feb 2026',
      logo: 'assets/logos/korea.png',
    },
  ],
  // 논문이 생기면 jinwwo.github.io 형식대로 추가하세요. 비어 있으면 섹션과 메뉴가 숨겨집니다.
  publications: [],
  // 시작일 기준 내림차순(최신이 위)입니다.
  // image: 프로젝트 그림(클릭하면 크게 보기), details: 펼쳐 보기 안의 Problem / My role / Results.
  projects: [
    {
      company: 'Samsung Electronics DS',
      title: 'Ontology- and Knowledge-Graph-Based Agent for Root-Cause Analysis of Semiconductor Utility Equipment Sensor Anomalies',
      description: 'Developing an LLM agent that links anomalies in multivariate sensor time series to a knowledge graph of equipment structure and operating rules, then proposes root-cause candidates with their propagation path and evidence.',
      status: 'Upcoming',
      image: 'assets/projects/samsung-rca.svg',
      imageAlt: 'Four steps: sensor time series, equipment documents and operating context are gathered; a knowledge graph and lead-lag analysis show what is connected and in what order changes spread; an LLM agent reasons with graph and lag tools; it returns ranked root-cause candidates with the propagation path and evidence.',
      details: {
        problem: [
          'Responding to equipment anomalies requires checking equipment connections, the order in which variables changed, and operating conditions together, not just single-sensor thresholds.',
          'Statistical correlation alone cannot separate physical propagation from the effect of shared operating conditions such as weather or start-up and shutdown.',
          'LLM agents for root-cause analysis are still unreliable, so their reasoning needs to be grounded in physical equipment knowledge and fast enough for emergency response.',
        ],
        role: [
          'Structuring equipment, sensor tags, connections and operating rules into a knowledge graph.',
          'Building lead-lag analysis that accounts for environmental and operating conditions.',
          'Designing an agent workflow that calls graph-search and time-series tools, ranks candidates with supporting and refuting evidence, and holds its verdict when evidence is insufficient.',
        ],
      },
      tags: ['Agentic AI', 'Knowledge Graph', 'Root-Cause Analysis'],
      links: [],
    },
    {
      company: 'ETRI (Electronics and Telecommunications Research Institute)',
      title: 'Location-Based Anomaly Detection from Individual Daily Movement Patterns',
      description: 'Developed a real-time location anomaly detection system that learns each electronically monitored subject\'s daily movement patterns, detects abnormal behavior, and explains the evidence behind each alert.',
      period: 'Jun 2026 - Nov 2026',
      image: 'assets/projects/etri-location-ad.svg',
      imageAlt: 'Three steps: an LLM agent turns scenario text into GPS trajectories with anomaly labels; a personalized model scores each point against the person\'s own memory of places, times and movement; alerts are explained to operators with a risk score, reasons, briefing reports and a real-time server.',
      details: {
        problem: [
          'Real location data of monitored subjects cannot leave secure environments, making it hard to secure enough data for training and evaluation.',
          'GPS coordinates alone carry little context about each individual\'s movement patterns, and most existing trajectory anomaly detectors performed poorly on this data.',
          'Operators in the control center need explanations of why a movement was judged anomalous.',
        ],
        role: [
          'Built a scenario-based trajectory benchmark with LLM agents and map data, and validated it against real collected trajectories.',
          'Evaluated a range of anomaly detection models and improvement factors step by step, and advanced personalized detectors centered on PatchTransformer and LM-TAD.',
          'Applied XAI to quantify the movement variables and locations behind each anomaly decision, and built an operator dashboard.',
        ],
        results: [
          'The team\'s final personalized model (PPMMD) reached AUROC 0.897 on real collected data, the best of six compared models.',
          'Detected 88% of injected synthetic anomalies within two observations.',
          'Delivered an installable real-time detection server with XAI explanations and a 0 to 100 risk score.',
        ],
      },
      tags: ['Location Anomaly Detection', 'LLM-Generated Benchmark', 'Explainable AI'],
      links: [],
    },
    {
      company: 'Meritz Fire & Marine Insurance',
      title: 'Contextual-Bandit Policy Framework for Selecting and Combining Insurance Remodeling Strategies',
      description: 'Developed a contextual-bandit recommendation policy that selects the best insurance remodeling strategy from customer information, existing contracts and consultation context, together with delayed-reward handling and offline policy evaluation.',
      period: 'May 2026 - Nov 2026',
      image: 'assets/projects/meritz-bandit.svg',
      imageAlt: 'Four steps: customer, coverage and needs form the context and strategies A, B and C are the actions; a learning, rule and safety channel produce a decision score; delayed rewards go into a reward ledger; policies are checked with off-policy evaluation reproduced inside the company.',
      details: {
        problem: [
          'The right remodeling strategy depends on each customer\'s coverage, needs and policy structure, so a consistent selection criterion is hard to define.',
          'Outcomes such as contract conversion, premium and long-term value are delayed or only partially observed, which makes it hard to evaluate strategies and keep improving the policy.',
        ],
        role: [
          'Structured customer, policy and needs information as context, and defined remodeling strategies as actions.',
          'Developed a personalized recommendation framework combining a contextual bandit with domain priors, rules and a safety gate.',
          'Compared bandit policies and exploration strategies, and built an offline policy evaluation pipeline on operation logs.',
          'Implemented a feedback loop and policy-learning structure for delayed rewards (conversion, premium, KMV, expert evaluation).',
        ],
        results: [
          'Delivered reusable components: recommendation controls, a delayed-reward module, log audit and OPE validation, and a pipeline that reproduces experiments inside the company without exporting raw data.',
          'Diagnosed why personalization could not yet be validated on the current logs, and proposed a data and process roadmap from offline validation to online learning.',
        ],
      },
      tags: ['Contextual Bandit', 'Personalized Recommendation', 'Offline Policy Evaluation'],
      links: [],
    },
    {
      company: 'SK hynix · DRAM ALD Technology Team',
      title: 'Advisory on an Engineer-Emulating Model for Semiconductor Process-to-Yield Prediction',
      description: 'Advised an engineering team on building a model that emulates engineers\' judgment to predict a yield-related metric from sparse, heterogeneous semiconductor process data, flag abnormal wafers and explain which factors drove each flag.',
      period: 'Apr 2026',
      image: 'assets/projects/hynix-advisory.svg',
      imageAlt: 'Four steps: keep gaps in sparse process data and embed tool, chamber and slot IDs; compare GBDT, autoencoder, tabular Transformer and statistical baselines; estimate a yield metric per wafer and flag wafers past a threshold; explain each flag with SHAP top-k feature contributions, using attention only as a reference.',
      details: {
        problem: [
          'Process and metrology data are heterogeneous, with sparse measurements, categorical equipment context and high-dimensional sensor time series.',
          'Direct supervised regression had not worked well, and it was unclear whether a Transformer was the right architecture.',
          'Engineers needed the model to explain which factors drove each abnormal judgment.',
        ],
        role: [
          'Recommended comparing GBDT, anomaly-detection and statistical baselines before adopting tabular Transformers such as FT-Transformer.',
          'Proposed keeping missing values with masking or learnable mask tokens, and hierarchical learnable embeddings for composite equipment IDs.',
          'Suggested an estimation, sensing and reasoning pipeline with SHAP-based top-k feature attribution, treating attention weights only as a reference.',
        ],
      },
      tags: ['Yield Prediction', 'Semiconductor Process Data'],
      links: [],
    },
  ],
  experience: [
    {
      title: 'Data Mining Lab, KAIST Kim Jaechul Graduate School of AI',
      subtitle: 'Undergraduate Researcher',
      description: 'Conducted data mining research focused on Graph Neural Networks, and designed and initiated a research project on cosmetics recommendation using multimodal data.',
      period: 'Jul 2025 - Sep 2025',
      logo: 'assets/logos/kaist-ai.jpg',
      logoFill: true,
      stack: ['Graph Neural Networks', 'Multimodal Recommendation'],
    },
    {
      title: 'Kearney',
      subtitle: 'Research Assistant',
      description: 'Helped automate the steel sales system of a Korean steel company by replacing experience-based decisions with machine learning. Built a multi-output regressor forecasting steel demand by country and product category, and took part in the whole process from variable research to model development, interpretation and client deck creation.',
      period: 'Aug 2024 - Jan 2025',
      logo: 'assets/logos/kearney.jpg',
      logoFill: true,
      stack: ['Demand Forecasting', 'Multi-Output Regression', 'Consulting'],
    },
    {
      title: 'Smart Production Systems Lab, Korea University',
      subtitle: 'Undergraduate Researcher',
      description: 'Reviewed anomaly detection literature on current data for a leading semiconductor manufacturer\'s project, studied how modeling interaction in autonomous driving affects RUL estimation, and built a YOLO model detecting knives in CCTV footage (KIIE Student Competition).',
      period: 'Jul 2023 - Dec 2023',
      logo: 'assets/logos/korea.png',
      stack: ['Anomaly Detection', 'RUL Estimation', 'Object Detection'],
    },
  ],
  // 수상 내역
  honors: [
    {
      title: 'Best Poster Award · 2026 KDMS Summer Conference',
      description: 'Korean Data Mining Society.',
      period: 'Aug 2026',
      links: [],
    },
    {
      title: 'Academic Excellence Scholarship',
      description: 'Korea University.',
      period: 'Spring 2025, Spring 2024',
      links: [],
    },
    {
      title: '4th Place (Top 4.33%) · Mirae Asset Big Data Festival 2023',
      description: 'Stock market news reliability assessment. Mirae Asset Securities.',
      period: 'Oct 2023',
      links: [],
    },
  ],
  // location: 장소 칩, links: 아이콘 링크 칩(type: 'youtube' | 'article'). url이 비어 있으면 칩이 숨겨집니다.
  activities: [
    {
      logo: 'assets/logos/youtube.svg',
      title: 'DSBA Lab YouTube · Paper Review Talks',
      description: 'Our lab regularly shares paper-review talks on its YouTube channel.',
      links: [{ label: 'DSBA YouTube', url: 'https://www.youtube.com/@dsba2979', type: 'youtube' }],
    },
  ],
};
