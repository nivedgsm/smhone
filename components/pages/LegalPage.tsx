import { type Lang, txt, local } from '../../lib/content';
import { type Item } from '../../lib/cms';
import { type ReactNode } from 'react';
import { Intro, Section, Body } from '../shared/Content';
import { CookieSettings } from '../layout/Consent';
export function LegalPage({ l, title, slug, doc, breadcrumb }: {
    l: Lang;
    title: string;
    slug: string;
    doc?: Item;
    breadcrumb: ReactNode;
}) {
    const t = (en: string, ar: string) => txt(l, en, ar);
    return <>{breadcrumb}<Intro l={l} title={title} summary={doc?.date}/><Section>{doc ? <Body text={local(doc.body, l)}/> : <p>{t('The approved document has not been published yet.', 'لم يتم نشر الوثيقة المعتمدة بعد.')}</p>}{slug === 'cookies' && <CookieSettings l={l}/>}</Section></>;
}
