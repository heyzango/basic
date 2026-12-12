import site from '../data/site.json';

const origin = 'https://www.basicshapes.co';
export const organization = {
  '@type': 'Organization',
  '@id': origin + '/#organization',
  name: site.name,
  url: origin + '/',
  description: site.offer,
  email: site.email,
  areaServed: ['India', 'United States'],
};
export const website = {
  '@type': 'WebSite',
  '@id': origin + '/#website',
  url: origin + '/',
  name: site.name,
  publisher: { '@id': organization['@id'] },
  inLanguage: 'en',
};
export function pageSchema(url: string, name: string, description: string) {
  return {
    '@type': 'WebPage',
    '@id': url + '#webpage',
    url, name, description,
    isPartOf: { '@id': website['@id'] },
    inLanguage: 'en',
  };
}
