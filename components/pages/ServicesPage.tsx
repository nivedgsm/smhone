import { type Lang, txt } from '../../lib/content';
import { type Item } from '../../lib/cms';
import { Intro, Section } from '../shared/Content';
import { ServicesGrid } from '../sections/ServicesGrid';
import { Process } from '../sections/Process';
export function ServicesPage({ l, title, items }: {
    l: Lang;
    title: string;
    items: Item[];
}) {
    const t = (en: string, ar: string) => txt(l, en, ar);
    return <><Intro l={l} title={title} summary={t('Eight services, one team.', 'ثماني خدمات، فريق واحد.')}/><Section><ServicesGrid l={l} items={items}/></Section><Process l={l}/></>;
}
