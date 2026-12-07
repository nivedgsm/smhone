import { type Lang, txt, local } from '../../lib/content';
import { type Item } from '../../lib/cms';
import { type ReactNode } from 'react';
import { Intro, Section, Body } from '../shared/Content';
import { Media } from '../shared/Media';
import { Film } from '../media/Film';
import { LeadForm } from '../forms/LeadForm';
export function ArticlePage({ l, title, p, doc, breadcrumb }: {
    l: Lang;
    title: string;
    p: string;
    doc: Item;
    breadcrumb: ReactNode;
}) {
    const t = (en: string, ar: string) => txt(l, en, ar);
    return <>{breadcrumb}<Intro l={l} title={title} kicker={[doc.author, doc.date].filter(Boolean).join(' · ')} summary={local(doc.summary, l)}/><Section>{doc.image && <Media url={doc.image} alt={local(doc.alt, l)}/>}<Body text={local(doc.body, l)}/>{doc.playbackId && <Film l={l} id={doc.playbackId} poster={doc.image}/>}</Section><Section title={t('Subscribe', 'اشترك')}><LeadForm l={l} kind="newsletter" source={p}/></Section></>;
}
