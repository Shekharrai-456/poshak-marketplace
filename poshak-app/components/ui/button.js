export function Button({
  children,
  className = "",
  type = "button",
  variant = "primary",
  ...props
}) {
  const variants = {
    primary: "border-brand bg-brand text-white hover:bg-brand-hover",
    outline: "border-border bg-transparent text-foreground hover:bg-[#eee7de]",
  };
  const variantClasses = variants[variant] || variants.primary;

  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center rounded-md border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-50 ${variantClasses} ${className}`}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}