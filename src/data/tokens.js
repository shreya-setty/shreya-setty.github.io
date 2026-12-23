// The colour tokens as values, for drawing code. Must match src/styles/tokens.css
// (tests/unit/tokens.test.js checks this). DESIGN.md 5.1.
export const T = {
  night: '#1B1A24', night2: '#24222F', night3: '#2F2C3B', line: '#8A84A0',
  text: '#D8D1C2', textSoft: '#A9A293', lamp: '#E8B45A', lampHover: '#F0C47A', error: '#D98A7F',
  ink: '#121019', moon: '#CFC7B5', cloud: '#4E5470', sea: '#2A3550', seaDot: '#3A4766',
  shadow: 'rgba(8,7,12,0.45)',
  projects: '#C98B4A', projectsSide: '#8E5F2F',
  experience: '#B85C55', experienceSide: '#7F3D39',
  earlier: '#6E9E77', earlierSide: '#4A6E52',
  education: '#6F92A8', educationSide: '#4B6878',
  skills: '#C9AE5D', skillsSide: '#8C773C',
  leadership: '#B07A93', leadershipSide: '#7A5266',
  about: '#5E9C92', aboutSide: '#3F6C65',
  contact: '#BDB3A0', contactSide: '#857D6E',
  sand: '#C9B994', grass: '#5F8F62', grassDark: '#41664A', wood: '#6E4E3A',
  skin: ['#E3BC96', '#C9966F', '#A8744F', '#7E5236', '#553623'],
  // Named in DESIGN.md 6.1 for the headset's thickness band.
  moonSide: '#8F8878',
};

/** Clothes colours for small people: accents only, never neon. */
export const CLOTHES = [T.experience, T.education, T.about, T.leadership, T.skills, T.moon, T.earlier, T.projects];
