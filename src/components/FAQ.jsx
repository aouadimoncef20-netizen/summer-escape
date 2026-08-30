import { useState, useRef } from 'react';

/**
 * Accessible accordion FAQ list with arrow key navigation.
 */
export default function FAQ({ items, columns = 1 }) {
  const [open, setOpen] = useState(0);
  const listRef = useRef(null);

  const focusItem = (idx) => {
    const btns = listRef.current?.querySelectorAll('.faq-q');
    if (btns && btns[idx]) btns[idx].focus();
  };

  const onKeydown = (e, i) => {
    const len = items.length;
    let next = i;
    if (e.key === 'ArrowDown') { e.preventDefault(); next = (i + 1) % len; }
    else if (e.key === 'ArrowUp') { e.preventDefault(); next = (i - 1 + len) % len; }
    else if (e.key === 'Home') { e.preventDefault(); next = 0; }
    else if (e.key === 'End') { e.preventDefault(); next = len - 1; }
    if (next !== i) { setOpen(next); focusItem(next); }
  };

  return (
    <div
      ref={listRef}
      className="grid"
      style={{
        gridTemplateColumns: columns === 2 && items.length > 3 ? 'repeat(2, 1fr)' : '1fr',
        gap: 16,
      }}
      role="list"
    >
      {items.map((item, i) => (
        <div key={i} className={`faq-item ${open === i ? 'open' : ''}`} role="listitem">
          <button
            id={`faq-q-${i}`}
            className="faq-q"
            onClick={() => setOpen(open === i ? -1 : i)}
            onKeyDown={(e) => onKeydown(e, i)}
            aria-expanded={open === i}
            aria-controls={`faq-panel-${i}`}
          >
            <span>{item.q}</span>
            <span className="ms" style={{ color: 'var(--primary)' }}>expand_more</span>
          </button>
          <div
            id={`faq-panel-${i}`}
            className="faq-a"
            role="region"
            aria-labelledby={`faq-q-${i}`}
            style={open === i ? { maxHeight: 400 } : undefined}
          >
            <div className="faq-a-inner">{item.a}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
