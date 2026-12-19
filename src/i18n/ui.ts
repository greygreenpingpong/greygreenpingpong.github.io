export const languages = {
  'zh-hk': '中文',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const ui = {
  'zh-hk': {
    'site.name': '銀青乒乓',
    'nav.label': '主選單',
    'nav.home': '主頁',
    'nav.about': '關於計劃',
    'nav.embodied': '身知年華',
    'nav.past': '過去計劃',
    'lang.switch': 'English',
    'a11y.skip': '跳到主要內容',
    'a11y.larger': '大字',
    'footer.note': '跨代社區藝術計劃',
  },
  en: {
    'site.name': 'Grey and Green Ping Pong',
    'nav.label': 'Main menu',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.embodied': 'Embodied Knowing',
    'nav.past': 'Past projects',
    'lang.switch': '中文',
    'a11y.skip': 'Skip to main content',
    'a11y.larger': 'Larger text',
    'footer.note': 'An intergenerational community arts project',
  },
} as const;

export type UiKey = keyof (typeof ui)['zh-hk'];

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key];
}

export function localePath(lang: Lang, path: string): string {
  return lang === 'en' ? `/en${path}` : path;
}

export function pathFor(target: Lang, pathname: string): string {
  const base = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return localePath(target, base);
}
