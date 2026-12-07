import { href, txt, type Lang, type Settings, wa } from '../../lib/content';
export function ContactLinks({ l, s, page }: {
    l: Lang;
    s: Settings;
    page: string;
}) { const w = wa(l, s, page); return <div className="contact-links">{w && <a className="button quiet" href={w}>{txt(l, 'WhatsApp', 'واتساب')}</a>}{s.phone && <a className="button quiet" href={`tel:${s.phone}`} dir="ltr">{s.phone}</a>}<a className="button quiet" href={`mailto:${s.email}`} dir="ltr">{s.email}</a></div>; }
