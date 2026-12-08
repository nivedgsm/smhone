import {href, local, txt, type Lang} from '../../lib/content';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import {type Item} from '../../lib/cms';
import {Section} from '../shared/Content';
import {BrandFrame} from '../brand/BrandFrame';
import {Film} from '../media/Film';
import {Media} from '../shared/Media';

export function StudioSection({l,items}:{l:Lang;items:Item[]}) {
  const spaces = items.filter(item => item._type === 'studioSpace');
  const space = spaces.find(item => item.playbackId) || spaces.find(item => item.image);
  const poster = space?.image || '/IMAGES/studio.webp';
  const studio = href(l,'studio');
  return <Section className="studio-feature">
    <div className="studio-feature-media">
      <BrandFrame size="small" className="studio-feature-frame"/>
      {space?.playbackId ? <Film id={space.playbackId} l={l} poster={poster} captionAr={space.captionAr} captionEn={space.captionEn}/> :
        <Media url={poster} alt={local(space?.alt,l)} ratio="3/2" sizes="(min-width: 1440px) 820px, (min-width: 900px) 58vw, 100vw"/>}
    </div>
    <div className="studio-feature-copy">
      <p className="eyebrow beam">{txt(l,'The studio','الاستوديو')}</p>
      <h2>{txt(l,'A working studio in Jubail Industrial City','استوديو في مدينة الجبيل الصناعية')}</h2>
      <p>{txt(l,'Shoot, record and finish under one roof. Walk through it online, then come and see it.','صوّر وسجّل وأنهِ إنتاجك تحت سقف واحد. تجوّل في الاستوديو عبر الموقع، ثم تفضّل بزيارتنا.')}</p>
      <ul>
        <li>{txt(l,'Photo and video stage with lighting grid','مساحة لتصوير الصور والفيديو مزوّدة بشبكة إضاءة')}</li>
        <li>{txt(l,'Music room for recording, voice-over and mixing','غرفة موسيقى للتسجيل والتعليق الصوتي والمزج')}</li>
        <li>{txt(l,'Edit, colour and sound finishing in-house','مونتاج وتصحيح ألوان ومعالجة صوت داخل الاستوديو')}</li>
      </ul>
      <div className="studio-feature-actions">
        <a className="button quiet" href={studio}>{txt(l,'Tour the studio','تجوّل في الاستوديو')}</a>
        <a href={`${studio}#studio-booking`}>{txt(l,'Request a booking','اطلب حجزاً')} <ArrowUpRight /></a>
      </div>
    </div>
  </Section>;
}
