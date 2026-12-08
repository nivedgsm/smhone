import {type LocalPage} from './company-page-types';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import {href, label, local, txt} from '../../lib/content';
import {Body, Intro, Section} from '../shared/Content';
import {BrandFrame} from '../brand/BrandFrame';
import {Media} from '../shared/Media';
import {CredentialsBand} from '../sections/CredentialsBand';

export function AboutPage({l,s,items}:LocalPage) {
  const t=(en:string,ar:string)=>txt(l,en,ar);
  const about=items.find(item=>item._type==='about');
  const team=items.filter(item=>item._type==='teamMember'&&item.permission===true&&item.image);
  const founder=team.find(item=>item.isFounder);
  const message=local(founder?.founderMessage,l);
  const kit=about?.file;
  const values=[
    [t('One team','فريق واحد'),t('The people who plan the job are the people who deliver it.','الفريق الذي يخطط للعمل هو من ينفذه.')],
    [t('Safety first','السلامة أولاً'),t('Filming starts once the site is safe.','يبدأ التصوير بعد التأكد من سلامة الموقع.')],
    [t('On time','في الموعد'),t('The date we agree is the date you get it.','نسلّم العمل في الموعد المتفق عليه.')],
  ];
  return <>
    <Intro l={l} kicker={t('About','من نحن')} title={local(about?.title,l)||t('A media and entertainment company, made in Jubail','شركة إعلام وترفيه انطلقت من الجبيل')} summary={local(about?.summary,l)||t('Film, events, music and digital content under one roof, for clients across the Kingdom.','أفلام وفعاليات وموسيقى ومحتوى رقمي تحت سقف واحد، لعملاء في جميع أنحاء المملكة.')}/>
    <Section className="about-story">
      {(about?.image||(process.env.NODE_ENV === 'development'))&&<div className="studio-feature-media"><BrandFrame size="small" className="studio-feature-frame"/><Media url={about?.image} alt={local(about?.alt,l)} ratio="3/2" title={t('Team photograph preview','معاينة صورة الفريق')}/></div>}
      <div className="about-copy"><p className="eyebrow beam">{t('Our story','قصتنا')}</p><h2>{t('From one studio to eight services','من استوديو واحد إلى ثماني خدمات')}</h2><Body text={local(about?.body,l)}/><p>{t('Part of SMH Group.','جزء من مجموعة SMH.')}</p>{about?.groupUrl&&<a href={about.groupUrl}>{t('About SMH Group','عن مجموعة SMH')} <ArrowUpRight /></a>}</div>
    </Section>
    {((founder&&message)||(process.env.NODE_ENV === 'development'))&&<Section className="about-founder">
      <div className="studio-feature-media"><BrandFrame size="small" className="studio-feature-frame"/><Media url={founder?.image} alt={local(founder?.alt,l)} ratio="4/5" title={t('Founder portrait preview','معاينة صورة المؤسس')}/></div>
      <div className="about-copy"><p className="eyebrow beam">{t('A word from the founder','كلمة المؤسس')}</p>{founder&&message?<><blockquote><Body text={message}/></blockquote><div><strong>{local(founder.title,l)}</strong><p>{local(founder.role,l)}</p></div>{founder.linkedIn&&<a href={founder.linkedIn}>LinkedIn <ArrowUpRight /></a>}</>:<p className="muted">{t('The approved founder’s message will appear here.','ستظهر هنا كلمة المؤسس بعد اعتمادها.')}</p>}</div>
    </Section>}
    {(!!team.length||(process.env.NODE_ENV === 'development'))&&<Section kicker={t('Leadership','القيادة')} title={t('The people who run it','الفريق الذي يقودها')}>
      <div className="about-leaders">{team.length?team.map(person=><article key={person._id}><Media url={person.image} alt={local(person.alt,l)||local(person.title,l)} ratio="4/5"/><h3>{local(person.title,l)}</h3><p className="muted">{local(person.role,l)}</p><Body text={local(person.body,l)}/>{person.linkedIn&&<a href={person.linkedIn}>LinkedIn <ArrowUpRight /></a>}</article>):[1,2,3,4].map(index=><article key={index}><Media ratio="4/5" title={t('Leadership portrait preview','معاينة صورة عضو القيادة')}/></article>)}</div>
    </Section>}
    <Section kicker={t('Values','القيم')} title={t('What we hold ourselves to','المبادئ التي نلتزم بها')}><div className="three">{values.map(([name,description])=><div key={name}><h3>{name}</h3><p className="muted">{description}</p></div>)}</div></Section>
    <CredentialsBand l={l} s={s}/>
    <Section><div className="company-panel about-press"><div><p className="eyebrow beam">{t('Press','الصحافة')}</p><h2>{label(l,'press')}</h2></div><div className="hero-actions">{kit&&<a className="button strong" href={kit} download>{t('Download media kit','حمّل الملف الإعلامي')} ↓</a>}<a className="button quiet" href={href(l,'press')}>{t('Visit the press page','تصفّح صفحة الصحافة')} <ArrowUpRight /></a>{about?.pressEmail&&<a className="button quiet" href={`mailto:${about.pressEmail}`}><bdi dir="ltr">{about.pressEmail}</bdi></a>}</div></div></Section>
  </>;
}
