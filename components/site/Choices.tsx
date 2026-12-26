import './site.css';
import './styles/choices.css';

interface ChoicesProps<Value extends string> {
  label: string;
  options: readonly (readonly [value: Value, label: string])[];
  value: Value;
  onChange: (value: Value) => void;
  /** `filter` narrows what is listed below it. `tabs` swaps the whole view. */
  kind: 'filter' | 'tabs';
  disabled?: boolean;
  className?: string;
}

/** One row of options with exactly one chosen. */
export default function Choices<Value extends string>({
  label,
  options,
  value,
  onChange,
  kind,
  disabled = false,
  className = '',
}: ChoicesProps<Value>) {
  return (
    <div
      className={`site-choices ${className}`}
      data-kind={kind}
      role="group"
      aria-label={label}
      inert={disabled || undefined}
    >
      {options.map(([option, text]) => (
        <button
          key={option}
          type="button"
          className="site-control"
          aria-pressed={option === value}
          disabled={disabled}
          onClick={() => onChange(option)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
