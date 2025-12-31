interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, ...props }: InputProps) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && (
        <label>
          {label}
          <input
            {...props}
            style={{ marginLeft: '0.5rem', padding: '0.5rem', ...props.style }}
          />
        </label>
      )}
      {!label && (
        <input {...props} style={{ padding: '0.5rem', ...props.style }} />
      )}
    </div>
  );
}
