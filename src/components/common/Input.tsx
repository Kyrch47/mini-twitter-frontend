import { type InputHTMLAttributes, type ReactNode, useId } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
}

function Input({ label, error, icon, ...props }: InputProps) {
  const id = useId();

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label
          htmlFor={id}
          className="text-secondary-input dark:text-primary-dark"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={id}
          className={
            "w-full p-4 text-secondary-input border border-input-border rounded-lg bg-white dark:bg-input-dark dark:border-secondary-input dark:text-secondary-input"
          }
          {...props}
        />

        {icon && (
          <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-secondary-input dark:text-secondary-dark">
            {icon}
          </span>
        )}
      </div>
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}

export default Input;
