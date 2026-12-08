import type {Metadata, Viewport} from 'next';
import type {ReactNode} from 'react';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '../globals.css';
import '../page-sections.css';
import '../home-intro.css';
import '../motion.css';
import '../phone.css';
import {caseTransitionScript} from '../../lib/case-transition';
export const viewport: Viewport = {width: 'device-width', initialScale: 1, viewportFit: 'cover'};
export const metadata: Metadata = {
  icons: {icon: {url: '/IMAGES/logo/logo-mascot.PNG', type: 'image/png'}},
};

export default async function Layout({children,params}:{children:ReactNode;params:Promise<{lang:string}>}) {
  const {lang} = await params;
  const rtl = lang !== 'en';
  return <html lang={rtl ? 'ar-SA' : 'en'} dir={rtl ? 'rtl' : 'ltr'} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:caseTransitionScript}}/></head><body>{children}</body></html>;
}
