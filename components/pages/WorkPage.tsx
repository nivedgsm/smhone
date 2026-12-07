import {href, label, local, norm, sectorNames, sectors, serviceName, services, txt, type Lang} from '../../lib/content';
import {type Item} from '../../lib/cms';
import {Empty, Intro, Section} from '../shared/Content';
import {RecentWorkCard} from '../shared/RecentWorkCard';
import {Media} from '../shared/Media';
import {BrandFrame} from '../brand/BrandFrame';

export function WorkPage({l,items,value}:{l:Lang;items:Item[];value:(key:string)=>string}) {
  const t=(en:string,ar:string)=>txt(l,en,ar);
  const rows=items.filter(x=>x._type==='caseStudy');
  const keys=['sector','service','year','city','q'] as const;
  const filters = Object.fromEntries(keys.map(key=>[key,value(key)]));
  const term=norm(filters.q.trim());
  const filtered=rows.filter(x=>(!filters.sector||x.sector===filters.sector)&&(!filters.service||x.services?.includes(filters.service))&&(!filters.year||String(x.year)===filters.year)&&(!filters.city||x.city===filters.city)&&(!term||norm([local(x.title,l),local(x.summary,l),x.city,...x.tags||[]].join(' ')).includes(term)));
  const limit=Math.min(100,Math.max(9,Number(value('limit'))||9));
  const path=href(l,'work');
  const query=(overrides:Record<string,string>)=>{const p=new URLSearchParams(Object.entries({...filters,...overrides}).filter(([,v])=>v));return path+(p.size?'?'+p:'')};
  const years=[...new Set(rows.flatMap(x=>x.year?[String(x.year)]:[]))].sort().reverse();
  const cities=[...new Set(rows.flatMap(x=>x.city?[x.city]:[]))].sort();
  const choices=[['service',label(l,'services'),services.map(s=>[s[0],s[l==='ar'?2:1]])],['year',t('Year','السنة'),years.map(x=>[x,x])],['city',t('City','المدينة'),cities.map(x=>[x,x])]] as const;
  return <>
    <Intro l={l} title={label(l,'work')} kicker={t('Portfolio','معرض الأعمال')} summary={t('Productions and creative concepts for industry, government, culture and brands.','إنتاجات وأفكار إبداعية لقطاعات الصناعة والحكومة والثقافة والعلامات التجارية.')}/>
    <Section className="work-page">
      <div className="chips work-sector-tabs">{['',...sectors].map(key=><a key={key} href={query({sector:key})} className={filters.sector===key?'selected':undefined} aria-current={filters.sector===key?'true':undefined}>{key?sectorNames[key][l==='ar'?1:0]:t('All','الكل')}</a>)}</div>
      <form className="filters work-filter-bar" method="get">
        {filters.sector&&<input type="hidden" name="sector" value={filters.sector}/>}
        {choices.map(([key,name,options])=><label key={key}><span>{name}</span><select name={key} defaultValue={filters[key]}><option value="">{t('All','الكل')}</option>{options.map(([v,text])=><option key={v} value={v}>{text}</option>)}</select></label>)}
        <label><span>{t('Search projects','ابحث في المشاريع')}</span><input type="search" name="q" defaultValue={filters.q} maxLength={150}/></label>
        <button className="button strong">{t('Apply filters','طبّق التصفية')}</button>
      </form>
      <p className="muted work-count">{filtered.length} {t('projects','مشاريع')}</p>
      {filtered.length?<div className="cards work-portfolio-grid motion-card-grid">{filtered.slice(0,limit).map(item=>{
        const meta=[item.sampleProject&&t('Concept project','مشروع تصوّري'),item.sector&&sectorNames[item.sector]?.[l==='ar'?1:0],item.services?.[0]&&serviceName(item.services[0],l),item.year,item.city].filter(Boolean).join(' · ');
        return <article key={item._id}>
          <RecentWorkCard href={href(l,`work/${item.slug}`)} preview={item.previewVideo}>
            <Media url={item.image||item.stills?.[0]?.url} alt={local(item.alt||item.stills?.[0]?.alt,l)} ratio="4/5"/>
            <BrandFrame size="small" className="recent-work-frame"/>
            <span className="work-poster-name">{local(item.title,l)}</span>
          </RecentWorkCard>
          {meta&&<p className="eyebrow muted">{meta}</p>}
          <h3><a href={href(l,`work/${item.slug}`)}>{local(item.title,l)}</a></h3>
        </article>;
      })}</div>:<Empty l={l} message={t('No projects match these filters.','لا توجد مشاريع تطابق عوامل التصفية.')}/>}
      {filtered.length>limit&&<a className="button quiet work-more" href={query({limit:String(limit+9)})}>{t('Load more','اعرض المزيد')} +</a>}
      {!!filtered.length&&<p className="muted work-count">{t('Showing','عرض')} {Math.min(filtered.length,limit)} {t('of','من')} {filtered.length}</p>}
    </Section>
  </>;
}
