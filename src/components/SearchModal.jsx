import { useEffect, useState, useRef, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { destinations } from '../data/destinations';
import { navLinks } from '../data/site';

/**
 * Global search overlay — Cmd+K / Ctrl+K to open.
 * Searches destinations, packages, and navigation links.
 */
export default function SearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Keyboard shortcut to open
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Focus input on open
  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  // Build search results
  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const items = [];

    // Destinations
    destinations.forEach((d) => {
      if (d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q)) {
        items.push({ type: 'destination', label: `${d.name}, ${d.country}`, to: `/destinations/${d.id}`, icon: 'place' });
      }
      d.packages?.forEach((p) => {
        if (p.name.toLowerCase().includes(q)) {
          items.push({ type: 'package', label: `${p.name} — ${d.name}`, to: `/destinations/${d.id}`, icon: 'flight' });
        }
      });
    });

    // Nav links
    navLinks.forEach((l) => {
      if (l.label.toLowerCase().includes(q)) {
        items.push({ type: 'page', label: l.label, to: l.to, icon: 'article' });
      }
    });

    return items.slice(0, 8);
  }, [query]);

  const select = useCallback((item) => {
    navigate(item.to);
    setOpen(false);
  }, [navigate]);

  const onKey = (e) => {
    if (e.key === 'Escape') { setOpen(false); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIndex((i) => Math.min(i + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIndex((i) => Math.max(i - 1, 0)); }
    if (e.key === 'Enter' && results[activeIndex]) { select(results[activeIndex]); }
  };

  if (!open) return null;

  return (
    <div
      className="search-overlay fixed inset-0 z-[10000] bg-black/60 backdrop-blur flex items-start justify-center pt-[15vh]"
      onClick={() => setOpen(false)}
    >
      <div
        className="card w-[90%] max-w-[560px] p-0 overflow-hidden shadow-[var(--shadow-xl)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 py-4 px-5 border-b border-[var(--outline-variant)]">
          <span className="ms text-xl text-outline">search</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }}
            onKeyDown={onKey}
            placeholder="Search destinations, packages, pages..."
            className="flex-1 border-none outline-none bg-transparent text-base text-text font-[inherit]"
          />
          <kbd className="text-xs text-outline border border-[var(--outline-variant)] rounded py-0.5 px-1.5">ESC</kbd>
        </div>
        {results.length > 0 && (
          <div className="p-2 max-h-[320px] overflow-y-auto">
            {results.map((r, i) => (
              <button
                key={`${r.to}-${i}`}
                onClick={() => select(r)}
                className={`flex items-center gap-3 w-full py-2.5 px-3 border-none rounded-sm cursor-pointer text-left text-text transition-colors duration-150 ${i === activeIndex ? 'bg-surface-low' : 'bg-transparent'}`}
                onMouseEnter={() => setActiveIndex(i)}
              >
                <span className="ms text-lg text-primary">{r.icon}</span>
                <span className="text-xs font-medium">{r.label}</span>
                <span className="ms ml-auto text-xs text-outline">arrow_forward</span>
              </button>
            ))}
          </div>
        )}
        {query && results.length === 0 && (
          <div className="p-8 text-center text-outline text-xs">
            No results found for "{query}"
          </div>
        )}
        {!query && (
          <div className="p-8 text-center text-outline text-xs">
            <span className="ms text-[28px] block mb-2">search</span>
            Start typing to search destinations, packages, and pages...
          </div>
        )}
      </div>
    </div>
  );
}
