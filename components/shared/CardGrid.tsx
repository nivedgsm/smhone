import { href, label, local, sectorNames, txt, type Lang } from '../../lib/content';
import { ArrowUpRight } from './ArrowUpRight';
import { type Item } from '../../lib/cms';
import { Media } from './Media';
export function CardGrid({ l, items, base, empty, ratio = '4/5' }: {
    l: Lang;
    items: Item[];
    base: string;
    empty?: string;
    ratio?: string;
}) { return items.length ? <div className="cards">{items.map(x => <a className="work-card" key={x._id} href={href(l, `${base}/${x.slug}`)}><Media url={x.image} alt={local(x.alt, l)} title={local(x.title, l)} ratio={ratio}/><div className="card-copy"><p className="eyebrow muted">{[x.sector ? sectorNames[x.sector]?.[l === 'ar' ? 1 : 0] : '', x.category, x.year, x.city].filter(Boolean).join(' · ')}</p><h3>{local(x.title, l)}</h3><p>{local(x.summary, l)}</p><span className="arrow"><ArrowUpRight /></span></div></a>)}</div> : <div className="empty"><p>{empty || txt(l, 'No published items yet.', 'لا توجد عناصر منشورة حالياً.')}</p><a href={href(l, 'contact')} className="button quiet">{label(l, 'contact')}</a></div>; }
