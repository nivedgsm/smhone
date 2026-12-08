import { type Lang, txt, local, href, label } from '../../lib/content';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import { type Item } from '../../lib/cms';
import { type ReactNode } from 'react';
import { Intro, Section, Body, Empty } from '../shared/Content';
import { LeadForm } from '../forms/LeadForm';
export function OpportunitiesPage({ l, title, p, root, by, doc, breadcrumb }: {
    l: Lang;
    title: string;
    p: string;
    root: 'talent' | 'careers';
    by: (type: string) => Item[];
    doc?: Item;
    breadcrumb: ReactNode;
}) {
    const t = (en: string, ar: string) => txt(l, en, ar);
    const kind = root === 'talent' ? 'talent' : 'job';
    const rows = by(root === 'talent' ? 'openCall' : 'job');
    return <>{breadcrumb}<Intro l={l} title={title} summary={local(doc?.summary, l)}/>{doc ? <Section><Body text={local(doc.body, l)}/><p>{doc.deadline}</p><LeadForm l={l} kind={kind} source={p} subject={doc.slug}/></Section> : <><Section title={t(root === 'talent' ? 'Open calls' : 'Open roles', root === 'talent' ? 'الفرص المتاحة' : 'الوظائف المتاحة')}>{rows.length ? rows.map(x => <a className="line-item" key={x._id} href={href(l, `${root}/${x.slug}`)}><h3>{local(x.title, l)} <ArrowUpRight /></h3><p>{x.city} · {x.deadline}</p></a>) : <Empty l={l} message={t(root === 'talent' ? 'No open calls right now.' : 'No open roles right now.', root === 'talent' ? 'لا توجد فرص متاحة حالياً.' : 'لا توجد وظائف متاحة حالياً.')}/>}</Section>{root === 'talent' ? <Section title={t('Join our talent network', 'انضم إلى شبكة المواهب')}><LeadForm l={l} kind="talent" source={p}/></Section> : <Section><a className="button quiet" href={href(l, 'talent')}>{label(l, 'talent')}</a></Section>}</>}</>;
}
