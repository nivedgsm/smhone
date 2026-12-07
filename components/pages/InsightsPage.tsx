import { type Lang, txt, href, categories, categoryNames } from '../../lib/content';
import { type Item } from '../../lib/cms';
import { Intro, Section } from '../shared/Content';
import { CardGrid } from '../shared/CardGrid';
import { LeadForm } from '../forms/LeadForm';
export function InsightsPage({ l, title, by, value }: {
    l: Lang;
    title: string;
    by: (type: string) => Item[];
    value: (key: string) => string;
}) {
    const t = (en: string, ar: string) => txt(l, en, ar);
    const rows = by('article').filter(x => !value('category') || x.category === value('category')).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    const count = Math.min(100, Math.max(6, Number(value('limit')) || 6));
    return <><Intro l={l} title={title}/><Section><div className="chips"><a className={!value('category') ? 'selected' : ''} href={href(l, 'insights')}>{t('All', 'الكل')}</a>{categories.map(x => <a className={value('category') === x ? 'selected' : ''} key={x} href={href(l, 'insights') + `?category=${x}`}>{l === 'ar' ? categoryNames[x] : x}</a>)}</div><CardGrid l={l} items={rows.slice(0, count)} base="insights" ratio="16/9"/>{rows.length > count && <a className="button quiet" href={href(l, 'insights') + `?category=${encodeURIComponent(value('category'))}&limit=${count + 6}`}>{t('Load more', 'عرض المزيد')}</a>}</Section><Section title={t('Subscribe', 'اشترك')}><LeadForm l={l} kind="newsletter" source="insights"/></Section></>;
}
