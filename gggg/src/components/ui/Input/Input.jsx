import './Input.css';

/**
 * Reusable Input component with label and error display.
 * @param {Object} props
 * @param {string} props.label
 * @param {string} props.error
 * @param {string} props.type
 * @param {React.ReactNode} props.icon
 */
function Input({
  label,
  error,
  type = 'text',
  id,
  icon,
  className = '',
  ...rest
}) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={`input-group ${error ? 'input-group--error' : ''} ${className}`}>
      {label && (
        <label htmlFor={inputId} className="input-group__label">
          {label}
        </label>
      )}
      <div className="input-group__wrapper">
        {icon && <span className="input-group__icon">{icon}</span>}
        <input
          id={inputId}
          type={type}
          className={`input-group__input ${icon ? 'input-group__input--icon' : ''}`}
          {...rest}
        />
      </div>
      {error && <span className="input-group__error">{error}</span>}
    </div>
  );
}

export default Input;
