import { href, launch, txt, type Lang, type Settings, wa } from '../../lib/content';
import { type ReactNode } from 'react';
import { HomeIntro } from '../intro/HomeIntro';
import { Brand } from './Brand';
import { Header } from './Header';
import { Closing } from './Closing';
import { Footer } from './Footer';
import { Consent } from './Consent';
export function Shell({ l, s, path, light = false, campaign = false, closingService, closingSector, children }: {
    l: Lang;
    s: Settings;
    path: string;
    light?: boolean;
    campaign?: boolean;
    closingService?: string;
    closingSector?: string;
    children: ReactNode;
}) { const w = wa(l, s, path || 'Home'); return <div className={light ? 'theme light' : 'theme dark'}>{!path && <HomeIntro />}<a className="skip" href="#main">{txt(l, 'Skip to content', 'انتقل إلى المحتوى')}</a>{campaign ? <div className="campaign-logo"><Brand l={l} s={s}/></div> : <Header l={l} s={s} path={path}/>}<main id="main">{children}<Closing l={l} s={s} path={path} service={closingService} sector={closingSector}/></main>{!campaign && <Footer l={l} s={s}/>}<Consent l={l}/>{!campaign && path !== 'contact/brief' && <div className="phone-bar">{w && <a href={w}>{txt(l, 'WhatsApp', 'واتساب')}</a>}{s.phone && <a href={`tel:${s.phone}`}>{txt(l, 'Call', 'اتصال')}</a>}<a className="primary" href={launch ? href(l) + '#contact' : href(l, 'contact/brief')}>{txt(l, 'Brief', 'طلب مشروع')}</a></div>}</div>; }
