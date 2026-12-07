import { href, label, launch, nav, services, txt, type Lang, type Settings, wa } from '../../lib/content';
import { Brand } from './Brand';
export function Header({ l, s, path }: {
    l: Lang;
    s: Settings;
    path: string;
}) { const w = wa(l, s, path || 'Home'); return <header className="header"><div className="header-inner"><Brand l={l} s={s}/><nav className="navigation" aria-label={txt(l, 'Main navigation', 'التنقل الرئيسي')}><MobileNavigation l={l} s={s} path={path}/><DesktopNavigation l={l} path={path}/></nav><div className="head-actions"><a className="language" href={href(l === 'ar' ? 'en' : 'ar', path)} lang={l === 'ar' ? 'en' : 'ar'}>{l === 'ar' ? 'English' : 'العربية'}</a>{w && <a className="wa" href={w} aria-label={txt(l, 'WhatsApp', 'واتساب')}>↗</a>}<a className="button primary head-cta" href={launch ? href(l) + '#contact' : href(l, 'contact/brief')}>{label(l, 'brief')}</a></div></div></header>; }
function MobileNavigation({ l, s, path }: {
    l: Lang;
    s: Settings;
    path: string;
}) {
    return <details className="mobile-menu"><summary><span className="mobile-menu-open" aria-hidden="true">&#9776;</span><span className="mobile-menu-close" aria-hidden="true">&times;</span><span className="menu-label">{txt(l, 'Menu', 'القائمة')}</span></summary><div className="mobile-panel">{(launch ? [['#services', 'Services', 'الخدمات'], ['#work', 'Work', 'الأعمال'], ['#contact', 'Contact', 'اتصل بنا']] : nav).map(n => <a key={n[0]} href={launch ? href(l) + n[0] : href(l, n[0])}>{n[l === 'ar' ? 2 : 1]}</a>)}<div className="mobile-panel-languages"><a href={href('en', path)} lang="en" aria-current={l === 'en' ? 'true' : undefined}>English</a><a href={href('ar', path)} lang="ar" aria-current={l === 'ar' ? 'true' : undefined}>&#x627;&#x644;&#x639;&#x631;&#x628;&#x64A;&#x629;</a></div><div className="mobile-panel-contact">{s.phone && <a href={'tel:' + s.phone} dir="ltr">{s.phone}</a>}<a href={'mailto:' + s.email} dir="ltr">{s.email}</a></div><a className="button primary" href={launch ? href(l) + '#contact' : href(l, 'contact/brief')}>{label(l, 'brief')}</a></div></details>;
}
function DesktopNavigation({ l, path }: {
    l: Lang;
    path: string;
}) {
    return <div className="desktop-menu">{launch ? ['services', 'work', 'contact'].map(k => <a key={k} href={`${href(l)}#${k}`}>{label(l, k)}</a>) : nav.map(([k, en, ar]) => k === 'services' || k === 'about' ? <details className="nav-dropdown" name="desktop-navigation" key={k}><summary className={path.startsWith(k) ? 'active' : ''}>{txt(l, en, ar)} <span aria-hidden="true">⌄</span></summary><div className={"dropdown dropdown-" + k}><a className="dropdown-overview" href={href(l, k)}>{label(l, k)} →</a>{k === 'services' ? services.map(v => <a key={v[0]} href={href(l, `services/${v[0]}`)}><strong>{v[l === 'ar' ? 2 : 1]}</strong><small>{v[l === 'ar' ? 4 : 3]}</small></a>) : ['credentials', 'press', 'talent', 'careers'].map(x => <a key={x} href={href(l, x)}>{label(l, x)}</a>)}</div></details> : <a key={k} className={path.startsWith(k) ? 'active' : ''} aria-current={path === k ? 'page' : undefined} href={href(l, k)}>{txt(l, en, ar)}</a>)}</div>;
}
