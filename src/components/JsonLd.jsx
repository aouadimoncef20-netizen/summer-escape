import { useEffect } from 'react';

/**
 * JsonLd — injects a JSON-LD script tag into <head>.
 * Cleans up on unmount. Usage:
 *   <JsonLd data={{ '@type': 'FAQPage', ... }} />
 */
export default function JsonLd({ data }) {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
    return () => script.remove();
  }, [data]);
  return null;
}
