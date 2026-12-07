import {href, label, local, sectorNames, serviceName, services, txt, type Lang} from '../../lib/content';
import {type Item} from '../../lib/cms';
import {type ReactNode} from 'react';
import {Body, Section} from '../shared/Content';
import {BrandFrame} from '../brand/BrandFrame';
import {Film} from '../media/Film';
import {Media} from '../shared/Media';
import {CardGrid} from '../shared/CardGrid';

export function CaseStudyPage({l,item,breadcrumb,related}:{l:Lang;item:Item;breadcrumb:ReactNode;related:Item[]}) {
  const t=(en:string,ar:string)=>txt(l,en,ar);
  const title=local(item.title,l);
  const poster=item.image||item.stills?.[0]?.url;
  const meta=[item.sector&&sectorNames[item.sector]?.[l==='ar'?1:0],item.services?.map(x=>serviceName(x,l)).filter(Boolean).join(', '),item.year,item.city].filter(Boolean).join(' · ');
  return <>
    {breadcrumb}
    <div className="section company-opening case-opening"><div>{meta&&<p className="eyebrow muted">{meta}</p>}<h1>{title}</h1>{item.sampleProject&&<p className="lede">{local(item.summary,l)}</p>}</div>{item.sampleProject?<p className="eyebrow muted">{t('Concept project','مشروع تصوّري')}</p>:item.clientName&&<div><p className="eyebrow muted">{t('Client','العميل')}</p><p>{item.clientName}</p></div>}</div>
    <Section><div className="studio-feature-media" data-case-film><BrandFrame size="small" className="studio-feature-frame"/>
      {item.playbackId?<Film id={item.playbackId} l={l} poster={poster} captionAr={item.captionAr} captionEn={item.captionEn}/>:<Media url={poster} alt={local(item.alt,l)} title={title} sizes="100vw"/>}
    </div>{item.transcript&&<details className="case-transcript"><summary>{t('Read the transcript','اقرأ النص المفرغ')}</summary><Body text={local(item.transcript,l)}/></details>}</Section>
    <Section><div className="three">{([['challenge','Challenge','التحدي'],['approach','Approach','النهج'],['result','Result','النتيجة']] as const).filter(([key])=>local(item[key],l)).map(([key,en,ar])=><div key={key}><p className="eyebrow muted">{t(en,ar)}</p><Body text={local(item[key],l)}/></div>)}</div></Section>
    {!!item.facts?.length&&<Section><div className="facts case-facts">{item.facts.map((x,i)=><div key={i}><strong>{x.value}</strong><p>{local(x.label,l)}</p></div>)}</div></Section>}
    {!!item.stills?.length&&<Section kicker={t('Stills and behind the scenes','لقطات ومن خلف الكواليس')}><div className="case-stills">{item.stills.map((still,i)=><a key={i} href={still.url} aria-label={local(still.alt,l)||t('View project still','عرض لقطة من المشروع')}><Media url={still.url} alt={local(still.alt,l)}/></a>)}</div></Section>}
    {!!item.credits?.length&&<Section title={t('Credits','فريق العمل')}><div className="three">{item.credits.map((credit,i)=><div key={i}><small>{local(credit.role,l)}</small><p>{credit.name}</p></div>)}</div></Section>}
    {!!related.length&&<Section title={t('Related work','أعمال ذات صلة')}><CardGrid l={l} items={related} base="work"/></Section>}
  </>;
}
