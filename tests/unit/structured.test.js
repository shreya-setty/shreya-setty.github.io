// A local shape check for the JSON-LD (docs/QUALITY.md section 4). Google's Rich Results
// Test still needs a person once the site has a public address.
import { describe, expect, test } from 'vitest';
import { caseData, homeData } from '../../src/data/structured.js';
import { projects } from '../../src/data/content.js';

const site = new URL('https://site.test');
const banned = /LocalBusiness|Review|Rating|FAQ|telephone|streetAddress/;

describe('structured data', () => {
  test('home has WebSite and Person', () => {
    const [website, person] = homeData(site);
    expect(website).toMatchObject({ '@type': 'WebSite', url: 'https://site.test/' });
    expect(person).toMatchObject({ '@type': 'Person', name: 'Shreya Setty', jobTitle: 'MSc student' });
    expect(person.alumniOf.name).toBe('RNS Institute of Technology');
    expect(person.affiliation.name).toBe('Trinity College Dublin');
    expect(person.sameAs).toHaveLength(2);
    expect(JSON.stringify([website, person])).not.toMatch(banned);
  });

  test.each(projects)('$slug has BreadcrumbList and CreativeWork', (project) => {
    const [crumbs, work] = caseData(site, project);
    for (const entry of [crumbs, work]) expect(entry['@context']).toBe('https://schema.org');
    expect(crumbs['@type']).toBe('BreadcrumbList');
    expect(crumbs.itemListElement.map((i) => i.position)).toEqual([1, 2]);
    for (const item of crumbs.itemListElement) expect(item.item).toMatch(/^https:\/\/site\.test\//);
    expect(work).toMatchObject({ '@type': 'CreativeWork', name: project.title });
    expect(work.description).toBeTruthy();
    expect(JSON.stringify([crumbs, work])).not.toMatch(banned);
  });
});
