import { type InputHTMLAttributes, useId } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string; 
  error?: string;
}

function Input({ label, error, ...props }: InputProps) {
  const id = useId();

  return (
    <div className='flex flex-col gap-2'>
      {label && <label htmlFor={id} className="text-secondary-input dark:text-primary-dark">{label}</label>}
      <input id={id}
        className="w-full p-4 text-secondary-input border border-input-border rounded-lg bg-white dark:bg-input-dark dark:border-secondary-input dark:text-secondary-input"
        {...props} 
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}

export default Input;
