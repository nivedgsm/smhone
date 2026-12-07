import {notFound, permanentRedirect} from 'next/navigation';
import {getItems, getSettings} from '../../../lib/cms';
import {withSampleProjects} from '../../../lib/sample-projects';
import {href, isLang, label, launch, sectors, services} from '../../../lib/content';
import {Home} from '../../../components/home/Home';
import {Shell} from '../../../components/layout/Shell';
import {LeadForm} from '../../../components/forms/LeadForm';
import {Breadcrumb, Intro, Section} from '../../../components/shared/Content';
import {AboutPage} from '../../../components/pages/AboutPage';
import {ArticlePage} from '../../../components/pages/ArticlePage';
import {CampaignPage} from '../../../components/pages/CampaignPage';
import {CaseStudyPage} from '../../../components/pages/CaseStudyPage';
import {ContactPage} from '../../../components/pages/ContactPage';
import {CredentialsPage} from '../../../components/pages/CredentialsPage';
import {InsightsPage} from '../../../components/pages/InsightsPage';
import {LegalPage} from '../../../components/pages/LegalPage';
import {OpportunitiesPage} from '../../../components/pages/OpportunitiesPage';
import {PressPage} from '../../../components/pages/PressPage';
import {SearchPage} from '../../../components/pages/SearchPage';
import {ServicePage} from '../../../components/pages/ServicePage';
import {ServicesPage} from '../../../components/pages/ServicesPage';
import {StudioPage} from '../../../components/pages/StudioPage';
import {WorkPage} from '../../../components/pages/WorkPage';
import {StructuredData} from './StructuredData';
import {titleFor, types, valid, type Props} from './route-model';

export {generateMetadata} from './route-metadata';
export const revalidate = 60;

export default async function Page({params,searchParams}:Props) {
  const {lang,path=[]} = await params;
  if (!isLang(lang)) notFound();
  const l = lang;

  const [root='',slug] = path;
  const p = path.join('/');
  const q = await searchParams;
  const value = (key:string) => typeof q[key] === 'string' ? q[key] : '';
  const [published,s] = await Promise.all([getItems(),getSettings()]);
  const items = root === '' || root === 'work' ? withSampleProjects(published) : published;
  if (launch && root && !(root === 'legal' && ['privacy','cookies'].includes(slug))) permanentRedirect(href(l));
  if (!valid(path,items)) notFound();

  const by = (type:string) => items.filter(item => item._type === type);
  const doc = items.find(item => item._type === types[root] && item.slug === slug);
  const title = titleFor(l,path,items);
  const light = ['credentials','press','insights','contact','careers','legal','search'].includes(root);
  const leadService = services.some(service => service[0] === value('service')) ? value('service') : '';
  const leadSector = sectors.includes(value('sector')) ? value('sector') : '';
  const breadcrumb = slug && root !== 'lp' ? <Breadcrumb l={l} parts={[{title:label(l,root),path:root==='legal'?undefined:root},{title}]}/> : null;

  function renderContent() {
    switch (root) {
      case '':
        return <Home l={l} s={s} items={items}/>;
      case 'work':
        if (!slug) return <WorkPage l={l} items={items} value={value}/>;
        if (!doc) notFound();
        return <CaseStudyPage l={l} item={doc} breadcrumb={breadcrumb} related={by('caseStudy').filter(item=>item._id!==doc._id&&(doc.sampleProject?item.sampleProject:!item.sampleProject&&item.sector===doc.sector)).slice(0,3)}/>;
      case 'services': {
        if (!slug) return <ServicesPage l={l} title={title} items={items}/>;
        const service = services.find(item => item[0] === slug);
        if (!service) notFound();
        return <ServicePage l={l} service={service} item={by('service').find(item=>item.slug===slug)}
          projects={by('caseStudy').filter(item=>item.services?.includes(slug))} breadcrumb={breadcrumb}
          book={href(l,'contact/brief')+'?service='+encodeURIComponent(slug)}/>;
      }
      case 'studio':
        return <StudioPage l={l} s={s} items={items} search={value('kit').slice(0,150)} category={value('kitCategory').slice(0,100)}/>;
      case 'credentials':
        return <CredentialsPage l={l} s={s} items={items}/>;
      case 'contact':
        if (!slug) return <ContactPage l={l} s={s} service={leadService}/>;
        return <>{breadcrumb}<Intro l={l} title={title}/><Section id="project-brief"><LeadForm l={l} kind="brief" service={leadService} sector={leadSector} source={p}/></Section></>;
      case 'about':
        return <AboutPage l={l} s={s} items={items}/>;
      case 'press':
        return <PressPage l={l} title={title} by={by}/>;
      case 'insights':
        if (!slug) return <InsightsPage l={l} title={title} by={by} value={value}/>;
        if (!doc) notFound();
        return <ArticlePage l={l} title={title} p={p} doc={doc} breadcrumb={breadcrumb}/>;
      case 'talent':
      case 'careers':
        return <OpportunitiesPage l={l} title={title} p={p} root={root} by={by} doc={doc} breadcrumb={breadcrumb}/>;
      case 'legal':
        return <LegalPage l={l} title={title} slug={slug} doc={doc} breadcrumb={breadcrumb}/>;
      case 'lp':
        if (!doc) notFound();
        return <CampaignPage l={l} title={title} p={p} doc={doc} s={s}/>;
      case 'search':
        return <SearchPage l={l} title={title} by={by} value={value}/>;
      default:
        notFound();
    }
  }

  const content = renderContent();
  return <Shell l={l} s={s} path={p} light={light} campaign={root==='lp'} closingService={root==='services'?slug:root==='work'?doc?.services?.[0]:undefined} closingSector={root==='work'?doc?.sector:undefined}>
    <StructuredData l={l} s={s} root={root} slug={slug} p={p} title={title} doc={doc}/>
    {content}
  </Shell>;
}
