// Every fact and sentence on the site. Source: DESIGN.md section 13, nothing else.
// A string starting with "[SHREYA:" is a question only Shreya can answer. It is shown
// as a dashed placeholder box in development and blocks launch (npm run check:content).

export const profile = {
  name: 'Shreya Setty',
  fields: 'XR, graphics and computer vision',
  heading: 'Shreya Setty: XR, graphics and computer vision',
  intro:
    'MSc Augmented & Virtual Reality at Trinity College Dublin. I build real-time worlds, reconstruct them from pixels, and design how people move through them.',
  goal: 'Looking for XR, graphics and vision internships for 2027.',
  place: 'Dublin, Ireland',
  footerLine: 'Personal portfolio of an individual in Dublin, Ireland',
  email: 'settys@tcd.ie',
  emailOpen: '[SHREYA: long-term email]',
  github: 'https://github.com/shreya-setty',
  linkedin: 'https://www.linkedin.com/in/shreya-setty-09710b254',
  resumeOpen: '[SHREYA: resume PDF]',
  resumeHref: '/info/#resume',
};

export const projects = [
  {
    slug: 'splats',
    item: 'splat-lab',
    district: 'Splat Lab',
    title: 'Robust Few-Shot Gaussian Splatting',
    kicker: 'Computer vision · Research',
    team: 'Two-person project.',
    teamShort: 'a two-person team',
    oneLine:
      'Mean PSNR rose by 1.5\u00a0dB on noisy and 2.6\u00a0dB on low-light images.',
    summary:
      'Makes few-shot Gaussian splatting (FSGS, ECCV 2024) hold up on noisy and low-light photos for mobile AR.',
    how:
      'We reproduced FSGS on Kaggle GPUs and showed that its depth prior\u2019s error more than doubles under noise. Our pipeline adds denoising, Depth Anything V2 and test-time augmentation.',
    result:
      'Mean PSNR rose by 1.5\u00a0dB on noisy and 2.6\u00a0dB on low-light images.',
    measured:
      'Our measured result: mean PSNR rose by 1.5\u00a0dB on noisy images and 2.6\u00a0dB on low-light images.',
    tags: ['Python', 'PyTorch', 'OpenCV'],
    stats: [
      { value: '+1.5\u00a0dB', label: 'mean PSNR, noisy input' },
      { value: '+2.6\u00a0dB', label: 'mean PSNR, low light' },
    ],
    caseButton: 'Read the Splat Lab Case Study',
    caseHref: '/work/splats/',
    open: '[SHREYA: your part, teammate\u2019s name and permission, test scenes used, before and after images, code link]',
  },
  {
    slug: 'harbour',
    item: 'star-crane',
    district: 'Star Harbour',
    title: 'Celestial Constellation Harbour',
    kicker: 'Real-time rendering',
    team: '',
    teamShort: '',
    oneLine:
      'An interactive harbour in space where animated cranes rearrange a constellation.',
    summary:
      'An interactive harbour in space where animated cranes rearrange a constellation.',
    how:
      'Per-pixel Blinn-Phong lighting with 1 directional, 15 point and 2 spot lights, rim lighting, fog, gamma correction and bloom.',
    result: '',
    tags: ['C++', 'OpenGL', 'GLSL', 'GLFW', 'GLM', 'assimp'],
    stats: [
      { value: '18', label: 'lights: 1 directional, 15 point, 2 spot' },
      { value: 'C++ / OpenGL', label: 'built with' },
    ],
    caseButton: 'Read the Harbour Case Study',
    caseHref: '/work/harbour/',
    open: '[SHREYA: screen recording, screenshots, code link, model sources and licences, whether "about 2,400 lines of C++" is right before it is used anywhere]',
  },
  {
    slug: 'gallery',
    item: 'arcade-booth',
    district: 'The Arcade',
    title: 'TCD Shooting Gallery',
    kicker: 'Unreal Engine 5 · Game',
    team: 'Four-person team.',
    teamShort: 'a four-person team',
    oneLine: 'A first-person game with simulated ballistics.',
    summary: 'A first-person game with simulated ballistics.',
    how:
      'I built the indoor and outdoor ranges, the menu, the pop-up targets, and Python scripts that rebuild levels.',
    result: '',
    tags: ['Unreal Engine 5', 'Blueprints', 'Python'],
    stats: [
      { value: '4', label: 'people in the team' },
      { value: '2', label: 'ranges I built: indoor and outdoor' },
    ],
    caseButton: 'Read the Arcade Case Study',
    caseHref: '/work/gallery/',
    open: '[SHREYA: gameplay video, screenshots, teammates\u2019 names and permission, asset licences]',
  },
];

