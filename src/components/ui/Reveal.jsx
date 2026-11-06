import useInView from '../../hooks/useInView';

const HIDDEN = {
  up: 'translate-y-6',
  down: '-translate-y-6',
  left: 'translate-x-6',
  right: '-translate-x-6',
  none: '',
};

/**
 * Fades + slides its children in the first time they scroll into view.
 *
 * Only opacity/transform are animated (GPU-friendly). Keep hover effects on a
 * child element, not on this wrapper, so they don't inherit the stagger delay.
 */
export default function Reveal({
  as: Tag = 'div',
  direction = 'up',
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const [ref, inView] = useInView();

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
      className={[
        'transition-[opacity,transform] duration-700 ease-out-expo motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none',
        inView ? 'translate-x-0 translate-y-0 opacity-100' : `opacity-0 ${HIDDEN[direction]}`,
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </Tag>
  );
}
