import {introTiming} from '../../lib/intro-config.mjs';
import {startIntro} from './startIntro.mjs';

const preview = process.env.NODE_ENV === 'development'
  ? process.env.INTRO_PREVIEW === '1'
    ? 'true'
    : "new URLSearchParams(location.search).get('previewIntro') === '1'"
  : 'false';
const script = `(${startIntro.toString()})(${JSON.stringify(introTiming)}, ${preview});`;

export function HomeIntro() {
  return <>
    <div className="home-intro" aria-hidden="true">
      <div className="home-intro-center">
        <svg className="home-intro-mark" viewBox="0 0 96 96" focusable="false">
          <path className="home-intro-beam" d="M43 18.095 53 13v70H43Z" fill="var(--ember)"/>
          <path className="home-intro-corner home-intro-corner-start" d="M13 17h28v4H17v24h-4Z"/>
          <path className="home-intro-corner home-intro-corner-end" d="M83 79H55v-4h24V51h4Z"/>
        </svg>
      </div>
    </div>
    <script dangerouslySetInnerHTML={{__html: script}}/>
  </>;
}
