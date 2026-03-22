import { Eye, EyeSlash } from "iconsax-reactjs";
import { type InputHTMLAttributes, useId, useState } from "react";

interface PasswordInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: string;
  error?: string;
}

function PasswordInput({ label, error, ...props }: PasswordInputProps) {
  const id = useId();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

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
          type={isPasswordVisible ? "text" : "password"}
          className={
            "w-full p-4 text-secondary-input border border-input-border rounded-lg bg-white dark:bg-input-dark dark:border-secondary-input dark:text-secondary-input"
          }
          {...props}
        />

        <button
          type="button"
          onClick={() => setIsPasswordVisible((status) => !status)}
          className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-secondary-input transition-opacity hover:opacity-80 dark:text-secondary-dark"
        >
          {isPasswordVisible ? <EyeSlash size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}

export default PasswordInput;
