interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function Button({ children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      style={{
        padding: '0.5rem 1rem',
        cursor: props.disabled ? 'not-allowed' : 'pointer',
        ...props.style,
      }}
    >
      {children}
    </button>
  );
}

