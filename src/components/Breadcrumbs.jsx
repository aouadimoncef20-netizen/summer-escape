import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

/**
 * Accessible breadcrumb with JSON-LD structured data.
 */
export default function Breadcrumbs({ items = [] }) {
  const location = useLocation();

  // Auto-generate from items, or build from pathname
  const crumbs = items.length > 0
    ? items
    : location.pathname
        .split('/')
        .filter(Boolean)
        .map((segment, i, arr) => ({
          label: segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' '),
          to: '/' + arr.slice(0, i + 1).join('/'),
        }));

  if (crumbs.length === 0) return null;

  // JSON-LD structured data
  useEffect(() => {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: window.location.origin,
        },
        ...crumbs.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 2,
          name: c.label,
          item: window.location.origin + c.to,
        })),
      ],
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd);
    script.id = 'breadcrumb-jsonld';
    document.head.appendChild(script);

    return () => {
      document.getElementById('breadcrumb-jsonld')?.remove();
    };
  }, [crumbs]);

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap gap-1 list-none p-0 m-0 text-[13px]">
        <li>
          <Link to="/" className="text-primary no-underline font-medium">Home</Link>
          <span className="mx-1.5 text-outline" aria-hidden="true">/</span>
        </li>
        {crumbs.map((c, i) => (
          <li key={c.to} className="flex items-center">
            {i < crumbs.length - 1 ? (
              <>
                <Link to={c.to} className="text-primary no-underline font-medium">{c.label}</Link>
                <span className="mx-1.5 text-outline" aria-hidden="true">/</span>
              </>
            ) : (
              <span aria-current="page" className="text-text-variant font-medium">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
