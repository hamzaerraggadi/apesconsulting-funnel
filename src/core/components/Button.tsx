import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "dark";
  children: React.ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-display font-bold text-white cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0";

const variants = {
  primary: "bg-brand shadow-[0_14px_28px_-10px_rgba(43,179,224,0.7)]",
  dark: "bg-navy shadow-[0_12px_26px_-12px_rgba(22,58,92,0.7)]",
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
