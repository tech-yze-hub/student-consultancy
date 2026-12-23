import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2 text-center font-semibold transition-colors disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white hover:bg-primary-soft",
        secondary: "border border-primary bg-surface text-primary hover:bg-secondary",
        highlight: "bg-highlight text-primary hover:brightness-105",
        ghost: "text-primary underline underline-offset-4 hover:text-accent",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type Variant = VariantProps<typeof buttonVariants>;

export function Button({
  variant,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & Variant) {
  return <button type="button" className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export function ButtonLink({
  variant,
  className,
  ...props
}: ComponentProps<typeof Link> & Variant) {
  return <Link className={cn(buttonVariants({ variant }), className)} {...props} />;
}
