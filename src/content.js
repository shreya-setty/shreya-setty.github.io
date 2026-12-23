// Edit this file to change the text on the site.
// Each project chapter maps to one 3D formation in scene.js (same order).

export const profile = {
  name: 'Shreya Setty',
  role: 'XR · Graphics · Computer Vision',
  tagline:
    'MSc Augmented & Virtual Reality at Trinity College Dublin. I build real-time worlds, reconstruct them from pixels, and design how people move through them.',
  location: 'Dublin, Ireland',
  email: 'settys@tcd.ie',
  github: 'https://github.com/shreya-setty',
  linkedin: 'https://www.linkedin.com/in/shreya-setty-09710b254',
  resume: '/Shreya_Setty_Resume.pdf',
};

export const projects = [
  {
    id: 'splats',
    index: '01',
    kicker: 'Computer Vision · Research',
    title: 'Robust Few-Shot Gaussian Splatting',
    blurb:
      'Made few-shot Gaussian Splatting (FSGS, ECCV 2024) hold up on noisy and low-light phone captures for mobile AR. Reproduced FSGS on Kaggle GPUs, showed its depth prior error more than doubles under noise, then added denoising, Depth Anything V2 and test-time augmentation.',
    stats: [
      { value: '+1.5 dB', label: 'PSNR on noisy input' },
      { value: '+2.6 dB', label: 'PSNR in low light' },
    ],
    tags: ['Python', 'PyTorch', 'OpenCV', '3DGS'],
    links: [],
  },
  {
    id: 'harbour',
    index: '02',
    kicker: 'Real-Time Rendering',
    title: 'Celestial Constellation Harbour',
    blurb:
      'An interactive harbour adrift in space where animated cranes rearrange a constellation. Per-pixel Blinn-Phong with a directional light, 15 point lights and 2 spot lights, rim lighting, fog, gamma correction and HDR bloom.',
    stats: [
      { value: '18', label: 'dynamic lights' },
      { value: '~2.4k', label: 'lines of C++' },
    ],
    tags: ['C++', 'OpenGL', 'GLSL', 'GLFW', 'assimp'],
    links: [],
  },
  {
    id: 'gallery',
    index: '03',
    kicker: 'Game Development · Unreal Engine 5',
    title: 'TCD Shooting Gallery',
    blurb:
      'Four-person first-person game with simulated ballistics. I built the indoor and outdoor ranges, the menu and pop-up targets, and Python scripts that rebuild levels automatically.',
    stats: [
      { value: '2', label: 'ranges built' },
      { value: 'UE5', label: 'Blueprints + Python' },
    ],
    tags: ['Unreal Engine 5', 'Blueprints', 'Python'],
    links: [],
  },
];

export const earlier = [
  {
    title: 'StreamControl',
    text: 'Hands-free video control from real-time hand gestures. MediaPipe tracking streamed over Socket.IO to a Flask app.',
    tags: ['MediaPipe', 'Flask', 'Socket.IO'],
    link: 'https://github.com/shreya-setty',
  },
  {
    title: 'NeuralWords',
    text: 'Accessibility tool that reads text in images aloud and describes visual content for visually impaired users.',
    tags: ['OCR', 'Python', 'Gradio'],
    link: 'https://github.com/shreya-setty/NeuralWords-Image-to-Speech-Converter',
  },
];

export const experience = [
  { when: '2025 – 2026', what: 'Software Engineer', where: 'Esyasoft Technologies', note: 'Backend and REST integrations for large-scale utility systems. C#, SQL.' },
  { when: '2025', what: 'Frontend Development Intern', where: 'Enmaz Engineering', note: 'Interactive 3D assets, CAD prototypes and React components.' },
  { when: '2024 – 2025', what: 'Windows Intern', where: 'London Stock Exchange Group', note: 'Server operations, incident resolution, virtualization.' },
  { when: '2023 – 2024', what: 'Full Stack Intern', where: 'Leadics Consulting', note: 'Interface work for an in-car media system. AngularJS.' },
];

export const skills = [
  'C++', 'OpenGL', 'GLSL', 'Unreal Engine 5', 'Unity', 'C#', 'Python', 'PyTorch',
  'OpenCV', 'MediaPipe', 'Gaussian Splatting', 'Blender', 'React', 'Figma',
];
