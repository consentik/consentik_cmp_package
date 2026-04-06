import { renderHook } from '@testing-library/react';
import { useConsentik } from '../useConsentik';

const SCRIPT_ID = 'cst-package';

afterEach(() => {
  const script = document.getElementById(SCRIPT_ID);
  if (script) script.remove();
});

describe('useConsentik', () => {
  it('injects a script tag into the DOM', () => {
    renderHook(() =>
      useConsentik({ instanceId: 'abc-123', siteId: 'site-456' })
    );

    const script = document.getElementById(SCRIPT_ID) as HTMLScriptElement;
    expect(script).not.toBeNull();
    expect(script.tagName).toBe('SCRIPT');
    expect(script.async).toBe(true);
  });

  it('builds the correct src URL', () => {
    renderHook(() =>
      useConsentik({ instanceId: 'abc-123', siteId: 'site-456' })
    );

    const script = document.getElementById(SCRIPT_ID) as HTMLScriptElement;
    expect(script.src).toMatch(
      /^https:\/\/cmp\.consentik\.com\/sites\/abc-123\/site-456\/index\.js\?v=\d+$/
    );
  });

  it('uses custom timestamp when provided', () => {
    renderHook(() =>
      useConsentik({ instanceId: 'abc-123', siteId: 'site-456', timestamp: 99 })
    );

    const script = document.getElementById(SCRIPT_ID) as HTMLScriptElement;
    expect(script.src).toContain('?v=99');
  });

  it('does not inject duplicate scripts', () => {
    const config = { instanceId: 'abc-123', siteId: 'site-456' };

    renderHook(() => useConsentik(config));
    renderHook(() => useConsentik(config));

    const scripts = document.querySelectorAll(`#${SCRIPT_ID}`);
    expect(scripts.length).toBe(1);
  });

  it('does not remove script on unmount', () => {
    const { unmount } = renderHook(() =>
      useConsentik({ instanceId: 'abc-123', siteId: 'site-456' })
    );

    unmount();

    const script = document.getElementById(SCRIPT_ID);
    expect(script).not.toBeNull();
  });
});
