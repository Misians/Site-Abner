import { Language } from '../useLanguage';
import larLabTeam from '../assets/optimized/lar-lab-team.webp';
import larLabRovers from '../assets/optimized/lar-lab-rovers.webp';
import larLibraryTeam from '../assets/optimized/lar-library-team.webp';
import larLibraryWide from '../assets/optimized/lar-library-wide.webp';
import larCorridor from '../assets/optimized/lar-corridor.webp';
import larGroupFull from '../assets/optimized/lar-group-full.webp';
import virtualCharactersImg from '../assets/optimized/virtual-characters.webp';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface AcademicLink {
  id: 'lattes' | 'orcid' | 'scholar' | 'uern' | 'email';
  label: LocalizedText;
  value: string;
  href: string;
}

export interface HighlightMetric {
  value: string;
  label: LocalizedText;
  sublabel: LocalizedText;
}

export interface ResearchArea {
  id: string;
  icon: 'bot' | 'eye' | 'cpu' | 'compass' | 'graduation' | 'brain';
  title: LocalizedText;
  summary: LocalizedText;
  keywords: string[];
}

export type PublicationType = 'journal' | 'conference' | 'chapter';

export interface Publication {
  id: string;
  year: number;
  type: PublicationType;
  title: LocalizedText;
  authors: string;
  venue: string;
  abstract: LocalizedText;
  tags: string[];
  bibtex: string;
  featured?: boolean;
  previewImage?: string;
  previewCaption?: LocalizedText;
}

export interface ResearchProject {
  id: string;
  category: 'robotics' | 'vision' | 'education' | 'math';
  categoryLabel: LocalizedText;
  status: 'active' | 'completed';
  nature: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  fullDescription: LocalizedText;
  technologies: string[];
  institution: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: LocalizedText;
  institution: LocalizedText;
  thesis?: LocalizedText;
  advisor?: string;
  scholarship?: LocalizedText;
  keywords?: LocalizedText;
  level: 'phd' | 'masters' | 'bachelors' | 'technical' | 'highschool';
}

