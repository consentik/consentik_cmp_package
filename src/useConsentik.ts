'use client';

import { useEffect, useRef } from 'react';
import type { ConsentikConfig } from './types';

const SCRIPT_ID = 'cst-package';
const BASE_URL = 'https://cmp.consentik.com/sites';

export function useConsentik(config: ConsentikConfig): void {
  const { instanceId, siteId, timestamp } = config;
  const cachedTimestamp = useRef(timestamp ?? new Date().getMinutes());

  useEffect(() => {
    if (document.getElementById(SCRIPT_ID)) {
      return;
    }

    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `${BASE_URL}/${instanceId}/${siteId}/index.js?v=${cachedTimestamp.current}`;

    const firstScript = document.getElementsByTagName('script')[0];
    if (firstScript?.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else {
      document.head.appendChild(script);
    }
  // Script is injected once on mount — intentionally not re-injected on prop changes
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
