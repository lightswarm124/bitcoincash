import type { PageDefinition } from './types';

export interface SitePageManifest<TData = unknown> {
  key: PageDefinition<TData>['key'];
  slug: string;
  localized: boolean;
  render: PageDefinition<TData>['render'];
  title: PageDefinition<TData>['title'];
  description: PageDefinition<TData>['description'];
  getData: PageDefinition<TData>['getData'];
}

export function createManifest<TData>(definition: PageDefinition<TData>): SitePageManifest<TData> {
  return definition;
}
