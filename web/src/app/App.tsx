import type { ReactNode } from "react";
import { SiteShell } from "@/components/SiteShell";
import { sitePages } from "@/site/pages";
import type { PageProps, RuntimeState } from "@/site/types";

interface AppProps {
  state: RuntimeState<unknown>;
}

export function App({ state }: AppProps) {
  const page = sitePages[state.pageKey];
  const Page = page.render as unknown as (
    props: PageProps<unknown>,
  ) => ReactNode;
  const pageProps = {
    locale: state.locale,
    pageKey: state.pageKey,
    data: state.data,
    messages: state.messages,
    ...(state.languageLinks ? { languageLinks: state.languageLinks } : {}),
  } satisfies PageProps<unknown>;

  return (
    <SiteShell pageKey={state.pageKey}>
      <Page {...pageProps} />
    </SiteShell>
  );
}
