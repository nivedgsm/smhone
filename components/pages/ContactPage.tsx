import {href, label, local, txt, type Lang, type Settings, wa} from '../../lib/content';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import {Intro, Section} from '../shared/Content';
import {LeadForm} from '../forms/LeadForm';

export function ContactPage({l,s,service}:{l:Lang;s:Settings;service:string}) {
  const t = (en:string,ar:string) => txt(l,en,ar);
  const whatsapp = wa(l,s,'contact');
  const address = local(s.address,l);
  const map = 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(local(s.address,'en'));
  return <>
    <Intro l={l} title={label(l,'contact')} kicker={t('Contact and book','التواصل والحجز')} summary={t('Tell us what you need. We reply within one working day.','أخبرنا بما تحتاج إليه. نردّ خلال يوم عمل واحد.')}/>
    <Section><div className="cards contact-methods">
      <article className="company-panel"><h3>{t('WhatsApp','واتساب')}</h3><p>{t('Send a message about your project.','أرسل رسالة حول مشروعك.')}</p>{whatsapp?<a href={whatsapp}>{t('Chat on WhatsApp','تواصل عبر واتساب')} <ArrowUpRight /></a>:<p className="muted">{t('WhatsApp is currently unavailable.','واتساب غير متاح حالياً.')}</p>}</article>
      <article className="company-panel"><h3>{t('Call','اتصل بنا')}</h3>{s.phone?<><bdi dir="ltr">{s.phone}</bdi><p><a href={'tel:'+s.phone}>{t('Call now','اتصل الآن')} <ArrowUpRight /></a></p></>:<p className="muted">{t('Use email to get in touch.','تواصل معنا عبر البريد الإلكتروني.')}</p>}</article>
      <article className="company-panel"><h3>{t('Email','البريد الإلكتروني')}</h3><a href={'mailto:'+s.email}><bdi dir="ltr">{s.email}</bdi></a>{s.procurement&&<a href={'mailto:'+s.procurement}><bdi dir="ltr">{s.procurement}</bdi></a>}<p><a href={'mailto:'+s.email}>{t('Write an email','أرسل بريداً إلكترونياً')} <ArrowUpRight /></a></p></article>
    </div></Section>
    <Section className="contact-layout">
      <div><p className="eyebrow muted">{t('Brief form','نموذج المشروع')}</p><h2>{t('Send a project brief','أرسل نبذة عن مشروعك')}</h2>
        <LeadForm l={l} kind="contact" service={service} source="contact" briefHref={href(l,'contact/brief')+(service?`?service=${encodeURIComponent(service)}`:'')}/>
      </div>
      <aside className="contact-sidebar"><div className="company-panel">
        <a className="contact-location" href={map}><span aria-hidden="true">⌖</span>{t('Al-Jubail Industrial City','مدينة الجبيل الصناعية')}</a>
        <h3>SMH One</h3><p>{address}</p><a href={map}>{t('Open in Google Maps','افتح في خرائط Google')} <ArrowUpRight /></a>
      </div><div className="company-panel">{local(s.officeHours,l)&&<><p className="eyebrow muted">{t('Office hours','ساعات العمل')}</p><p>{local(s.officeHours,l)}</p></>}<p className="eyebrow muted">{t('Our promise','وعدنا')}</p><p>{t('We reply within one working day.','نردّ خلال يوم عمل واحد.')}</p></div></aside>
    </Section>
  </>;
}
