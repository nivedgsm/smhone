import { href, type Lang, type Settings } from '../../lib/content';
export function Brand({ l, s, footer = false }: {
    l: Lang;
    s: Settings;
    footer?: boolean;
}) {
    const src = (footer ? s.logoBilingual : l === 'ar' ? s.logoAr : s.logoEn) || s.logoBilingual;
    return <a className="brand" href={href(l)} aria-label="SMH One">
    {src ? <img src={src} alt="SMH One" height={30}/> : (<span className="brand-lockup">
        <img src="/IMAGES/smh-one-bilingual.webp" alt="SMH One" width={820} height={100}/>
        <span className="brand-icon" aria-hidden="true"/>
      </span>)}
  </a>;
}
