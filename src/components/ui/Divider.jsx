export default function Divider({ className = '' }) {
  return (
    <div
      role="separator"
      className={`h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent ${className}`}
    />
  );
}
