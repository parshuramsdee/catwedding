/** Fine up-right arrow used beside editorial calls to action. */
export default function ArrowUpRight({ className = "arrow-icon" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
