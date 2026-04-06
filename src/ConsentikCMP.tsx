'use client';

import type { ConsentikConfig } from './types';
import { useConsentik } from './useConsentik';

interface ConsentikCMPProps {
  config: ConsentikConfig;
}

export function ConsentikCMP({ config }: ConsentikCMPProps): null {
  useConsentik(config);
  return null;
}