export interface TeachingTrack {
  id: string;
  icon: 'book' | 'users' | 'flask' | 'award';
  title: LocalizedText;
  description: LocalizedText;
  items: LocalizedText[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  category: LocalizedText;
}

export const t = (text: LocalizedText, lang: Language): string => text[lang];

export const PROFILE = {
  fullName: 'Dr. Anderson Abner de Santana Souza',
  shortName: 'Prof. Dr. Anderson Abner',
  role: {
    pt: 'Professor Adjunto • Departamento de Ciência da Computação (DCC)',
    en: 'Adjunct Professor • Department of Computer Science (DCC)',
  },
  institution: {
    pt: 'Universidade do Estado do Rio Grande do Norte (UERN) — Campus Natal',
    en: 'State University of Rio Grande do Norte (UERN) — Natal Campus',
  },
  labRole: {
    pt: 'Coordenador e Fundador do LAR — Laboratório de Aprendizagem e Robótica',
    en: 'Coordinator & Founder of LAR — Learning and Robotics Laboratory',
  },
  email: 'andersonabner@uern.br',
  orcid: '0000-0002-7735-5630',
  lattesId: '2563070123322776',
  location: {
    pt: 'Natal, Rio Grande do Norte — Brasil',
    en: 'Natal, Rio Grande do Norte — Brazil',
  },
  heroLead: {
    pt: 'Pesquisador em Robótica Móvel, Robótica Educacional, Visão Computacional, Sistemas Embarcados, Filtragem Estocástica e Inteligência Artificial, unindo investigação científica e impacto social na educação e acessibilidade.',
    en: 'Researching Mobile Robotics, Educational Robotics, Computer Vision, Embedded Systems, Stochastic Filtering, and Artificial Intelligence — bridging scientific innovation with social impact in education and accessibility.',
  },
  biography: {
    pt: [
      'Doutor em Engenharia Elétrica e de Computação pela Universidade Federal do Rio Grande do Norte (UFRN, 2012), Mestre em Engenharia Elétrica (UFRN, 2008) e Bacharel em Engenharia de Computação (UFRN, 2005), com formação técnica inicial em Eletromecânica pelo CEFET-RN (2000).',
      'Atualmente é Professor Adjunto do Departamento de Ciência da Computação (DCC) da Universidade do Estado do Rio Grande do Norte (UERN), Campus Avançado de Natal, onde coordena o Laboratório de Aprendizagem e Robótica (LAR), institucionalizado em 2019.',
      'Sua produção científica e tecnológica concentra-se no desenvolvimento de métodos probabilísticos de mapeamento robótico (como a Grade de Ocupação-Elevação 2,5D/3D), plataformas robóticas educacionais de baixo custo (CellBots e Roboldo), tecnologias assistivas baseadas em visão computacional e formação colaborativa para educação inclusiva.',
    ],
    en: [
      'Ph.D. in Electrical and Computer Engineering from the Federal University of Rio Grande do Norte (UFRN, 2012), M.Sc. in Electrical Engineering (UFRN, 2008), and B.Sc. in Computer Engineering (UFRN, 2005), with a foundational technical degree in Electromechanics from CEFET-RN (2000).',
      'Currently an Adjunct Professor in the Department of Computer Science (DCC) at the State University of Rio Grande do Norte (UERN), Natal Campus, where he founded and coordinates the Learning and Robotics Laboratory (LAR), established in 2019.',
      'His research and technological development focus on probabilistic robotic mapping (including 2.5D/3D Occupancy-Elevation Grids), low-cost educational and social robotics platforms (CellBots and Roboldo), assistive computer vision systems for the visually impaired, and collaborative training for inclusive education.',
    ],
  },
};

export const ACADEMIC_LINKS: AcademicLink[] = [
  {
    id: 'lattes',
    label: { pt: 'Currículo Lattes', en: 'Lattes CV (CNPq)' },
    value: 'lattes.cnpq.br/2563070123322776',
    href: 'http://lattes.cnpq.br/2563070123322776',
  },
  {
    id: 'orcid',
    label: { pt: 'ORCID', en: 'ORCID' },
    value: '0000-0002-7735-5630',
    href: 'https://orcid.org/0000-0002-7735-5630',
  },
  {
    id: 'scholar',
    label: { pt: 'Google Scholar', en: 'Google Scholar' },
    value: 'Anderson Abner de Santana Souza',
    href: 'https://scholar.google.com/scholar?q=%22Anderson+Abner+de+Santana+Souza%22',
  },
  {
    id: 'uern',
    label: { pt: 'Portal UERN', en: 'UERN Institutional' },
    value: 'uern.br • Campus Natal',
    href: 'https://portal.uern.br/',
  },
  {
    id: 'email',
    label: { pt: 'E-mail Institucional', en: 'Institutional Email' },
    value: 'andersonabner@uern.br',
    href: 'mailto:andersonabner@uern.br',
  },
];

export const HIGHLIGHT_METRICS: HighlightMetric[] = [
  {
    value: 'Ph.D.',
    label: { pt: 'Doutorado pela UFRN', en: 'Ph.D. from UFRN' },
    sublabel: { pt: 'Mapeamento Robótico 2,5D (2012)', en: '2.5D Robotic Mapping (2012)' },
  },
  {
    value: 'LAR',
    label: { pt: 'Fundador & Coordenador', en: 'Founder & Coordinator' },
    sublabel: { pt: 'Institucionalizado na UERN em 2019', en: 'Established at UERN in 2019' },
  },
  {
    value: '6+',
    label: { pt: 'Linhas de Pesquisa', en: 'Research Lines' },
    sublabel: { pt: 'Robótica, Visão, IA & Embarcados', en: 'Robotics, Vision, AI & Embedded' },
  },
  {
    value: '20+',
    label: { pt: 'Anos em Pesquisa', en: 'Years in Research' },
    sublabel: { pt: 'Robótica Móvel & Ensino Superior', en: 'Mobile Robotics & Higher Ed' },
  },
];

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: 'mobile-robotics',
    icon: 'compass',
    title: { pt: 'Robótica Móvel & Mapeamento', en: 'Mobile Robotics & Mapping' },
    summary: {
      pt: 'Navegação autônoma, localização probabilística e construção de mapas 2,5D/3D (Occupancy-Elevation Grid) com sensores laser, sonar e visão estéreo.',
      en: 'Autonomous navigation, probabilistic localization, and 2.5D/3D mapping (Occupancy-Elevation Grid) using laser, sonar, and stereo vision sensors.',
    },
    keywords: ['OEG 2.5D/3D', 'SLAM', 'Autonomous Navigation', 'EKF'],
  },
  {
    id: 'educational-robotics',
    icon: 'graduation',
    title: { pt: 'Robótica Educacional & Social', en: 'Educational & Social Robotics' },
    summary: {
      pt: 'Plataformas acessíveis e de baixo custo como CellBots e Roboldo para democratizar o ensino de computação, idiomas e inclusão escolar.',
      en: 'Affordable, low-cost platforms such as CellBots and Roboldo designed to democratize computing education, language learning, and school inclusion.',
    },
    keywords: ['CellBots', 'Roboldo', 'Low-Cost Kits', 'Inclusive Education'],
  },
  {
    id: 'computer-vision',
    icon: 'eye',
    title: { pt: 'Visão Computacional & Assistiva', en: 'Computer Vision & Assistive Tech' },
    summary: {
      pt: 'Reconhecimento visual de objetos, VSLAM e fusão sensorial aplicados a sistemas de navegação segura para pessoas com deficiência visual.',
      en: 'Visual object recognition, VSLAM, and sensor fusion applied to safe navigation tools with audio feedback for visually impaired individuals.',
    },
    keywords: ['VSLAM', 'Stereo Vision', 'Sensor Fusion', 'Accessibility'],
  },
  {
    id: 'embedded-systems',
    icon: 'cpu',
    title: { pt: 'Sistemas Embarcados & Automação', en: 'Embedded Systems & Automation' },
    summary: {
      pt: 'Arquiteturas embarcadas, microcontroladores, integração de smartphones como unidades de processamento e soluções em Tecnologia Verde.',
      en: 'Embedded architectures, microcontrollers, smartphone-based robotic control units, and sustainable Green Technology automation.',
    },
    keywords: ['Microcontrollers', 'IoT', 'Smartphones', 'Green Tech'],
  },
  {
    id: 'stochastic-filtering',
    icon: 'bot',
    title: { pt: 'Filtragem Estocástica & Modelagem', en: 'Stochastic Filtering & Modeling' },
    summary: {
      pt: 'Modelagem probabilística de incertezas em sensores, Filtro de Kalman Estendido (EKF) e métodos numéricos aplicados à engenharia.',
      en: 'Probabilistic sensor uncertainty modeling, Extended Kalman Filter (EKF), and numerical methods for inverse problems in engineering.',
    },
    keywords: ['Extended Kalman Filter', 'Probabilistic Grids', 'Odometry', 'QIEP'],
  },
  {
    id: 'ai-hci',
    icon: 'brain',
    title: { pt: 'Inteligência Artificial & Interação', en: 'Artificial Intelligence & HCI' },
    summary: {
      pt: 'Inteligência computacional, agentes virtuais, percepção humana em jogos narrativos e interação humano-robô (HRI).',
      en: 'Computational intelligence, virtual agents, human perception in interactive narrative games, and Human-Robot Interaction (HRI).',
    },
    keywords: ['Computational Intelligence', 'HRI', 'Virtual Characters', 'Games'],
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'oeg-robotica-2016',
    year: 2016,
    type: 'journal',
    featured: true,
    title: {
      pt: 'Occupancy-elevation grid: an alternative approach for robotic mapping and navigation',
      en: 'Occupancy-elevation grid: an alternative approach for robotic mapping and navigation',
    },
    authors: 'A. A. S. Souza, L. M. G. Gonçalves',
    venue: 'Robotica (Cambridge University Press), Vol. 34, pp. 2592–2609',
    abstract: {
      pt: 'Apresenta um método de mapeamento 2,5D/3D para navegação robótica utilizando a técnica Occupancy-Elevation Grid (OEG). Cada célula do mapa armazena probabilidade de ocupação, elevação média do terreno e variância, permitindo que robôs determinem regiões livres e altura de obstáculos usando dados de laser e visão estéreo para navegação autônoma, exploração e planejamento de trajetórias.',
      en: 'Presents a 2.5D/3D mapping method for robotic navigation using the Occupancy-Elevation Grid (OEG) technique. Each map cell encodes occupancy probability, terrain elevation, and variance, enabling robots to assess traversability and obstacle height from laser and stereo data to support autonomous navigation, exploration, and path planning.',
    },
    tags: ['Robotic Mapping', 'OEG', 'Autonomous Navigation', 'Cambridge Univ. Press'],
    bibtex: `@article{souza2016occupancy,
  title={Occupancy-elevation grid: an alternative approach for robotic mapping and navigation},
  author={Souza, Anderson Abner de Santana and Gon{\\c{c}}alves, Luiz Marcos Garcia},
  journal={Robotica},
  publisher={Cambridge University Press},
  year={2016}
}`,
  },
  {
    id: 'cellbots-ieee-2012',
    year: 2012,
    type: 'journal',
    featured: true,
    title: {
      pt: 'Increasing Students’ Interest With Low-Cost CellBots',
      en: 'Increasing Students’ Interest With Low-Cost CellBots',
    },
    authors: 'R. V. Aroca, R. B. Gomes, D. M. Tavares, A. A. S. Souza, A. M. F. Burlamaqui, G. A. P. Caurin, L. M. G. Gonçalves',
    venue: 'IEEE Transactions on Education, Vol. 56, No. 1',
    abstract: {
      pt: 'Apresenta o CellBot, uma plataforma robótica educacional flexível e de baixo custo controlada diretamente pelo telefone celular dos próprios estudantes, eliminando a necessidade de microcontroladores complexos. Em levantamento realizado com 204 alunos, 83% relataram preferir esses robôs para potencializar o aprendizado e 71% expressaram interesse em possuir seu próprio kit em vez de depender de kits emprestados.',
      en: 'Introduces CellBot, a flexible and affordable educational robotic platform controlled directly by students’ own mobile phones, eliminating the need for dedicated microcontrollers. A survey of 204 students revealed that 83% preferred these robots to enhance learning and 71% wanted to own their personal robot rather than rely on borrowed kits.',
    },
    tags: ['CellBots', 'Educational Robotics', 'IEEE Transactions on Education', 'Low-Cost'],
    bibtex: `@article{aroca2012cellbots,
  title={Increasing students' interest with low-cost CellBots},
  author={Aroca, Rafael Vidal and Gomes, Rafael Beserra and Tavares, Dalton Matsuo and Souza, Anderson Abner de Santana and Burlamaqui, Aquiles M. F. and Caurin, Glauco A. P. and Gon{\\c{c}}alves, Luiz Marcos Garcia},
  journal={IEEE Transactions on Education},
  year={2012},
  publisher={IEEE}
}`,
  },
  {
    id: 'virtual-characters-validation',
    year: 2021,
    type: 'conference',
    featured: true,
    title: {
      pt: 'A Validation Study of the Human Perception of Virtual Characters’ Features',
      en: 'A Validation Study of the Human Perception of Virtual Characters’ Features',
    },
    authors: 'G. L. J. de Freitas, A. G. P. da Silva, R. B. Paradeda, A. A. S. Souza',
    venue: 'Anais SBC / Simpósio de Computação e Jogos Digitais',
    abstract: {
      pt: 'Estudo quantitativo sobre a validação da aparência e comportamento de personagens virtuais (NPCs) em jogos narrativos interativos. Participantes avaliaram temperamento, vestimenta e conduta de 40 personagens. Os resultados demonstram que características dos jogadores (como gênero e faixa etária) modulam a percepção e que atributos visuais (como estar bem ou mal vestido) são percebidos de maneira significativamente mais nítida do que traços comportamentais sutis.',
      en: 'A quantitative validation study investigating how players perceive the appearance and behavior of 40 virtual characters (NPCs) in interactive narrative games. Findings show that player demographics (such as gender and age) influence perception, and that visual cues (e.g., being well or poorly dressed) are recognized far more distinctly than subtle behavioral traits (e.g., honesty).',
    },
    tags: ['Virtual Characters', 'HCI', 'Narrative Games', 'Perception'],
    previewImage: virtualCharactersImg,
    previewCaption: {
      pt: 'Conjunto de personagens virtuais avaliados no estudo de percepção humana.',
      en: 'Set of virtual characters evaluated in the human perception study.',
    },
    bibtex: `@inproceedings{freitas2021validation,
  title={A Validation Study of the Human Perception of Virtual Characters' Features},
  author={de Freitas, Georgy L. J. and da Silva, Andr{\\'e} Gustavo Pereira and Paradeda, Raul Benites and Souza, Anderson Abner de Santana},
  booktitle={Anais da Sociedade Brasileira de Computa{\\c{c}}{\\~a}o (SBC)},
  year={2021}
}`,
  },
  {
    id: 'robotica-educacao-sbie-2015',
    year: 2015,
    type: 'conference',
    title: {
      pt: 'Robótica na educação: uma revisão sistemática dos últimos 10 anos',
      en: 'Robotics in Education: A Systematic Review of the Last 10 Years',
    },
    authors: 'A. A. S. Souza et al.',
    venue: 'XXVI Simpósio Brasileiro de Informática na Educação (SBIE)',
    abstract: {
      pt: 'Revisão sistemática abrangendo uma década de pesquisas sobre robótica educacional no contexto brasileiro e internacional, mapeando metodologias pedagógicas, plataformas de hardware, desafios de custo e impactos mensurados na aprendizagem interdisciplinar.',
      en: 'A systematic literature review covering a decade of educational robotics research, mapping pedagogical methodologies, hardware platforms, affordability barriers, and measured impacts on interdisciplinary student learning.',
    },
    tags: ['Systematic Review', 'Educational Robotics', 'SBIE'],
    bibtex: `@inproceedings{souza2015robotica,
  title={Rob{\\'o}tica na educa{\\c{c}}{\\~a}o: uma revis{\\~a}o sistem{\\'a}tica dos {\\'u}ltimos 10 anos},
  author={Souza, Anderson Abner de Santana},
  booktitle={Anais do XXVI Simp{\\'o}sio Brasileiro de Inform{\\'a}tica na Educa{\\c{c}}{\\~a}o (SBIE)},
  year={2015}
}`,
  },
  {
    id: 'grid-mapping-lars-2012',
    year: 2012,
    type: 'conference',
    title: {
      pt: '2.5-Dimensional Grid Mapping from Stereo Vision for Robotic Navigation',
      en: '2.5-Dimensional Grid Mapping from Stereo Vision for Robotic Navigation',
    },
    authors: 'A. A. S. Souza, L. M. G. Gonçalves',
    venue: 'Brazilian Robotics Symposium & Latin American Robotics Symposium (SBR/LARS)',
    abstract: {
      pt: 'Propõe a construção de mapas em grade 2,5D a partir de câmeras estéreo para navegação robótica em ambientes não estruturados, combinando estimativa de disparidade com atualização probabilística de elevação e ocupação.',
      en: 'Proposes 2.5-dimensional grid mapping from stereo cameras for robotic navigation in unstructured environments, combining disparity estimation with probabilistic elevation and occupancy updates.',
    },
    tags: ['Stereo Vision', '2.5D Mapping', 'SBR/LARS'],
    bibtex: `@inproceedings{souza2012grid,
  title={2.5-dimensional grid mapping from stereo vision for robotic navigation},
  author={Souza, Anderson Abner de Santana and Gon{\\c{c}}alves, Luiz Marcos Garcia},
  booktitle={2012 Brazilian Robotics Symposium and Latin American Robotics Symposium (SBR/LARS)},
  year={2012},
  organization={IEEE}
}`,
  },
  {
    id: 'stereo-chapter-2012',
    year: 2012,
    type: 'chapter',
    title: {
      pt: '3D Probabilistic Occupancy Grid to Robotic Mapping with Stereo Vision',
      en: '3D Probabilistic Occupancy Grid to Robotic Mapping with Stereo Vision',
    },
    authors: 'A. A. S. Souza, R. Maia, L. M. G. Gonçalves',
    venue: 'Current Advancements in Stereo Vision (Book Chapter, InTech)',
    abstract: {
      pt: 'Capítulo de livro detalhando o equacionamento probabilístico de grades de ocupação tridimensionais alimentadas por sistemas de visão estéreo, discutindo modelos de ruído, calibração e validação experimental em robôs móveis.',
      en: 'Book chapter detailing probabilistic 3D occupancy grid formulation driven by stereo vision sensors, covering noise modeling, calibration, and experimental validation on mobile robotic platforms.',
    },
    tags: ['Book Chapter', '3D Mapping', 'Stereo Vision'],
    bibtex: `@incollection{souza20123d,
  title={3D probabilistic occupancy grid to robotic mapping with stereo vision},
  author={Souza, Anderson Abner de Santana and Maia, R. and Gon{\\c{c}}alves, Luiz Marcos Garcia},
  booktitle={Current Advancements in Stereo Vision},
  publisher={InTech},
  year={2012}
}`,
  },
  {
    id: 'ekf-localization-icinco-2008',
    year: 2008,
    type: 'conference',
    title: {
      pt: 'Localization of a Mobile Robot Based on Odometry and Natural Landmarks Using Extended Kalman Filter',
      en: 'Localization of a Mobile Robot Based on Odometry and Natural Landmarks Using Extended Kalman Filter',
    },
    authors: 'A. M. Santana, A. A. S. Souza, R. S. Britto, P. J. Alsina, A. A. D. Medeiros',
    venue: 'International Conference on Informatics in Control, Automation and Robotics (ICINCO)',
    abstract: {
      pt: 'Apresenta uma arquitetura de localização de robôs móveis que funde dados de odometria com marcos naturais extraídos do ambiente por meio do Filtro de Kalman Estendido (EKF), reduzindo o acúmulo de erro em trajetórias longas.',
      en: 'Presents a mobile robot localization framework that fuses wheel odometry with natural environmental landmarks via an Extended Kalman Filter (EKF), mitigating cumulative drift over long trajectories.',
    },
    tags: ['Extended Kalman Filter', 'Localization', 'Odometry', 'ICINCO'],
    bibtex: `@inproceedings{santana2008localization,
  title={Localization of a mobile robot based on odometry and natural landmarks using extended Kalman filter},
  author={Santana, Andr{\\'e} M. and Souza, Anderson Abner de Santana and Britto, R. S. and Alsina, Pablo J. and Medeiros, Adelardo A. D.},
  booktitle={International Conference on Informatics in Control, Automation and Robotics (ICINCO)},
  year={2008}
}`,
  },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'special-education-collab',
    category: 'education',
    categoryLabel: { pt: 'Educação Especial', en: 'Special Education' },
    status: 'active',
    nature: { pt: 'Pesquisa • Em andamento', en: 'Research • In Progress' },
    title: {
      pt: 'Formação de Profissionais da Educação Especial em uma Perspectiva Colaborativa',
      en: 'Training Special Education Professionals in a Collaborative Perspective',
    },
    summary: {
      pt: 'Qualificação colaborativa de educadores para atendimento a estudantes com deficiência, TEA e altas habilidades em escolas e centros especializados.',
      en: 'Collaborative qualification of educators supporting students with disabilities, autism spectrum disorder, and giftedness across schools and support centers.',
    },
    fullDescription: {
      pt: 'Qualificar e capacitar profissionais da educação, de forma colaborativa, no contexto da Educação Especial, para atuar nas escolas, em centros de apoio especializados e demais locais que ofereçam apoio aos estudantes público da Educação Especial (alunos com deficiência e/ou transtorno do espectro autista, altas habilidades ou superdotação).',
      en: 'To qualify and train education professionals in a collaborative manner within the context of Special Education, preparing them to work in schools, specialized support centers, and other spaces serving students with disabilities, autism spectrum disorder, high abilities, or giftedness.',
    },
    technologies: ['Educação Inclusiva', 'Formação Colaborativa', 'Tecnologia Assistiva'],
    institution: 'UERN / LAR',
  },
  {
    id: 'english-robotics-framework',
    category: 'robotics',
    categoryLabel: { pt: 'Robótica Educacional', en: 'Educational Robotics' },
    status: 'active',
    nature: { pt: 'Pesquisa & Desenvolvimento', en: 'Research & Development' },
    title: {
      pt: 'Framework Robótico Educacional Acessível para Ensino-Aprendizagem de Inglês para Crianças',
      en: 'Accessible Educational Robotic Framework to Assist English Language Learning for Children',
    },
    summary: {
      pt: 'Kit robótico de baixo custo aliado a guia didático pedagógico para dinamizar aulas e fomentar oralidade em língua inglesa na infância.',
      en: 'Low-cost robotic kit paired with a pedagogical guide to make children’s English classes playful, interactive, and effective for oral fluency.',
    },
    fullDescription: {
      pt: 'Este projeto propõe a utilização da Robótica Educacional (RE) integrada ao processo de ensino-aprendizagem da língua inglesa para crianças, funcionando como ferramenta lúdica de motivação e dinamização de aulas. Desenvolve e adapta um kit robótico de baixo custo aliado a um guia didático pedagógico com orientações ao docente e sugestões de atividades que estimulam oralidade e conhecimentos linguísticos.',
      en: 'Proposes integrating Educational Robotics (ER) into English language teaching and learning for children as a playful catalyst for engagement. Combines an affordable custom robotic kit with a pedagogical guide offering classroom activity blueprints to foster students’ oral communication and linguistic growth while measuring educational impact.',
    },
    technologies: ['Robótica Educacional', 'Roboldo', 'Guia Pedagógico', 'Ensino de Idiomas'],
    institution: 'UERN / LAR',
  },
  {
    id: 'low-cost-cellbots-kit',
    category: 'robotics',
    categoryLabel: { pt: 'CellBots', en: 'CellBots' },
    status: 'completed',
    nature: { pt: 'Pesquisa • PIBIC / UERN', en: 'Research • PIBIC / UERN' },
    title: {
      pt: 'Kit Robótico Educacional de Baixo Custo Baseado em CellBots para Crianças e Adolescentes',
      en: 'Low-Cost CellBots Educational Robotic Kit for Children and Adolescents',
    },
    summary: {
      pt: 'Popularização da robótica em sala de aula utilizando smartphones integrados a kits acessíveis e de fácil manuseio por professores e estudantes.',
      en: 'Demystifying classroom robotics by leveraging everyday smartphones inside accessible, easy-to-use robotic kits built on prior PIBIC CellBots research.',
    },
    fullDescription: {
      pt: 'Visa o desenvolvimento de um Kit Robótico Educacional de baixo custo aplicável a diferentes disciplinas para crianças, jovens e adolescentes. Baseado nos CellBots — robôs que utilizam smartphones em sua composição, evoluídos a partir de projetos PIBIC anteriores — o kit atende demandas de custo reduzido, manutenção simples e autonomia pedagógica para escolas públicas.',
      en: 'Aims to develop an affordable Educational Robotic Kit adaptable across school subjects for children and adolescents. Grounded in CellBots — robots powered by smartphones developed through prior PIBIC initiatives — the kit delivers reduced cost, simple operation, and practical classroom adoption.',
    },
    technologies: ['CellBots', 'Smartphones', 'Hardware Livre', 'PIBIC'],
    institution: 'UERN / LAR',
  },
  {
    id: 'cv-visually-impaired',
    category: 'vision',
    categoryLabel: { pt: 'Visão Computacional', en: 'Computer Vision' },
    status: 'completed',
    nature: { pt: 'Pesquisa • Tecnologia Assistiva', en: 'Research • Assistive Tech' },
    title: {
      pt: 'Ferramentas de Visão Computacional e VSLAM para Auxílio à Locomoção de Deficientes Visuais',
      en: 'Computer Vision and VSLAM Tools to Assist Visually Impaired Navigation',
    },
    summary: {
      pt: 'Sistema inteligente de condução com fusão sensorial (câmera, IMU, GPS e Kinect) que identifica obstáculos e descreve o ambiente por alertas sonoros.',
      en: 'Intelligent mobility assistant combining sensor fusion (camera, IMU, GPS, and Kinect) with object detection and VSLAM to deliver audio alerts.',
    },
    fullDescription: {
      pt: 'Desenvolve técnicas de visão computacional para auxiliar pessoas com deficiência visual a se locomoverem com segurança em ambientes com obstáculos inesperados. Combina sensores de smartphones (câmeras, acelerômetros, giroscópios e GPS) e dispositivos como o Microsoft Kinect com algoritmos de fusão sensorial, reconhecimento visual de objetos, mapeamento ambiental e VSLAM para fornecer descrições sonoras em tempo real.',
      en: 'Develops computer vision methods to help visually impaired users navigate safely around unexpected obstacles and inaccessible spaces. Leverages smartphone sensors (cameras, accelerometers, gyroscopes, GPS) alongside depth sensors such as Microsoft Kinect, adapting sensor fusion, object recognition, and VSLAM algorithms to produce real-time auditory guidance.',
    },
    technologies: ['Visão Computacional', 'VSLAM', 'Fusão Sensorial', 'Kinect', 'Áudio Assistivo'],
    institution: 'UERN / LAR',
  },
  {
    id: 'inverse-eigenvalue-qiep',
    category: 'math',
    categoryLabel: { pt: 'Engenharia & Matemática', en: 'Engineering & Math' },
    status: 'completed',
    nature: { pt: 'Pesquisa Interinstitucional • UFRN', en: 'Interinstitutional Research • UFRN' },
    title: {
      pt: 'Resolução Numérica de Problemas Inversos de Autovalores (QIEP) com Aplicações em Engenharia',
      en: 'Numerical Solution of Quadratic Inverse Eigenvalue Problems (QIEP) in Engineering',
    },
    summary: {
      pt: 'Modelagem matemática e ferramentas computacionais para reconstrução espectral parcial em sistemas físicos complexos de elementos finitos.',
      en: 'Mathematical foundations and computational tools for partial-spectrum inverse eigenvalue reconstruction in complex finite-element physical systems.',
    },
    fullDescription: {
      pt: 'Investiga o Problema Inverso Quadrático de Autovalores (QIEP) sob a restrição prática de que, em sistemas físicos de grande porte, não é possível obter o espectro completo e os termos de alta frequência em modelos de elementos finitos sofrem erros de largura de banda. Desenvolve a base matemática e ferramentas numéricas para solução com dados espectrais parciais em colaboração com pesquisadores visitantes e equipe da UFRN.',
      en: 'Investigates the Quadratic Inverse Eigenvalue Problem (QIEP) under real-world measurement constraints where full spectral data are unavailable and high-frequency finite-element terms suffer bandwidth errors. Establishes mathematical foundations and numerical tools for partial-spectrum solutions in partnership with visiting researchers and UFRN faculty.',
    },
    technologies: ['QIEP', 'Elementos Finitos', 'Álgebra Linear Numérica', 'UFRN'],
    institution: 'UFRN / Colaboração',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'phd',
    period: '2008 – 2012',
    level: 'phd',
    degree: {
      pt: 'Doutorado em Engenharia Elétrica e de Computação',
      en: 'Ph.D. in Electrical and Computer Engineering',
    },
    institution: {
      pt: 'Universidade Federal do Rio Grande do Norte (UFRN), Natal – RN',
      en: 'Federal University of Rio Grande do Norte (UFRN), Natal, Brazil',
    },
    thesis: {
      pt: 'Mapeamento Robótico 2,5-D com Representação em Grade de Ocupação-Elevação',
      en: '2.5-D Robotic Mapping with Elevation-Occupation Grid Representation',
    },
    advisor: 'Prof. Dr. Luiz Marcos Garcia Gonçalves',
    scholarship: {
      pt: 'Bolsista CNPq — Conselho Nacional de Desenvolvimento Científico e Tecnológico',
      en: 'CNPq Fellow — National Council for Scientific and Technological Development',
    },
  },
  {
    id: 'masters',
    period: '2006 – 2008',
    level: 'masters',
    degree: {
      pt: 'Mestrado em Engenharia Elétrica',
      en: 'M.Sc. in Electrical Engineering',
    },
    institution: {
      pt: 'Universidade Federal do Rio Grande do Norte (UFRN), Natal – RN',
      en: 'Federal University of Rio Grande do Norte (UFRN), Natal, Brazil',
    },
    thesis: {
      pt: 'Mapeamento com Sonar usando Grade de Ocupação Baseado em Modelagem Probabilística',
      en: 'Sonar Mapping using Occupancy Grid Based on Probabilistic Modeling',
    },
    advisor: 'Prof. Dr. Luiz Marcos Garcia Gonçalves',
    scholarship: {
      pt: 'Bolsista CAPES — Coordenação de Aperfeiçoamento de Pessoal de Nível Superior',
      en: 'CAPES Fellow — Coordination for the Improvement of Higher Education Personnel',
    },
    keywords: {
      pt: 'Odometria • Mapeamento • Grade de Ocupação • Modelagem Probabilística',
      en: 'Odometry • Mapping • Occupancy Grid • Probabilistic Modeling',
    },
  },
  {
    id: 'bachelors',
    period: '2001 – 2005',
    level: 'bachelors',
    degree: {
      pt: 'Graduação em Engenharia de Computação',
      en: 'B.Sc. in Computer Engineering',
    },
    institution: {
      pt: 'Universidade Federal do Rio Grande do Norte (UFRN), Natal – RN',
      en: 'Federal University of Rio Grande do Norte (UFRN), Natal, Brazil',
    },
    thesis: {
      pt: 'Construção e Teleoperação de uma Plataforma Robótica Móvel',
      en: 'Construction and Teleoperation of a Mobile Robotic Platform',
    },
    advisor: 'Prof. Dr. Luiz Marcos Garcia Gonçalves',
    scholarship: {
      pt: 'Iniciação Científica — CNPq',
      en: 'Undergraduate Research Scholarship — CNPq',
    },
  },
  {
    id: 'technical',
    period: '1996 – 2000',
    level: 'technical',
    degree: {
      pt: 'Curso Técnico em Eletromecânica & Ensino Médio',
      en: 'Technical Degree in Electromechanics & High School',
    },
    institution: {
      pt: 'Centro Federal de Educação Tecnológica do Rio Grande do Norte (CEFET-RN / atual IFRN)',
      en: 'Federal Center for Technological Education of Rio Grande do Norte (CEFET-RN / IFRN)',
    },
  },
];

