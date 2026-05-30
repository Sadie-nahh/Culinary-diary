
interface FieldErrorProps {
  error?: string;
  className?: string;
}

export default function FieldError({ error, className = '' }: FieldErrorProps) {
  if (!error) return null;
  return (
    <p className={`text-red-500 text-[10px] mt-1 ml-2 font-bold leading-relaxed animate-in fade-in slide-in-from-top-1 ${className}`} role="alert">
      {error}
    </p>
  );
}
