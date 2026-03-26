import Link from "next/link";
import { ReactNode } from "react";

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function CtaButton({ href, children, variant = "primary" }: CtaButtonProps) {
  const classes =
    variant === "primary"
      ? "bg-brand-500 text-white hover:bg-brand-700"
      : "border border-slate-300 text-slate-700 hover:border-brand-500 hover:text-brand-700";

  return (
    <Link href={href} className={`inline-flex items-center rounded-md px-5 py-3 text-sm font-semibold ${classes}`}>
      {children}
    </Link>
  );
}
