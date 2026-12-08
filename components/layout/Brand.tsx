import { href, type Lang, type Settings } from '../../lib/content';
export function Brand({ l, s, footer = false }: {
    l: Lang;
    s: Settings;
    footer?: boolean;
}) {
    const src = (footer ? s.logoBilingual : l === 'ar' ? s.logoAr : s.logoEn) || s.logoBilingual;
    return <a className="brand" href={href(l)} aria-label="SMH One">
    {src ? <img src={src} alt="SMH One" height={30}/> : (<span className="brand-lockup" aria-hidden="true">
        <span className="brand-icon"/>
      </span>)}
  </a>;
}
