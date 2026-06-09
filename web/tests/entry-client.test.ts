import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => {
  const render = vi.fn();
  const createRoot = vi.fn(() => ({ render }));
  const hydrateRoot = vi.fn();

  return {
    render,
    createRoot,
    hydrateRoot,
  };
});

vi.mock('react-dom/client', () => ({
  createRoot: mocks.createRoot,
  hydrateRoot: mocks.hydrateRoot,
}));

async function loadEntryClient(state?: any, pathname = '/') {
  document.body.innerHTML = '<div id="root"></div>';
  window.history.pushState({}, '', pathname);
  (window as Window & { __BCH_SITE_STATE__?: unknown }).__BCH_SITE_STATE__ = state;

  vi.resetModules();
  await import('@/entry-client');
}

describe('entry-client', () => {
  beforeEach(() => {
    mocks.render.mockClear();
    mocks.createRoot.mockClear();
    mocks.hydrateRoot.mockClear();
  });

  it('mounts without hydration when bootstrap state is missing', async () => {
    await loadEntryClient(undefined, '/');

    expect(mocks.createRoot).toHaveBeenCalledTimes(1);
    expect(mocks.hydrateRoot).not.toHaveBeenCalled();
    expect(mocks.render).toHaveBeenCalledTimes(1);
  });

  it('hydrates when bootstrap state is present', async () => {
    await loadEntryClient({ pageKey: 'home' }, '/');

    expect(mocks.hydrateRoot).toHaveBeenCalledTimes(1);
    expect(mocks.createRoot).not.toHaveBeenCalled();
    expect(mocks.render).not.toHaveBeenCalled();
  });
});