export const TEACHING_TRACKS: TeachingTrack[] = [
  {
    id: 'undergrad',
    icon: 'book',
    title: { pt: 'Docência na Graduação (DCC / UERN)', en: 'Undergraduate Teaching (DCC / UERN)' },
    description: {
      pt: 'Atuação no Bacharelado em Ciência da Computação da UERN — Campus Avançado de Natal, integrando teoria computacional e experimentação prática em laboratório.',
      en: 'Teaching in the B.Sc. in Computer Science program at UERN — Natal Campus, blending theoretical foundations with hands-on laboratory experimentation.',
    },
    items: [
      { pt: 'Robótica Móvel e Sistemas Autônomos', en: 'Mobile Robotics & Autonomous Systems' },
      { pt: 'Inteligência Artificial e Visão Computacional', en: 'Artificial Intelligence & Computer Vision' },
      { pt: 'Sistemas Embarcados e Arquitetura de Hardware', en: 'Embedded Systems & Hardware Architecture' },
    ],
  },
  {
    id: 'advising',
    icon: 'users',
    title: { pt: 'Orientações & Iniciação Científica', en: 'Student Advising & Undergraduate Research' },
    description: {
      pt: 'Orientação contínua de Trabalhos de Conclusão de Curso (TCC), bolsistas PIBIC/PIBITI e projetos de extensão universitária vinculados ao LAR.',
      en: 'Ongoing supervision of senior theses (TCC), PIBIC/PIBITI undergraduate research fellows, and university outreach projects within LAR.',
    },
    items: [
      { pt: 'Projetos PIBIC & Iniciação Tecnológica', en: 'PIBIC & Technological Initiation Projects' },
      { pt: 'Trabalhos de Conclusão de Curso (TCC)', en: 'Undergraduate Capstone Theses (TCC)' },
      { pt: 'Mentoria em Prototipagem Robótica e IA', en: 'Mentoring in Robotics Prototyping & AI' },
    ],
  },
  {
    id: 'extension',
    icon: 'flask',
    title: { pt: 'Extensão, Inclusão & Tecnologia Verde', en: 'Outreach, Inclusion & Green Technology' },
    description: {
      pt: 'Aproximação entre universidade e escolas públicas do RN por meio de oficinas de robótica educacional, soluções assistivas e automação sustentável.',
      en: 'Connecting university research with public schools in Rio Grande do Norte through educational robotics workshops, assistive tools, and sustainable automation.',
    },
    items: [
      { pt: 'Oficinas de Robótica Educacional Acessível', en: 'Accessible Educational Robotics Workshops' },
      { pt: 'Capacitação em Educação Especial Inclusiva', en: 'Inclusive Special Education Training' },
      { pt: 'Automação e Sustentabilidade (Tecnologia Verde)', en: 'Sustainable Automation (Green Tech)' },
    ],
  },
];

