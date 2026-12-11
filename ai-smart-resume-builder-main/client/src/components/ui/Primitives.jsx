import React, { useId } from "react";
import { Trash2 } from "lucide-react";

/**
 * Shared Button primitive with consistent radii, focus rings, and warm-editorial variants.
 */
export function Button({
  variant = "secondary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-1.5 font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-1 disabled:opacity-45 disabled:pointer-events-none";

  const variants = {
    primary: "bg-obsidian text-ivory hover:bg-charcoal shadow-sm",
    moss: "bg-moss text-ivory hover:bg-moss-hover shadow-sm",
    espresso: "bg-espresso text-ivory hover:bg-espresso-hover shadow-sm",
    secondary: "bg-alabaster text-charcoal border border-sand hover:bg-sand/50",
    ghost: "bg-transparent text-stone-deep hover:text-obsidian hover:bg-alabaster",
    outlineMoss: "bg-moss-tint text-moss border border-moss-border hover:bg-moss/15",
    dangerGhost: "bg-transparent text-stone-warm hover:text-terracotta hover:bg-terracotta-tint",
  };

  const sizes = {
    xs: "px-2.5 py-1 text-xs",
    sm: "px-3 py-1.5 text-xs",
    md: "px-3.5 py-2 text-xs",
    icon: "p-2 text-xs",
  };

  return (
    <button
      type={type}
      className={`${base} ${variants[variant] || variants.secondary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

/**
 * Accessible form field with linked label, optional hint, and consistent input/textarea styling.
 */
export function FormField({
  label,
  required = false,
  as = "input",
  className = "",
  inputClassName = "",
  id: providedId,
  ...props
}) {
  const generatedId = useId();
  const fieldId = providedId || generatedId;
  const Component = as;

  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={fieldId}
          className="block text-xs font-medium text-charcoal-muted mb-1.5"
        >
          {label}
          {required && <span className="text-espresso ml-0.5">*</span>}
        </label>
      )}
      <Component
        id={fieldId}
        className={`w-full px-3 py-2 bg-white border border-sand-strong rounded-lg text-sm text-obsidian placeholder:text-stone-warm/75 focus:outline-none focus:ring-2 focus:ring-moss/30 focus:border-moss disabled:bg-alabaster disabled:text-stone-warm transition ${inputClassName}`}
        {...props}
      />
    </div>
  );
}

/**
 * Consistent section header for editor tabs and sub-sections.
 */
export function SectionHeader({ title, description, action }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="text-base font-semibold text-obsidian tracking-tight">{title}</h3>
        {description && (
          <p className="text-xs text-stone-warm mt-0.5">{description}</p>
        )}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}

/**
 * Reusable item card for Experience, Education, Projects, and Certifications.
 */
export function ItemCard({ label, onRemove, removeLabel = "Remove item", children }) {
  return (
    <div className="p-5 bg-ivory border border-sand rounded-xl space-y-4 transition-colors hover:border-sand-strong">
      <div className="flex items-center justify-between pb-3 border-b border-sand">
        <span className="text-[11px] font-semibold text-stone-deep uppercase tracking-wider">
          {label}
        </span>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={removeLabel}
            title={removeLabel}
            className="p-1.5 rounded-lg text-stone-warm hover:text-terracotta hover:bg-terracotta-tint transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

/**
 * Consistent empty state card with a clear CTA.
 */
export function EmptyState({ message, actionLabel, onAction }) {
  return (
    <div className="p-8 text-center border border-dashed border-sand-strong rounded-xl bg-alabaster/60">
      <p className="text-stone-deep text-sm mb-3">{message}</p>
      <Button variant="primary" size="sm" onClick={onAction}>
        {actionLabel}
      </Button>
    </div>
  );
}

/**
 * Inline alert banner for AI errors or contextual notices.
 */
export function InlineAlert({ variant = "error", message, onDismiss }) {
  if (!message) return null;
  const styles =
    variant === "error"
      ? "bg-terracotta-tint border-terracotta/30 text-terracotta"
      : "bg-ochre-tint border-ochre-border text-ochre";

  return (
    <div
      role="alert"
      className={`px-3.5 py-2.5 rounded-lg border text-xs flex items-center justify-between gap-3 animate-fadeIn ${styles}`}
    >
      <span>{message}</span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="underline font-medium hover:opacity-80 flex-shrink-0"
        >
          Dismiss
        </button>
      )}
    </div>
  );
}
