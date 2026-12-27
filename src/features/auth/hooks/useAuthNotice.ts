import { useEffect, useState } from 'react';

import {
  consumeAuthNotice,
  type AuthNotice,
} from '../services/authNotice';

export function useAuthNotice() {
  const [notice, setNotice] =
    useState<AuthNotice | null>(null);

  useEffect(() => {
    const pendingNotice = consumeAuthNotice();

    if (pendingNotice) {
      setNotice(pendingNotice);
    }
  }, []);

  function dismissNotice(): void {
    setNotice(null);
  }

  return {
    notice,
    dismissNotice,
  };
}
