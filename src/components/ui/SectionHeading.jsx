/** Section title with a small brand accent bar. */
export default function SectionHeading({ as: Tag = 'h2', children, className = '' }) {
  return (
    <Tag
      className={`flex items-center gap-3 text-2xl font-semibold tracking-tight text-brand-900 sm:text-[1.75rem] ${className}`}
    >
      <span aria-hidden="true" className="h-6 w-1.5 rounded-full bg-gradient-to-b from-accent-400 to-accent-600" />
      {children}
    </Tag>
  );
}
