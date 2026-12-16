// is this the first visit this session (the loader shows once); null until known
import { useEffect, useState } from 'react';

export const useFirstVisit = (sessionKey = 'hasShownLoader') => {
  const [first, setFirst] = useState<boolean | null>(null);

  useEffect(() => {
    const seen = sessionStorage.getItem(sessionKey);
    sessionStorage.setItem(sessionKey, 'true');
    setFirst(!seen);
  }, [sessionKey]);

  return first;
};
