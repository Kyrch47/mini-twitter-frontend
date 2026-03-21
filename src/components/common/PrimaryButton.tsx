import { Link, type LinkProps } from "react-router";
import { type ButtonHTMLAttributes } from "react";

interface BaseProps {
  variant?: "filled" | "bordered";
  children: React.ReactNode;
  className?: string;
}

type PrimaryButtonProps =
  | (BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: never })
  | (BaseProps & LinkProps & { type?: never });

function PrimaryButton({
  variant = "filled",
  children,
  className = "",
  ...props
}: PrimaryButtonProps) {
  const baseStyle =
    "border cursor-pointer w-full rounded-full p-4 font-semibold text-center transition-all flex items-center justify-center";

  const variants = {
    filled:
      "bg-primary text-white border-primary hover:opacity-90 shadow-lg shadow-primary/20",
    bordered:
      "bg-transparent text-secondary-dark border-input-border hover:bg-primary/10 dark:text-white dark:border-secondary-input",
  };

  const combinedClasses = `${baseStyle} ${variants[variant]} ${className}`;

  if ("to" in props) {
    return (
      <Link className={combinedClasses} {...(props as LinkProps)}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={combinedClasses}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}

export default PrimaryButton;
