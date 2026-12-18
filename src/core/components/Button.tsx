import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "blue" | "outline";
  children: React.ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-bold cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0";

const variants = {
  /** Green: the main call-to-action on both steps. */
  primary: "bg-green text-white shadow-[0_14px_26px_-12px_rgba(34,163,90,0.7)]",
  blue: "bg-blue text-white border-2 border-blue",
  outline: "bg-white text-blue border-2 border-blue",
};

export const buttonClasses = (variant: keyof typeof variants = "primary", className = "") =>
  `${base} ${variants[variant]} ${className}`;

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  children,
  className = "",
  ...props
}) => (
  <button className={buttonClasses(variant, className)} {...props}>
    {children}
  </button>
);
