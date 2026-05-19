import '@fontsource/ubuntu/400.css';
import '@fontsource/ubuntu/400-italic.css';
import '@fontsource/ubuntu/500.css';
import '@fontsource/ubuntu/700.css';
import './styles/global.css';

import { hydrateRoot } from 'react-dom/client';
import { App } from '@/app/App';
import { buildDefaultRuntimeState } from '@/site/runtime';
import { getDefaultLocale } from '@/site/locales';
import { buildGraphicsData, buildHomeData } from '@/site/content';
import { graphicsPage, homePage } from '@/pages';
import type { RuntimeState } from '@/site/types';

declare global {
  interface Window {
    __BCH_SITE_STATE__?: RuntimeState<unknown>;
  }
}

const isGraphicsPath = window.location.pathname.includes('/graphics');

const defaultState = buildDefaultRuntimeState({
  locale: getDefaultLocale(),
  pageKey: isGraphicsPath ? 'graphics' : 'home',
  title:
    isGraphicsPath
      ? graphicsPage.title({ locale: getDefaultLocale(), messages: {} })
      : homePage.title({ locale: getDefaultLocale(), messages: {} }),
  description:
    isGraphicsPath
      ? graphicsPage.description({ locale: getDefaultLocale(), messages: {} })
      : homePage.description({ locale: getDefaultLocale(), messages: {} }),
  canonical: isGraphicsPath ? '/graphics/' : '/',
  data: isGraphicsPath ? buildGraphicsData() : buildHomeData(),
  messages: {},
});

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found.');
}

hydrateRoot(rootElement, <App state={window.__BCH_SITE_STATE__ ?? defaultState} />);
