/**
 * Reusable Barbie-pink button component.
 */
export function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  className = '',
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`btn btn-${variant} ${className}`.trim()}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
