import "@fontsource/ubuntu/400.css";
import "@fontsource/ubuntu/400-italic.css";
import "@fontsource/ubuntu/500.css";
import "@fontsource/ubuntu/700.css";
import "./styles/global.css";

import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "@/app/App";
import { buildDefaultRuntimeState } from "@/site/runtime";
import { getDefaultLocale } from "@/site/locales";
import { buildEcosystemData, buildGraphicsData, buildHomeData, buildLearnData } from "@/site/content";
import { ecosystemPage, graphicsPage, homePage, learnPage } from "@/pages";
import type { RuntimeState } from "@/site/types";

declare global {
  interface Window {
    __BCH_SITE_STATE__?: RuntimeState<unknown>;
  }
}

const isGraphicsPath = window.location.pathname.includes("/graphics");
const isLearnPath = window.location.pathname.includes("/learn");
const isEcosystemPath = window.location.pathname.includes("/ecosystem");

const defaultState = buildDefaultRuntimeState({
  locale: getDefaultLocale(),
  pageKey: isGraphicsPath ? "graphics" : isLearnPath ? "learn" : isEcosystemPath ? "ecosystem" : "home",
  title: isGraphicsPath
    ? graphicsPage.title({ locale: getDefaultLocale(), messages: {} })
    : isLearnPath
      ? learnPage.title({ locale: getDefaultLocale(), messages: {} })
    : isEcosystemPath
      ? ecosystemPage.title({ locale: getDefaultLocale(), messages: {} })
    : homePage.title({ locale: getDefaultLocale(), messages: {} }),
  description: isGraphicsPath
    ? graphicsPage.description({ locale: getDefaultLocale(), messages: {} })
    : isLearnPath
      ? learnPage.description({ locale: getDefaultLocale(), messages: {} })
    : isEcosystemPath
      ? ecosystemPage.description({ locale: getDefaultLocale(), messages: {} })
    : homePage.description({ locale: getDefaultLocale(), messages: {} }),
  canonical: isGraphicsPath ? "/graphics/" : isLearnPath ? "/learn/" : isEcosystemPath ? "/ecosystem/" : "/",
  data: isGraphicsPath ? buildGraphicsData() : isLearnPath ? buildLearnData() : isEcosystemPath ? buildEcosystemData() : buildHomeData(),
  messages: {},
});

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found.");
}

const runtimeState = window.__BCH_SITE_STATE__ ?? defaultState;
const app = <App state={runtimeState} />;

if (window.__BCH_SITE_STATE__) {
  hydrateRoot(rootElement, app);
} else {
  // Vite dev serves a blank index.html, so mount instead of hydrating there.
  createRoot(rootElement).render(app);
}
