type NavigationEntry = {url?: string};
type TransitionEvent = Event & {
  activation?: {entry?: NavigationEntry; from?: NavigationEntry};
  viewTransition?: {finished: Promise<void>; skipTransition: () => void};
};

function registerCaseTransition() {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const navigation = (window as Window & {navigation?: {activation?: TransitionEvent['activation']}}).navigation;
  let marked: HTMLElement | null = null;

  function mark(media: HTMLElement | null, transition: NonNullable<TransitionEvent['viewTransition']>) {
    if (!media) return;
    if (marked) marked.style.removeProperty('view-transition-name');
    marked = media;
    media.style.setProperty('view-transition-name', 'case-film');
    const reset = () => {
      if (marked !== media) return;
      media.style.removeProperty('view-transition-name');
      marked = null;
    };
    void transition.finished.then(reset, reset);
  }

  function casePath(url?: string) {
    const path = url ? new URL(url).pathname : '';
    return /^\/(?:en|ar)\/work\/[^/]+\/$/.test(path) ? path : '';
  }

  window.addEventListener('pageswap', event => {
    const {activation, viewTransition} = event as TransitionEvent;
    if (!viewTransition) return;
    if (motion.matches) return viewTransition.skipTransition();
    const path = casePath(activation?.entry?.url);
    if (!path) return;
    const card = Array.from(document.querySelectorAll<HTMLElement>('[data-case-card]'))
      .find(element => element.dataset.caseCard === path);
    mark(card?.querySelector<HTMLElement>('.media') ?? null, viewTransition);
  });

  window.addEventListener('pagereveal', event => {
    const {viewTransition} = event as TransitionEvent;
    if (!viewTransition) return;
    if (motion.matches || document.documentElement.dataset.homeIntro) return viewTransition.skipTransition();
    const from = navigation?.activation?.from?.url;
    if (!from || !/^\/(?:en|ar)\/(?:work\/)?$/.test(new URL(from).pathname)) return;
    mark(document.querySelector<HTMLElement>('[data-case-film]'), viewTransition);
  });
}

export const caseTransitionScript = `(${registerCaseTransition.toString()})();`;
