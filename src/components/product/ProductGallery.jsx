import { useState } from 'react';

/** Main product image with a 3-up thumbnail strip. Selecting a thumbnail swaps the main image. */
export default function ProductGallery({ images, alt = '' }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      <div className="group overflow-hidden rounded-3xl bg-stone-100 shadow-soft">
        <img
          key={active /* re-mount so the fade replays on change */}
          src={images[active]}
          alt={alt}
          className="aspect-square w-full animate-fade-in motion-reduce:animate-none object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
        />
      </div>

      <ul className="grid grid-cols-3 gap-3 sm:gap-4">
        {images.map((src, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === active}
              className={`block w-full overflow-hidden rounded-2xl bg-stone-100 ring-2 ring-offset-2 ring-offset-stone-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift ${
                i === active ? 'ring-accent-500' : 'ring-transparent hover:ring-brand-200'
              }`}
            >
              <img src={src} alt="" loading="lazy" className="aspect-square w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
