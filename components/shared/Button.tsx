import Link from "next/link";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const baseClass =
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition";
  const variantClass =
    variant === "primary"
      ? "bg-slate-900 text-white hover:bg-slate-700"
      : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50";

  if (href) {
    return (
      <Link href={href} className={`${baseClass} ${variantClass} ${className}`}>
        {children}
      </Link>
    );
  }

  return <button className={`${baseClass} ${variantClass} ${className}`}>{children}</button>;
}
