import { type Lang, type Settings, local, href, label } from '../../lib/content';
import { type Item } from '../../lib/cms';
import { Intro, Section, Body } from '../shared/Content';
import { Media } from '../shared/Media';
import { LeadForm } from '../forms/LeadForm';
import { ContactLinks } from '../layout/ContactLinks';
export function CampaignPage({ l, title, p, doc, s }: {
    l: Lang;
    title: string;
    p: string;
    doc: Item;
    s: Settings;
}) {
    return <><Intro l={l} title={title} summary={local(doc.summary, l)}/><Section>{doc.image && <Media url={doc.image} alt={local(doc.alt, l)}/>}<Body text={local(doc.body, l)}/><LeadForm l={l} source={p} short/><ContactLinks l={l} s={s} page={p}/><a href={href(l, 'legal/privacy')}>{label(l, 'privacy')}</a></Section></>;
}
