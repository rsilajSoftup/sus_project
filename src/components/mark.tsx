export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#030B24" />
      <circle cx="11" cy="16" r="5.5" fill="none" stroke="#FFF7EE" strokeWidth="1.6" />
      <circle cx="20" cy="16" r="5.5" fill="none" stroke="#008B99" strokeWidth="1.6" />
    </svg>
  );
}