export const earlier = [
  {
    item: 'stream-hand',
    title: 'StreamControl',
    kicker: 'Earlier work · Computer vision',
    text: 'Hands-free video control using real-time hand gestures, including volume and playback speed.',
    tags: ['MediaPipe', 'Flask', 'Socket.IO'],
    link: 'https://github.com/shreya-setty/StreamControl',
    linkLabel: 'Open StreamControl on GitHub ↗',
  },
  {
    item: 'speech-tower',
    title: 'NeuralWords',
    kicker: 'Earlier work · Accessibility',
    text: 'Reads the text in images aloud and describes pictures for visually impaired people.',
    tags: ['Python', 'OCR', 'Gradio'],
    link: 'https://github.com/shreya-setty/NeuralWords-Image-to-Speech-Converter',
    linkLabel: 'Open NeuralWords on GitHub ↗',
    credit: 'GitHub marks this repository as a fork of another project.',
    open: '[SHREYA: what you contributed, and the original project\u2019s name and link]',
  },
];

export const jobs = [
  {
    item: 'station-esyasoft',
    when: 'Aug 2025 – Jul 2026',
    role: 'Software Engineer',
    where: 'Esyasoft Technologies',
    what: 'Backend and REST API integration for large-scale utility systems. C#, SQL.',
  },
  {
    item: 'station-enmaz',
    when: 'Mar – May 2025',
    role: 'Frontend Development Intern',
    where: 'Enmaz Engineering Services',
    what: 'Interactive 3D assets, CAD models, and React components shaped by user testing.',
  },
  {
    item: 'station-lseg',
    when: 'Sep 2024 – Feb 2025',
    role: 'Windows Intern',
    where: 'London Stock Exchange Group',
    what: 'Windows server operations, incident resolution, virtualisation.',
  },
  {
    item: 'station-leadics',
    when: 'Nov 2023 – Mar 2024',
    role: 'Full Stack Intern',
    where: 'Leadics Consulting',
    what: 'Frontend for an in-car media system. AngularJS.',
  },
];

export const nextStop = 'Next: XR, graphics or vision internship, 2027';

export const education = {
  msc: {
    title: 'MSc Computer Science (Augmented and Virtual Reality)',
    where: 'Trinity College Dublin',
    when: 'Sep 2026 – Aug 2027 (expected)',
    modules: [
      'Computer Vision',
      'Computer Graphics',
      'Extended Reality',
      'Realtime Rendering',
      'Realtime Animation',
      'Machine Learning',
      'Internet of Things',
      'Adaptive Applications',
    ],
  },
  be: {
    title: 'B.E. Computer Science and Engineering',
    where: 'RNS Institute of Technology',
    when: '2021 – 2025',
  },
  certificates: [
    'AI-Powered Graphic Design: Mastering Figma & Emerging Tech',
    'Essential UI/UX Design with Figma',
    'User Experience Personas 101',
    'UX/UI Design Principles Compact (Theory + Figma Exercise)',
    'Introduction to Graphic Design using Photoshop (Great Learning)',
    'Java Full Stack Developer (Infosys Springboard)',
  ],
  certificatesOpen: '[SHREYA: confirm you want these shown, and the exact issuer names]',
};

export const skills = [
  {
    group: 'Languages',
    items: ['C++', 'Python', 'C#', 'Java', 'JavaScript', 'GLSL', 'SQL', 'HTML', 'CSS'],
  },
  {
    group: 'Graphics and vision',
    items: ['OpenGL', 'GLFW', 'GLM', 'assimp', 'PyTorch', 'OpenCV', 'MediaPipe', 'Gaussian splatting'],
  },
  {
    group: 'Frameworks',
    items: ['React', 'AngularJS', 'Flask', 'Gradio', 'REST APIs', 'Git'],
  },
  {
    group: 'Engines and tools',
    items: ['Unreal Engine 5 (Blueprints)', 'Unity', 'Blender', 'Figma', 'Webflow', 'Photoshop', 'Canva'],
  },
];

export const leadership = [
  {
    item: 'robotics-workshop',
    role: 'Founder',
    where: 'CYBOTRYX Robotics Club (RNSIT)',
    what: 'Founded and led a robotics club running hands-on Arduino workshops.',
  },
  {
    item: 'teaching-tent',
    role: 'Volunteer Educator',
    where: 'Trinity Walton Club',
    what: 'Part-time teaching of IoT, mechanical engineering and computer science.',
  },
  {
    item: 'website-office',
    role: 'Technical and Design Lead',
    where: 'EMPATHWAY',
    what: 'Technical and design work, including an accessible website, for a mental health initiative.',
  },
  {
    item: 'club-stage',
    role: 'Lead',
    where: 'AIKYA CSE Technical Club (RNSIT)',
    what: 'Planned and led technical events, workshops and seminars.',
  },
  {
    item: 'placement-desk',
    role: 'Training and Placement Committee Member',
    where: 'RNSIT',
    what: 'Coordinated between students and recruiters.',
  },
];

export const loves =
  'Cycling and swimming; fiction; films, especially thrillers and mysteries; rap, pop, rock and indie; pizza, pasta and donuts; espresso from my own espresso machine; travel to Singapore, Malaysia, Dubai, Egypt and Sri Lanka, and Dublin where I live now; collecting and building model kits; physics and anime.';

