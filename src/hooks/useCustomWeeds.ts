import { useState, useEffect } from 'react';
import type { Weed } from '../types/weed';

export function useCustomWeeds() {
  const [customWeeds, setCustomWeeds] = useState<Weed[]>([]);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}weeds-custom.json?t=${Date.now()}`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data: Weed[]) => setCustomWeeds(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  return customWeeds;
}
