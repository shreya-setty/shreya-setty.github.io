import { describe, expect, it } from 'vitest';
import * as content from '../../src/data/content.js';
import { pages } from '../../src/data/pages.js';

const everyString = (value, out = []) => {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => everyString(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => everyString(v, out));
  return out;
};

describe('content', () => {
  const strings = everyString(content);

  it('never contains a phone number', () => {
    for (const s of strings) expect(s).not.toMatch(/\+?\d[\d\s-]{8,}\d/);
  });
  it('avoids the banned words in DESIGN.md 13.9 and 18.1', () => {
    const banned = /passionate|innovative|cutting-edge|seamless|world-class|expert|learn more|get started|lorem/i;
    for (const s of strings) expect(s).not.toMatch(banned);
  });
  it('uses real typography', () => {
    for (const s of strings) {
      expect(s).not.toContain('...');
      expect(s).not.toContain('—');
    }
  });
  it('shows only the two measured PSNR values', () => {
    const db = strings.join(' ').match(/\d+(\.\d+)?\u00a0dB/g) ?? [];
    expect(new Set(db)).toEqual(new Set(['1.5\u00a0dB', '2.6\u00a0dB']));
  });
  it('has four jobs, five roles, twelve About Me pins and eight modules', () => {
    expect(content.jobs).toHaveLength(4);
    expect(content.leadership).toHaveLength(5);
    expect(content.about).toHaveLength(12);
    expect(content.education.msc.modules).toHaveLength(8);
  });
});

describe('pages', () => {
  it('has unique titles under 60 characters and descriptions under 150', () => {
    const list = Object.values(pages);
    expect(new Set(list.map((p) => p.title)).size).toBe(list.length);
    expect(new Set(list.map((p) => p.description)).size).toBe(list.length);
    for (const p of list) {
      expect(p.title.length).toBeLessThanOrEqual(60);
      expect(p.description.length).toBeLessThanOrEqual(150);
    }
  });
});
