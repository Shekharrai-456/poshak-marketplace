import { useId } from "react";

export function Input({
  id,
  label,
  error,
  className = "",
  "aria-describedby": describedBy,
  "aria-invalid": ariaInvalid,
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  let linkedDescriptions = describedBy;

  if (error) {
    linkedDescriptions = describedBy
      ? `${describedBy} ${errorId}`
      : errorId;
  }

  return (
    <div className="grid gap-2">
      <label className="text-sm font-semibold text-foreground" htmlFor={inputId}>
        {label}
      </label>
      <input
        className={`min-h-11 w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/15 ${error ? "border-red-700 focus:border-red-700 focus:ring-red-700/15" : ""} ${className}`}
        id={inputId}
        aria-describedby={linkedDescriptions || undefined}
        aria-invalid={error ? true : ariaInvalid}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-800" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}