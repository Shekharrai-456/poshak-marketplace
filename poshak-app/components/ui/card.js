export function Card({ className = "", ...props }) {
  return (
    <div
      className={`rounded-md border border-border bg-surface p-5 shadow-[0_8px_24px_rgba(54,39,28,0.06)] ${className}`}
      {...props}
    />
  );
}