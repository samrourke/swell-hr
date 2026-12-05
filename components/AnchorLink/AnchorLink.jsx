"use client";

import Link from "next/link";
import { scrollToId } from "@/src/lib/gsap";

/*
 * Link to a section on the home page ("/#help"). On the home page it
 * glides there through Lenis; anywhere else it navigates normally.
 */
export default function AnchorLink({ to, children, onClick, ...props }) {
  const href = to === "home" ? "/" : `/#${to}`;

  return (
    <Link
      href={href}
      scroll={false}
      onClick={(e) => {
        onClick?.(e);
        if (window.location.pathname !== "/") return;
        e.preventDefault();
        scrollToId(to);
      }}
      {...props}
    >
      {children}
    </Link>
  );
}
