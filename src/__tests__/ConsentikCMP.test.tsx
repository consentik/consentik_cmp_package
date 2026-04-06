import { render } from '@testing-library/react';
import { ConsentikCMP } from '../ConsentikCMP';

const SCRIPT_ID = 'cst-package';

afterEach(() => {
  const script = document.getElementById(SCRIPT_ID);
  if (script) script.remove();
});

describe('ConsentikCMP', () => {
  it('renders nothing to the DOM', () => {
    const { container } = render(
      <ConsentikCMP config={{ instanceId: 'abc-123', siteId: 'site-456' }} />
    );

    expect(container.childNodes.length).toBe(0);
  });

  it('injects the consent script', () => {
    render(
      <ConsentikCMP config={{ instanceId: 'abc-123', siteId: 'site-456' }} />
    );

    const script = document.getElementById(SCRIPT_ID) as HTMLScriptElement;
    expect(script).not.toBeNull();
    expect(script.src).toMatch(
      /^https:\/\/cmp\.consentik\.com\/sites\/abc-123\/site-456\/index\.js\?v=\d+$/
    );
  });
});