export const LAR_PILLARS = [
  {
    title: { pt: 'Robótica Educacional & Roboldo', en: 'Educational Robotics & Roboldo' },
    description: {
      pt: 'Criação de kits de baixo custo e robôs sociais interativos para engajar estudantes em escolas e laboratórios.',
      en: 'Building low-cost robotic kits and interactive social robots to engage students across schools and labs.',
    },
  },
  {
    title: { pt: 'Inteligência Computacional & Visão', en: 'Computational Intelligence & Vision' },
    description: {
      pt: 'Pesquisa aplicada em mapeamento 3D, reconhecimento visual e algoritmos embarcados para autonomia robótica.',
      en: 'Applied research in 3D mapping, visual recognition, and embedded algorithms for autonomous robotics.',
    },
  },
  {
    title: { pt: 'Tecnologias Assistivas & Inclusão', en: 'Assistive Technologies & Inclusion' },
    description: {
      pt: 'Soluções acessíveis voltadas a pessoas com deficiência visual e apoio pedagógico na Educação Especial.',
      en: 'Accessible solutions supporting visually impaired users and pedagogical tools for Special Education.',
    },
  },
  {
    title: { pt: 'Automação & Tecnologia Verde', en: 'Automation & Green Technology' },
    description: {
      pt: 'Sistemas embarcados sustentáveis, reaproveitamento de componentes e inovação com baixo impacto ambiental.',
      en: 'Sustainable embedded systems, component reuse, and low-footprint technological innovation.',
    },
  },
];

