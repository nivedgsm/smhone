import {href, label, launch, txt, type Lang, type Settings, wa} from '../../lib/content';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import {BrandFrame} from '../brand/BrandFrame';

export function Closing({l,s,path,service,sector}:{l:Lang;s:Settings;path:string;service?:string;sector?:string}) {
  const whatsapp = wa(l,s,path || 'Home');
  const params = new URLSearchParams();
  if (service) params.set('service', service);
  if (sector) params.set('sector', sector);
  const query = params.toString();
  const brief = launch ? `${href(l)}#contact` : path === 'contact/brief' ? '#project-brief' :
    href(l,'contact/brief') + (query ? `?${query}` : '');
  return <section className="closing"><div className="closing-inner">
    <BrandFrame size="medium" theme="dark"/>
    <p className="eyebrow">{label(l,'brief')}</p>
    <h2>{txt(l,'Tell us what you need.','أخبرنا بما تحتاج إليه.')}</h2>
    <p className="closing-muted">{txt(l,'We reply within one working day.','نردّ خلال يوم عمل واحد.')}</p>
    <div className="closing-actions">
      <a className="button primary" href={brief}>{path.startsWith('work/') ? txt(l,'Brief us on a similar project','أخبرنا عن مشروع مماثل') : label(l,'brief')} <ArrowUpRight /></a>
      {whatsapp&&<a className="button quiet" href={whatsapp}>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z" stroke="currentColor" strokeWidth="1.25"/>
        </svg>
        {txt(l,'WhatsApp','واتساب')}
      </a>}
    </div>
    <div className="closing-contacts closing-muted">
      {s.phone&&<a href={`tel:${s.phone}`} dir="ltr">{s.phone}</a>}
      <a href={`mailto:${s.email}`} dir="ltr">{s.email}</a>
    </div>
  </div></section>;
}
