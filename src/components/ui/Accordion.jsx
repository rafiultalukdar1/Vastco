import { useId, useState } from 'react';
import { LuMinus, LuPlus } from 'react-icons/lu';

/**
 * Single-open accordion. Matches the original behaviour: the first item starts open,
 * opening another closes the rest, and clicking the open item leaves it open.
 */
export default function Accordion({ items, defaultOpenId = items[0]?.id }) {
  const [openId, setOpenId] = useState(defaultOpenId);
  const baseId = useId();

  return (
    <div className="flex flex-col gap-3">
      {items.map(({ id, title, content }) => {
        const open = id === openId;
        const buttonId = `${baseId}-btn-${id}`;
        const panelId = `${baseId}-panel-${id}`;

        return (
          <div
            key={id}
            className={`overflow-hidden rounded-xl border transition-all duration-300 ${
              open
                ? 'border-brand-300 bg-white shadow-soft'
                : 'border-stone-200 bg-white/60 hover:border-brand-200 hover:bg-white'
            }`}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(id)}
                className={`flex w-full items-center gap-3 px-4 py-3.5 text-left font-medium transition-colors duration-300 ${
                  open ? 'bg-brand-50 text-brand-800' : 'text-stone-700'
                }`}
              >
                <span
                  className={`relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                    open ? 'bg-brand-700 text-white' : 'bg-stone-100 text-stone-600'
                  }`}
                >
                  <LuPlus
                    className={`absolute h-3.5 w-3.5 transition-all duration-300 ${
                      open ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'
                    }`}
                  />
                  <LuMinus
                    className={`absolute h-3.5 w-3.5 transition-all duration-300 ${
                      open ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'
                    }`}
                  />
                </span>
                <span>{title}</span>
              </button>
            </h3>

            {/* grid-rows 0fr → 1fr animates to the content's natural height without measuring it */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`break-words px-5 py-5 text-sm leading-7 text-stone-500 transition-opacity duration-300 ${
                    open ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {content}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
