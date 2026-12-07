import { type Lang, norm, local, services, label, href } from '../../lib/content';
import { type Item } from '../../lib/cms';
import { Intro, Section } from '../shared/Content';
import { CardGrid } from '../shared/CardGrid';
export function SearchPage({ l, title, by, value }: {
    l: Lang;
    title: string;
    by: (type: string) => Item[];
    value: (key: string) => string;
}) {
    const term = value('q').slice(0, 150);
    const match = (x: Item) => norm([local(x.title, l), local(x.summary, l), ...(x.tags || [])].join(' ')).includes(norm(term));
    const sv = services.filter(x => term && norm(x[l === 'ar' ? 2 : 1] + ' ' + x[l === 'ar' ? 4 : 3]).includes(norm(term)));
    return <><Intro l={l} title={title}/><Section><form className="search" method="get"><label className="field"><span>{title}</span><input name="q" defaultValue={term} maxLength={150}/></label><button className="button primary">{title}</button></form>{term && <><h2>{label(l, 'services')}</h2>{sv.map(x => <p key={x[0]}><a href={href(l, `services/${x[0]}`)}>{x[l === 'ar' ? 2 : 1]}</a></p>)}<h2>{label(l, 'work')}</h2><CardGrid l={l} items={by('caseStudy').filter(match)} base="work"/><h2>{label(l, 'insights')}</h2><CardGrid l={l} items={by('article').filter(match)} base="insights" ratio="16/9"/></>}</Section></>;
}
