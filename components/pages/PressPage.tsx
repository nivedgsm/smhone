import { type Lang, txt, local, href } from '../../lib/content';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import { type Item } from '../../lib/cms';
import { Intro, Section, Body, Empty } from '../shared/Content';
export function PressPage({ l, title, by }: {
    l: Lang;
    title: string;
    by: (type: string) => Item[];
}) {
    const t = (en: string, ar: string) => txt(l, en, ar);
    return <><Intro l={l} title={title}/><Section title={t('Press releases', 'البيانات الصحفية')}>{by('pressItem').length ? by('pressItem').sort((a, b) => (b.date || '').localeCompare(a.date || '')).map(x => <article className="line-item" key={x._id}><small>{x.date}</small><h3>{local(x.title, l)}</h3><Body text={local(x.body, l)}/>{x.file && <a href={x.file}>{t('Download', 'تحميل')} <ArrowUpRight /></a>}</article>) : <Empty l={l} message={t('No published press releases.', 'لا توجد بيانات صحفية منشورة.')}/>}</Section></>;
}
