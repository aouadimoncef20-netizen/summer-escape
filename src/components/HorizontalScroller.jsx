import { useRef, useEffect, useState, useCallback } from 'react';
import { useReducedMotion } from '../hooks/useMediaQuery';

/**
 * HorizontalScroller — a drag-and-scroll horizontal container.
 * Items snap to the nearest position. Supports mouse drag + scroll wheel.
 * Shows navigation arrows on desktop.
 */
export default function HorizontalScroller({
  children,
  className = '',
  style = {},
  itemWidth = 320,
  gap = 24,
  showArrows = true,
  showDots = false,
  autoScroll = false,
  autoScrollSpeed = 3000,
}) {
  const scrollRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const autoScrollRef = useRef(null);
  const items = Array.isArray(children) ? children : [children];
  const childCount = items.length;

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const itemTotal = itemWidth + gap;
    const idx = Math.round(el.scrollLeft / itemTotal);
    setActiveIndex(Math.min(idx, childCount - 1));
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, [itemWidth, gap, childCount]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    return () => el.removeEventListener('scroll', updateScrollState);
  }, [updateScrollState]);

  // Keyboard arrow navigation
  const onKeydown = useCallback((e) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = itemWidth + gap;
    if (e.key === 'ArrowRight') { e.preventDefault(); el.scrollBy({ left: step, behavior: reducedMotion ? 'auto' : 'smooth' }); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); el.scrollBy({ left: -step, behavior: reducedMotion ? 'auto' : 'smooth' }); }
    if (e.key === 'Home') { e.preventDefault(); el.scrollTo({ left: 0, behavior: reducedMotion ? 'auto' : 'smooth' }); }
    if (e.key === 'End') { e.preventDefault(); el.scrollTo({ left: el.scrollWidth, behavior: reducedMotion ? 'auto' : 'smooth' }); }
  }, [itemWidth, gap, reducedMotion]);

  // Mouse drag
  const onMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
    scrollRef.current.style.cursor = 'grabbing';
  };
  const onMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };
  const onMouseUp = () => {
    setIsDragging(false);
    if (scrollRef.current) scrollRef.current.style.cursor = 'grab';
  };

  // Touch support
  const onTouchStart = (e) => {
    setStartX(e.touches[0].pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
    setIsDragging(true);
  };
  const onTouchMove = (e) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };
  const onTouchEnd = () => {
    setIsDragging(false);
  };

  // Scroll wheel → horizontal
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Auto-scroll (paused under reduced motion)
  useEffect(() => {
    if (!autoScroll || reducedMotion) return;
    autoScrollRef.current = setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;
      const itemTotal = itemWidth + gap;
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 10) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: itemTotal, behavior: 'smooth' });
      }
    }, autoScrollSpeed);
    return () => clearInterval(autoScrollRef.current);
  }, [autoScroll, autoScrollSpeed, itemWidth, gap, reducedMotion]);

  const scrollTo = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const itemTotal = itemWidth + gap;
    el.scrollBy({ left: direction * itemTotal * 2, behavior: 'smooth' });
  };

  return (
    <div className={`relative ${className}`} style={style}>
      {showArrows && canScrollLeft && (
        <button
          className="hs-arrow hs-arrow-left"
          onClick={() => scrollTo(-1)}
          aria-label="Scroll left"
          style={{
            position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
            zIndex: 10, width: 48, height: 48, borderRadius: '50%',
            background: 'var(--surface-high)', border: '1px solid var(--outline)',
            boxShadow: 'var(--shadow-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: 'all 0.25s',
          }}
        >
          <span className="ms" style={{ fontSize: 24, color: 'var(--text)' }}>chevron_left</span>
        </button>
      )}
      {showArrows && canScrollRight && (
        <button
          className="hs-arrow hs-arrow-right"
          onClick={() => scrollTo(1)}
          aria-label="Scroll right"
          style={{
            position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)',
            zIndex: 10, width: 48, height: 48, borderRadius: '50%',
            background: 'var(--surface-high)', border: '1px solid var(--outline)',
            boxShadow: 'var(--shadow-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: 'all 0.25s',
          }}
        >
          <span className="ms" style={{ fontSize: 24, color: 'var(--text)' }}>chevron_right</span>
        </button>
      )}
      <div
        ref={scrollRef}
        className="hs-track"
        role="region"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={onKeydown}
        style={{
          display: 'flex', gap, overflowX: 'auto', scrollSnapType: 'x mandatory',
          cursor: 'grab', userSelect: 'none', WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none', msOverflowStyle: 'none',
          padding: '8px 0', outline: 'none',
        }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {items.map((item, i) => (
          <div
            key={i}
            style={{
              flex: '0 0 auto',
              scrollSnapAlign: 'start',
            }}
          >
            {item}
          </div>
        ))}
      </div>
      {showDots && childCount > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 16 }}>
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                const el = scrollRef.current;
                if (el) el.scrollTo({ left: i * (itemWidth + gap), behavior: 'smooth' });
              }}
              aria-label={`Go to slide ${i + 1}`}
              style={{
                width: i === activeIndex ? 24 : 8, height: 8, borderRadius: 999,
                background: i === activeIndex ? 'var(--primary)' : 'var(--outline-variant)',
                border: 'none', cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
