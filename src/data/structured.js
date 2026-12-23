// Structured data (JSON-LD). docs/QUALITY.md section 4. Every value is visible on the site
// and comes from content.js (DESIGN.md section 13).
import { education, profile } from './content.js';

const person = (site) => ({
  '@type': 'Person',
  name: profile.name,
  url: new URL('/', site).href,
  jobTitle: 'MSc student',
  alumniOf: { '@type': 'CollegeOrUniversity', name: education.be.where },
  affiliation: { '@type': 'CollegeOrUniversity', name: education.msc.where },
  sameAs: [profile.github, profile.linkedin],
});

/** WebSite and Person, for the front page. */
export const homeData = (site) => [
  { '@context': 'https://schema.org', '@type': 'WebSite', name: profile.name, url: new URL('/', site).href },
  { '@context': 'https://schema.org', ...person(site) },
];

/** BreadcrumbList and CreativeWork, for a case study. */
export const caseData = (site, project) => {
  const url = new URL(project.caseHref, site).href;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Quick Version', item: new URL('/info/', site).href },
        { '@type': 'ListItem', position: 2, name: project.title, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.summary,
      url,
      keywords: project.tags.join(', '),
      // Contributor, not author: some of these are team projects.
      contributor: { '@type': 'Person', name: profile.name, url: new URL('/', site).href },
    },
  ];
};
