import {type LocalPage} from './company-page-types';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import {href, label, local, norm, txt} from '../../lib/content';
import {Media} from '../shared/Media';
import {BrandFrame} from '../brand/BrandFrame';
import {Section} from '../shared/Content';
import {Film} from '../media/Film';
import {DataTable, DetailSection} from '../shared/CompanyData';
import {LeadForm} from '../forms/LeadForm';

const studioPoster = '/IMAGES/studio.webp';

export function StudioPage({l,s,items,search,category}:LocalPage&{search:string;category:string}) {
  const t = (en:string,ar:string) => txt(l,en,ar);
  const spaces=items.filter(x=>x._type==='studioSpace');
  const film=spaces.find(x=>x.playbackId);
  const equipment=items.filter(x=>x._type==='equipmentItem');
  const categories=[...new Set(equipment.flatMap(x=>x.category?[x.category]:[]))];
  const kit=equipment.filter(x=>(!category||x.category===category)&&(!search||norm([local(x.title,l),local(x.summary,l),x.issuer,x.category].join(' ')).includes(norm(search))));
  const rates=items.filter(x=>x._type==='rateCard');
  return <>
    <section className="studio-page-hero section">
      <Media url={film?.image||studioPoster} alt={local(film?.alt,l)} sizes="100vw"/>
      <BrandFrame/>
      <div className="studio-hero-copy"><p className="eyebrow beam">{t('The studio · Jubail Industrial City','الاستوديو · مدينة الجبيل الصناعية')}</p>
        <h1>{t('Shoot, record and finish under one roof','صوّر وسجّل وأنهِ إنتاجك تحت سقف واحد')}</h1>
        <div className="hero-actions"><a className="button strong" href="#studio-booking">{t('Request a booking','اطلب حجزاً')}</a>
          {film&&<a className="button quiet" href="#studio-video">{t('Video tour','جولة بالفيديو')}</a>}
          {s.studioTourUrl&&<a className="button quiet" href="#studio-tour">{t('360° tour','جولة 360°')}</a>}</div>
      </div>
    </section>
    <Section kicker={t('Spaces','المساحات')} title={t('Explore the studio','استكشف الاستوديو')}>
      {spaces.length?<div className="cards">{spaces.map(x=><article key={x._id}><Media url={x.image} alt={local(x.alt,l)} title={local(x.title,l)}/><h3>{local(x.title,l)}</h3><p>{local(x.summary,l)||local(x.body,l)}</p>{x.file&&<a href={x.file}>{t('View space file','عرض ملف المساحة')} <ArrowUpRight /></a>}</article>)}</div>:<p className="muted">{t('Contact us to ask about studio spaces.','تواصل معنا للاستفسار عن مساحات الاستوديو.')}</p>}
    </Section>
    {film?.playbackId&&<Section id="studio-video" title={t('Video tour','جولة بالفيديو')}><Film id={film.playbackId} l={l} poster={film.image||studioPoster} captionAr={film.captionAr} captionEn={film.captionEn}/></Section>}
    <Section id="studio-tour" kicker={t('360° tour','جولة 360°')} title={t('Look around in 360°','تجوّل بزاوية 360°')}><div className="studio-tour-poster"><Media url={studioPoster} sizes="100vw"/>{s.studioTourUrl&&<a className="button strong" href={s.studioTourUrl}>{t('Open 360° tour','افتح جولة 360°')} <ArrowUpRight /></a>}</div>{!s.studioTourUrl&&<p className="muted">{t('The interactive tour is not available yet.','الجولة التفاعلية غير متاحة حالياً.')}</p>}</Section>
    <Section kicker={t('Layout','المخطط')} title={t('Floor plan','مخطط الاستوديو')} className="company-form-split"><div>{s.floorPlan?<a href={s.floorPlan} download>{t('Download floor plan (PDF)','تحميل المخطط (PDF)')} ↓</a>:<p className="muted">{t('Ask the studio team for the floor plan.','اطلب المخطط من فريق الاستوديو.')}</p>}</div>{s.floorPlanImage&&<Media url={s.floorPlanImage} alt={t('Studio floor plan','مخطط الاستوديو')}/>}</Section>
    <Section id="equipment" kicker={t('Kit list','قائمة التجهيزات')} title={t('Equipment','المعدات')}>
      {!!categories.length&&<div className="chips">{['',...categories].map(x=>{const q=new URLSearchParams();if(search)q.set('kit',search);if(x)q.set('kitCategory',x);return <a key={x} className={category===x?'selected':undefined} href={href(l,'studio')+(q.size?'?'+q:'')+'#equipment'}>{x||t('All','الكل')}</a>})}</div>}
      <form action={href(l,'studio')+'#equipment'} className="search">{category&&<input type="hidden" name="kitCategory" value={category}/>}<label className="field"><span>{t('Search equipment','ابحث في المعدات')}</span><input name="kit" defaultValue={search}/></label><button className="button quiet">{t('Search','بحث')}</button></form>
      <DataTable columns={[t('Item','المعدة'),t('Brand','العلامة التجارية'),t('Category','الفئة'),t('Where','الموقع')]} rows={kit.map(x=>[local(x.title,l),x.issuer,x.category,x.city])} empty={search?t('No equipment matches your search.','لا توجد معدات تطابق بحثك.'):t('Contact us for the equipment list.','تواصل معنا للحصول على قائمة المعدات.')}/>
    </Section>
    <DetailSection l={l} items={rates} title={t('Rates guide','دليل الأسعار')} empty={t('Ask the studio team for current rates.','استفسر من فريق الاستوديو عن الأسعار الحالية.')}/>
    <Section id="studio-booking" className="company-form-split"><div><p className="eyebrow muted">{t('Availability','التوفّر')}</p><h2>{t('Request a booking','اطلب حجزاً')}</h2><p>{t('We reply within one working day.','نردّ خلال يوم عمل واحد.')}</p></div><LeadForm l={l} kind="booking" source="studio"/></Section>
  </>;
}
