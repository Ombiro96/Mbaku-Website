import Link from "next/link";

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function CTAButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  size = "md",
}: CTAButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variantClasses = {
    primary:
      "bg-[#0074c5] hover:bg-[#0ea5e9] text-white font-semibold shadow-lg hover:shadow-[0_0_30px_#0074c540] transition-all duration-200",
    secondary:
      "bg-transparent border border-[#2e2e55] hover:border-[#0074c5] text-[#f0f4ff] font-semibold hover:bg-[#0074c510] transition-all duration-200",
    ghost:
      "text-[#0ea5e9] hover:text-[#f0f4ff] font-semibold underline underline-offset-4 transition-colors",
  };

  const classes = `inline-flex items-center gap-2 rounded-lg ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  const isExternal = external || href.startsWith("http");

  if (isExternal) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
