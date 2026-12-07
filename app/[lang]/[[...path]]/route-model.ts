import type { Item } from '../../../lib/cms';
import { label, local, serviceName, services, txt, type Lang } from '../../../lib/content';
export type Props = {
    params: Promise<{
        lang: string;
        path?: string[];
    }>;
    searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export const types: Record<string, string> = { work: 'caseStudy', insights: 'article', talent: 'openCall', careers: 'job', legal: 'legalPage', lp: 'landingPage' };
const roots = ['work', 'services', 'studio', 'about', 'credentials', 'press', 'insights', 'contact', 'talent', 'careers', 'legal', 'lp', 'search'];
const legal = ['privacy', 'cookies', 'terms', 'accessibility'];
export function valid(parts: string[], items: Item[]) { const [root, slug] = parts; if (!root)
    return true; if (!roots.includes(root) || parts.length > 2)
    return false; if (parts.length === 1)
    return !['legal', 'lp'].includes(root); if (root === 'services')
    return services.some(s => s[0] === slug); if (root === 'contact')
    return slug === 'brief'; if (root === 'legal')
    return legal.includes(slug); return items.some(x => x._type === types[root] && x.slug === slug); }
export function titleFor(l: Lang, p: string[], items: Item[]) { const [r, s] = p; if (!r)
    return txt(l, 'One frame. Every story.', 'إطار واحد. كل حكاية.'); if (r === 'services' && s)
    return serviceName(s, l); if (r === 'legal')
    return label(l, s); if (r === 'contact' && s)
    return label(l, 'brief'); return local(items.find(x => x._type === types[r] && x.slug === s)?.title, l) || label(l, r); }
