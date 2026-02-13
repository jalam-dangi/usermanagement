export function Alert({ variant = 'info', children, onDismiss }) {
  return (
    <div className={`alert alert-${variant}`} role="alert">
      {children}
      {onDismiss && (
        <button type="button" className="alert-dismiss" onClick={onDismiss} aria-label="Dismiss">
          ×
        </button>
      )}
    </div>
  );
}
