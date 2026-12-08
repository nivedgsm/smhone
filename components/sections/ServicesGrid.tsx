import {href, local, serviceImage, services, type Lang} from '../../lib/content';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import {type Item} from '../../lib/cms';
import {Media} from '../shared/Media';

const smallServiceSizes = '(min-width: 600px) calc(50vw - 40px), calc(50vw - 28px)';

const featuredServiceSizes = '(min-width: 1440px) 960px, (min-width: 1024px) calc(64vw + 40px), (min-width: 600px) calc(100vw - 66px), calc(100vw - 42px)';

const wideServiceSizes = `(min-width: 1440px) 664px, (min-width: 1024px) calc(50vw - 56px), ${smallServiceSizes}`;

const standardServiceSizes = `(min-width: 1440px) 325px, (min-width: 1024px) calc(25vw - 35px), ${smallServiceSizes}`;

export function ServicesGrid({l,items,links=true}:{l:Lang;items:Item[];links?:boolean}) {
  return <div className="bento">{services.map((service,index)=> {
    const [slug] = service;
    const doc = items.find(item => item._type === 'service' && item.slug === slug);
    const image = serviceImage(slug, doc?.image);
    const sizes = index === 0 ? featuredServiceSizes : index === 1 ? wideServiceSizes : standardServiceSizes;
    const inner = <>
      {image&&<Media url={image} alt={local(doc?.alt,l)} sizes={sizes}/>}
      {links&&<span className="tile-arrow"><ArrowUpRight /></span>}
      <div className="tile-copy">
        <h3>{local(doc?.title,l)||service[l==='ar'?2:1]}</h3>
        <p>{local(doc?.summary,l)||service[l==='ar'?4:3]}</p>
      </div>
    </>;
    return links?<a className="tile" key={slug} href={href(l,`services/${slug}`)}>{inner}</a>:<div className="tile" key={slug}>{inner}</div>;
  })}</div>;
}
