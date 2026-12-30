import { useCallback, useEffect, useRef, useState } from 'react';

export function useCopyToClipboard(text, fallbackUrl, resetMs = 1800) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), resetMs);
    } catch {
      if (fallbackUrl) window.location.href = fallbackUrl;
    }
  }, [text, fallbackUrl, resetMs]);

  return { copied, copy };
}
