/**
 * Seamless horizontal ticker (replaces the Slick "linear autoplay" hack).
 * The track holds two identical halves and slides exactly -50%, so the loop has no jump.
 * Pure CSS, so there is no JS timer running on the page.
 */
export default function Marquee({ items, repeat = 4, className = '' }) {
  const half = Array.from({ length: repeat }, () => items).flat();

  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee will-change-transform motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {half.map((text, i) => (
              <span key={`${copy}-${i}`} className="flex items-center whitespace-nowrap px-10 text-sm text-stone-600">
                <span aria-hidden="true" className="mr-10 h-1.5 w-1.5 rounded-full bg-accent-500" />
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
