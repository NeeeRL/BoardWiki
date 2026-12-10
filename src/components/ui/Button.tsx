import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps =
  | { href: string; children: ReactNode }
  | ButtonHTMLAttributes<HTMLButtonElement>;

export function Button(props: ButtonProps) {
  if ("href" in props) {
    return <Link href={props.href} className="button">{props.children}</Link>;
  }

  const { className = "", type = "button", ...buttonProps } = props;
  return <button {...buttonProps} type={type} className={`button ${className}`} />;
}
