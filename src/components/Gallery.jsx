import Img from './Img';

/**
 * Masonry image gallery with hover captions (CSS-only hover, no JS).
 */
export default function Gallery({ images, className = '' }) {
  return (
    <div className={`masonry ${className}`}>
      {images.map((img, i) => (
        <figure
          key={i}
          className="masonry-item zoom relative overflow-hidden rounded-lg gallery-figure"
          style={{ margin: 0 }}
        >
          <Img
            src={typeof img === 'string' ? img : img.src}
            alt={typeof img === 'string' ? 'Travel moment captured by Summer Escape Travel' : img.alt}
            style={{ width: '100%', borderRadius: 16 }}
          />
          {typeof img === 'object' && img.caption && (
            <figcaption
              className="gallery-caption"
            >
              <span className="chip chip-glass" style={{ margin: 16 }}>{img.caption}</span>
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
