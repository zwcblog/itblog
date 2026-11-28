export const locales = ['zh', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'zh';

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

const zh = {
  siteTitle: '文超的博客',
  siteDescription: '记录技术、生活与思考',
  nav: { posts: '文章', about: '关于' },
  langSwitch: { zh: '中文', en: 'English' },
  home: {
    heading: '最新文章',
    empty: '还没有文章，快去写第一篇吧。',
  },
  post: {
    back: '← 返回列表',
    publishedOn: '发布于',
  },
  about: {
    title: '关于我',
    intro:
      '你好，我是文超，一名后端工程师。这里记录我在技术、工程实践和日常生活中的所思所得。',
  },
  footer: { copyright: '保留所有权利' },
} as const;

const en: typeof zh = {
  siteTitle: "Wenchao's Blog",
  siteDescription: 'Notes on technology, life and thinking',
  nav: { posts: 'Posts', about: 'About' },
  langSwitch: { zh: '中文', en: 'English' },
  home: {
    heading: 'Latest Posts',
    empty: 'No posts yet — time to write the first one.',
  },
  post: {
    back: '← Back to list',
    publishedOn: 'Published on',
  },
  about: {
    title: 'About Me',
    intro:
      "Hi, I'm Wenchao, a backend engineer. This is where I write about technology, engineering practice and everyday life.",
  },
  footer: { copyright: 'All rights reserved' },
};

export const ui: Record<Locale, typeof zh> = { zh, en };

export function getUi(locale: Locale) {
  return ui[locale];
}

/** Extract the locale prefix from a pathname like "/zh/posts/foo/". */
export function getLocaleFromPath(pathname: string): Locale {
  const segment = pathname.split('/')[1];
  return isLocale(segment) ? segment : defaultLocale;
}

/** Map a path like "/itblog/zh/posts/foo/" to the same path under another locale. */
export function localizePath(pathname: string, target: Locale): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const path =
    base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  const parts = path.split('/');
  if (parts.length > 1 && isLocale(parts[1])) {
    parts[1] = target;
    return parts.join('/');
  }
  return `/${target}/`;
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
