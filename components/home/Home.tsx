import {launch, txt, type Lang, type Settings} from '../../lib/content';
import {type Item} from '../../lib/cms';
import {HomeHero} from './HomeHero';
import {ClientStrip} from './ClientStrip';
import {RecentProductions} from './RecentProductions';
import {Section} from '../shared/Content';
import {ServicesGrid} from '../sections/ServicesGrid';
import {StudioSection} from './StudioSection';
import {WhySmhOne} from './WhySmhOne';
import {Process} from '../sections/Process';
import {HomeInsights} from './HomeInsights';
import {CredentialsBand} from '../sections/CredentialsBand';
import {ContactLinks} from '../layout/ContactLinks';
import {LeadForm} from '../forms/LeadForm';

export function Home({l,s,items}:{l:Lang;s:Settings;items:Item[]}) {
  const home = items.find(item => item._type === 'home');
  const articles = items.filter(item => item._type === 'article').sort((a,b) => (b.date || '').localeCompare(a.date || ''));

  return <>
    <HomeHero l={l} s={s} home={home}/>
    <ClientStrip l={l} items={items}/>
    <RecentProductions l={l} items={items}/>
    <Section id="services" kicker={txt(l,'What we do','\u0645\u0627\u0630\u0627 \u0646\u0642\u062f\u0645')} title={txt(l,'Eight services, one team.','\u062b\u0645\u0627\u0646\u064a \u062e\u062f\u0645\u0627\u062a\u060c \u0641\u0631\u064a\u0642 \u0648\u0627\u062d\u062f.')}>
      <ServicesGrid l={l} items={items} links={!launch}/>
    </Section>
    {!launch&&<>
      <StudioSection l={l} items={items}/>
      <WhySmhOne l={l}/>
      <Process l={l}/>
      <HomeInsights l={l} articles={articles}/>
    </>}
    <CredentialsBand l={l} s={s}/>
    {launch&&<Section id="contact" title={txt(l,'Tell us what you need.','\u0623\u062e\u0628\u0631\u0646\u0627 \u0628\u0645\u0627 \u062a\u062d\u062a\u0627\u062c \u0625\u0644\u064a\u0647.')}>
      <ContactLinks l={l} s={s} page="home"/>
      <LeadForm l={l} short source="home"/>
    </Section>}
  </>;
}