export const LAR_GALLERY: GalleryPhoto[] = [
  {
    id: 'lar-team-lab',
    src: larLabTeam,
    alt: {
      pt: 'Equipe do Laboratório de Aprendizagem e Robótica (LAR) na UERN com protótipos robóticos',
      en: 'Learning and Robotics Laboratory (LAR) team at UERN with robotic prototypes',
    },
    caption: {
      pt: 'Equipe de pesquisadores e estudantes no Laboratório de Aprendizagem e Robótica (LAR — UERN).',
      en: 'Researchers and students inside the Learning and Robotics Laboratory (LAR — UERN).',
    },
    category: { pt: 'Laboratório LAR', en: 'LAR Lab' },
  },
  {
    id: 'lar-library',
    src: larLibraryTeam,
    alt: {
      pt: 'Equipe do LAR na biblioteca da UERN apresentando o Roboldo e robôs móveis',
      en: 'LAR team at the UERN library presenting Roboldo and mobile robots',
    },
    caption: {
      pt: 'Apresentação dos protótipos Roboldo e plataformas móveis com a equipe do LAR na biblioteca.',
      en: 'Showcasing Roboldo and mobile robotic platforms with the LAR team at the library.',
    },
    category: { pt: 'Equipe & Robôs', en: 'Team & Robots' },
  },
  {
    id: 'lar-rovers',
    src: larLabRovers,
    alt: {
      pt: 'Protótipos de robôs móveis e Roboldo no LAR UERN',
      en: 'Mobile robot prototypes and Roboldo at LAR UERN',
    },
    caption: {
      pt: 'Robôs móveis autônomos e o robô educacional Roboldo desenvolvidos no laboratório.',
      en: 'Autonomous mobile robots and the Roboldo educational robot developed at the lab.',
    },
    category: { pt: 'Protótipos', en: 'Prototypes' },
  },
  {
    id: 'lar-group-full',
    src: larGroupFull,
    alt: {
      pt: 'Prof. Dr. Anderson Abner com a equipe completa do LAR no laboratório',
      en: 'Dr. Anderson Abner with the full LAR team in the laboratory',
    },
    caption: {
      pt: 'Prof. Dr. Anderson Abner e orientandos em sessão de trabalho no LAR.',
      en: 'Dr. Anderson Abner and student researchers during a working session at LAR.',
    },
    category: { pt: 'Orientação', en: 'Mentoring' },
  },
  {
    id: 'lar-library-wide',
    src: larLibraryWide,
    alt: {
      pt: 'Foto em grupo do LAR entre as estantes da biblioteca da UERN Natal',
      en: 'LAR group photo among the shelves of the UERN Natal library',
    },
    caption: {
      pt: 'Integração entre pesquisa em computação, educação e robótica na UERN Natal.',
      en: 'Integrating computer science research, education, and robotics at UERN Natal.',
    },
    category: { pt: 'Comunidade UERN', en: 'UERN Community' },
  },
  {
    id: 'lar-corridor',
    src: larCorridor,
    alt: {
      pt: 'Pesquisadores do LAR com robôs no corredor do Campus Natal da UERN',
      en: 'LAR researchers with robots in the UERN Natal Campus hallway',
    },
    caption: {
      pt: 'Demonstração dos kits robóticos no Departamento de Ciência da Computação — UERN.',
      en: 'Demonstrating robotic kits at the Department of Computer Science — UERN.',
    },
    category: { pt: 'Campus Natal', en: 'Natal Campus' },
  },
];
