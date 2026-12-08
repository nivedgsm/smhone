import {href, launch, local, sectorNames, serviceName, txt, type Lang} from '../../lib/content';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import {type Item} from '../../lib/cms';
import {sampleProjects} from '../../lib/sample-projects';
import {Section} from '../shared/Content';
import {Media} from '../shared/Media';
import {RecentWorkCard} from '../shared/RecentWorkCard';
import {BrandFrame} from '../brand/BrandFrame';

export function RecentProductions({l,items}:{l:Lang;items:Item[]}) {
  const projects = items.filter(item => item._type === 'caseStudy');
  const featured = projects.filter(item => item.featured).slice(0,3);
  const selected = featured.length ? featured : sampleProjects.map(sample=>projects.find(item=>item.slug===sample.slug)||sample);
  const cards = selected.map(item => {
    const localPoster = sampleProjects.find(poster => poster.slug === item.slug);
    return {
      slug:item.slug,
      title:local(item.title,l),
      image:item.image || localPoster?.image || item.stills?.[0]?.url,
      alt:local(item.alt || item.stills?.[0]?.alt,l),
      meta:[item.sampleProject&&txt(l,'Concept project','مشروع تصوّري'), item.sector && sectorNames[item.sector]?.[l === 'ar' ? 1 : 0], item.services?.map(service => serviceName(service,l)).filter(Boolean).join(', '),item.year,item.city].filter(Boolean).join(' / '),
      result:local(item.sampleProject?item.summary:item.result,l),
      preview:item.previewVideo,
      href:launch?undefined:href(l,`work/${item.slug}`),
    };
  });

  return <Section id="work" className="recent-productions">
    <div className="recent-productions-heading">
      <div className="section-heading">
        <p className="eyebrow beam">{txt(l,'Selected work','أعمال مختارة')}</p>
        <h2>{txt(l,'Recent productions','أحدث الإنتاجات')}</h2>
      </div>
      <a href={launch?'https://smhone.myportfolio.com/':href(l,'work')}>{txt(l,'All work','جميع الأعمال')} <ArrowUpRight /></a>
    </div>
    <div className="cards motion-card-grid">{cards.map(card => <article key={card.slug} className="recent-production">
      <RecentWorkCard href={card.href} label={card.title} preview={card.preview}>
        <Media url={card.image} alt={card.alt} ratio="4/5"/>
        <BrandFrame size="small" className="recent-work-frame"/>
        {card.preview&&<span className="recent-preview-label" aria-hidden="true">▶ {txt(l,'Preview on hover','معاينة عند تمرير المؤشر')}</span>}
        <div className="recent-production-copy">
          {card.meta&&<p className="eyebrow muted">{card.meta}</p>}
          <h3>{card.title}</h3>
          {card.result&&<p className="recent-work-result muted">{card.result}</p>}
        </div>
      </RecentWorkCard>
    </article>)}</div>
  </Section>;
}
