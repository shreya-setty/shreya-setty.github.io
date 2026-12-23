import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { T } from '../../src/data/tokens.js';

const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');
const cssValue = (name) => css.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1].trim().toLowerCase();
const kebab = (key) => key.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase();

describe('tokens', () => {
  it('match the stylesheet', () => {
    for (const [key, value] of Object.entries(T)) {
      if (key === 'moonSide' || key === 'shadow') continue;
      if (Array.isArray(value)) {
        value.forEach((v, i) => expect(cssValue(`skin-${i + 1}`)).toBe(v.toLowerCase()));
      } else {
        expect(cssValue(kebab(key)), key).toBe(value.toLowerCase());
      }
    }
  });
});
