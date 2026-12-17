"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackWhatsAppClick } from "../lib/analytics";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  label: string;
  children: ReactNode;
};

export default function WhatsAppLink({ href, label, children, onClick, ...rest }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        trackWhatsAppClick(label, href);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