// Placeholder captions. Each must be rewritten by Shreya before launch (13.8).
export const REWRITE = '[SHREYA: rewrite]';
export const about = [
  { item: 'espresso', title: 'Espresso machine', caption: 'My own espresso machine. Fuel for every shader.' },
  { item: 'pizza-oven', title: 'Pizza oven', caption: 'Someone took a slice. It was me.' },
  { item: 'donut-stand', title: 'Donut stand', caption: 'Torus count: delicious.' },
  { item: 'record-shop', title: 'Record shop', caption: 'Rap, pop, rock and indie, on shuffle.' },
  { item: 'reading-nook', title: 'Reading nook', caption: 'Fiction, one more chapter at a time.' },
  { item: 'cinema-screen', title: 'Cinema screen', caption: 'Thrillers and mysteries. I\u2019m guessing the ending.' },
  { item: 'bike', title: 'Bike', caption: 'Cycling around Dublin.' },
  { item: 'pool', title: 'Pool', caption: 'Swimming clears my head.' },
  { item: 'model-workbench', title: 'Model workbench', caption: 'I collect and build model kits.' },
  { item: 'newtons-cradle', title: 'Newton\u2019s cradle', caption: 'Physics: the original game engine.' },
  { item: 'souvenir-shelf', title: 'Souvenir shelf', caption: 'Singapore, Malaysia, Dubai, Egypt, Sri Lanka.' },
  { item: 'georgian-door', title: 'Georgian door', caption: 'Dublin. Home, for now.' },
];

// Short pin texts on the Projects island (6.2).
export const projectNotes = {
  tripod: {
    title: 'Phone on a tripod',
    text: 'Few-shot means few photos. This project used a handful of views from phone-style captures.',
    open: '[SHREYA: confirm or replace this sentence]',
  },
  gpu: { title: 'GPU cabinet', text: 'We reproduced FSGS on Kaggle GPUs before changing anything.' },
  depth: {
    title: 'Depth-map poster',
    text: 'Under noise, the depth prior FSGS relies on got more than twice as wrong. We swapped in Depth Anything V2.',
  },
  lighthouse: {
    title: 'Harbour lighthouse',
    text: 'Lighting: Blinn-Phong per pixel, with 1 directional, 15 point and 2 spot lights, plus rim lighting, fog, gamma correction and bloom.',
  },
  team: {
    title: 'Team huddle',
    text: 'A four-person team. I built the indoor and outdoor ranges, the menu, the pop-up targets, and Python scripts that rebuild levels.',
  },
  desk: { title: 'Control desk', text: 'Python scripts rebuild the levels automatically.' },
};

export const contactNotes = {
  postbox: { title: 'Write to me', text: profile.goal },
  resume: { title: 'Resume', text: 'My resume, one page.' },
  lighthouse: { title: 'Lost?', text: 'Lost? The Quick Version has everything on one page.' },
};

export const ui = {
  loader: 'Hang on while Shreya\u2019s world loads',
  putOn: 'Put It On ↓',
  skip: 'Skip Intro',
  quick: 'Quick Version (2 min)',
  quickShort: 'Quick Version',
  resume: 'Resume (PDF)',
  hint: 'Drag to explore · Scroll or + − to zoom · Click an island',
  slowLoad: 'Still loading… the map is big.',
  allSeen: 'You\u2019ve seen every island. Thanks for exploring.',
  arcadeEgg: '5 for 5. Nice aim.',
  donutEgg: 'A donut and a mug are the same shape. Topology.',
  espressoEgg: 'Fuel for every shader.',
  sliderLabel: 'Denoise the capture',
  sliderNote: 'The slider is an illustration of the idea, not the real output.',
  notFound: 'This island isn\u2019t on the map.',
  searchEmpty: 'Nothing called that on the map. Try \u2018projects\u2019, \u2018coffee\u2019 or \u2018resume\u2019.',
  writeToMe: 'Write to Me',
  blimp: 'XR · GRAPHICS · VISION',
};

export const smallPrint = [
  { href: '/privacy/', label: 'Privacy' },
  { href: '/cookies/', label: 'Cookies' },
  { href: '/terms/', label: 'Terms' },
  { href: '/refunds/', label: 'Refunds' },
  { href: '/accessibility/', label: 'Accessibility' },
  { href: '/credits/', label: 'Credits' },
];

// Words painted on drawn signs that appear nowhere else in the text (docs/QUALITY.md section 5).
export const signs = {
  projects: ['Noisy to clean', 'Lab to Star', 'Range 2'],
  about: ['Cafe', 'Records', 'All Caps', 'Donuts', 'Books', 'Travels'],
};

/** True when a string is an open question for Shreya. */
export const isOpen = (s) => typeof s === 'string' && s.startsWith('[SHREYA:');
