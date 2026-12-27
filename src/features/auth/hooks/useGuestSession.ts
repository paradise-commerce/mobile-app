import { useEffect, useState } from 'react';

import {
  getCurrentGuestSession,
  subscribeGuestSession,
} from '@/shared/api';

export function useGuestSession() {
  const [guestSession, setGuestSession] =
    useState(getCurrentGuestSession);

  useEffect(() => {
    const unsubscribe = subscribeGuestSession(
      setGuestSession,
    );

    setGuestSession(getCurrentGuestSession());

    return unsubscribe;
  }, []);

  return {
    guestSession,
    isGuest: guestSession !== null,
  };
}
