import type { Item } from '../../../lib/cms';
import { href, label, local, siteUrl, type Lang, type Settings } from '../../../lib/content';
export function StructuredData({ l, s, root, slug, p, title, doc }: {
    l: Lang;
    s: Settings;
    root: string;
    slug?: string;
    p: string;
    title: string;
    doc?: Item;
}) {
    const org = { '@context': 'https://schema.org', '@type': 'Organization', name: 'SMH One Media and Entertainment Company', url: siteUrl, email: s.email, ...(s.phone ? { telephone: s.phone } : {}), ...(s.vat ? { vatID: s.vat } : {}), ...(s.cr ? { identifier: { '@type': 'PropertyValue', propertyID: 'Commercial registration', value: s.cr } } : {}), address: { '@type': 'PostalAddress', streetAddress: 'Bldg. 8259', addressLocality: 'Al-Jubail Industrial City', addressCountry: 'SA' } };
    const schema: object[] = [org];
    if (root === 'services' && slug)
        schema.push({ '@context': 'https://schema.org', '@type': 'Service', name: title, provider: org });
    if (root === 'work' && doc)
        schema.push({ '@context': 'https://schema.org', '@type': 'CreativeWork', name: title, description: local(doc.summary, l) });
    if (root === 'insights' && doc)
        schema.push({ '@context': 'https://schema.org', '@type': 'Article', headline: title, datePublished: doc.date, author: doc.author ? { '@type': 'Person', name: doc.author } : org });
    if (slug && root !== 'lp')
        schema.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: label(l, 'home'), item: siteUrl + href(l) }, { '@type': 'ListItem', position: 2, name: label(l, root), item: siteUrl + href(l, root) }, { '@type': 'ListItem', position: 3, name: title, item: siteUrl + href(l, p) }] });
    return <>{schema.map((value, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, '\\u003c') }}/>)}</>;
}
