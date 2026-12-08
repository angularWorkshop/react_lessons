import type { ReactElement, Ref } from 'react';

interface SearchInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  ref?: Ref<HTMLInputElement>;
}

export function SearchInput({
  label,
  placeholder,
  value,
  onChange,
  ref,
}: SearchInputProps): ReactElement {
  return (
    <label className="search-field">
      <span>{label}</span>
      <input
        ref={ref}
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
