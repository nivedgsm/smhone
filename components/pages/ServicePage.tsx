import {href, label, local, serviceImage, services, txt, type Lang} from '../../lib/content';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import {type Item} from '../../lib/cms';
import {type ReactNode} from 'react';
import {BrandFrame} from '../brand/BrandFrame';
import {Film} from '../media/Film';
import {Media} from '../shared/Media';
import {Body, Empty, Section} from '../shared/Content';
import {DataTable} from '../shared/CompanyData';
import {Process} from '../sections/Process';
import {CardGrid} from '../shared/CardGrid';

export function ServicePage({l,service,item,projects,breadcrumb,book}:{
  l:Lang;service:(typeof services)[number];item?:Item;projects:Item[];breadcrumb:ReactNode;book:string;
}) {
  const t=(en:string,ar:string)=>txt(l,en,ar);
  const slug=service[0];
  const poster=item?.image||serviceImage(slug);
  const included=item?.scope?.map(x=>local(x,l)).filter(Boolean)||[];
  const deliverables=item?.deliverables||[];
  return <>
    <div className="section company-opening service-opening">
      <div>{breadcrumb}<h1>{local(item?.title,l)||service[l==='ar'?2:1]}</h1><p className="lede">{local(item?.summary,l)||service[l==='ar'?4:3]}</p>
        <div className="hero-actions"><a className="button strong" href={book}>{t('Book a consultation','احجز استشارة')}</a>{item?.playbackId&&<a className="button quiet" href="#service-reel">{t('Watch the reel','شاهد العرض')} ↓</a>}</div>
      </div>
      <div className="studio-feature-media" id="service-reel"><BrandFrame size="small" className="studio-feature-frame"/>
        {item?.playbackId?<Film id={item.playbackId} l={l} poster={poster} captionAr={item.captionAr} captionEn={item.captionEn}/>:<Media url={poster} alt={local(item?.alt,l)}/>}
      </div>
    </div>
    {!!(included.length||item?.body)&&<Section kicker={t('Scope','النطاق')} title={t('What is included','ما تتضمنه الخدمة')} className="company-form-split"><div className="service-scope">{included.length?<ul>{included.map((x,i)=><li key={i}>{x}</li>)}</ul>:<Body text={local(item?.body,l)}/>}</div></Section>}
    {!!deliverables.length&&<Section kicker={t('Deliverables','المخرجات')} title={t('What you receive','ما ستحصل عليه')}><DataTable columns={[t('Deliverable','المخرج'),t('Format','الصيغة'),t('When','الموعد')]} rows={deliverables.map(x=>[local(x.title,l),local(x.format,l),local(x.timing,l)])} empty=""/></Section>}
    {!!item?.facts?.length&&<Section kicker={t('Capacity','القدرة')} title={t('What we can run','ما يمكننا تنفيذه')}><div className="facts case-facts">{item.facts.map((x,i)=><div key={i}><strong>{x.value}</strong><p>{local(x.label,l)}</p></div>)}</div></Section>}
    <div className="company-teal"><Section kicker={t('Safety','السلامة')} title={t('Safety and permits','السلامة والتصاريح')}><Body text={local(item?.safety,l)}/><a href={href(l,'credentials')}>{t('See our credentials','اطّلع على اعتماداتنا')} <ArrowUpRight /></a></Section></div>
    <Process l={l}/>
    <Section kicker={t('Proof','أعمالنا')} title={t('Selected work','أعمال مختارة')}>
      {projects.length?<CardGrid l={l} items={projects.slice(0,3)} base="work" ratio="3/2"/>:<Empty l={l} message={t('No projects for this service have been published yet.','لم تُنشر مشاريع لهذه الخدمة بعد.')}/>}
      <a href={href(l,'work')}>{label(l,'work')} <ArrowUpRight /></a>
    </Section>
    {!!item?.questions?.length&&<Section kicker={t('FAQ','الأسئلة الشائعة')} title={t('Questions','الأسئلة')} className="company-form-split"><div className="accordions">{item.questions.map((x,i)=><details key={i}><summary>{local(x.question,l)}</summary><Body text={local(x.answer,l)}/></details>)}</div></Section>}
  </>;
}
