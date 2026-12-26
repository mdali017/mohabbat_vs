export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M16 14 29 21 16 28 3 21Z" fill="#a583f0" />
      <path d="M16 9 29 16 16 23 3 16Z" fill="#5b86f0" />
      <path d="M16 4 29 11 16 18 3 11Z" fill="#e8ecff" stroke="#16161e" strokeWidth="1" />
    </svg>
  );
}
