"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  label?: string;
  external?: boolean;
};

export default function LiveProjectButton({
  href,
  label = "View project",
  external = false,
}: Props) {
  return (
    <Link
      href={href}
      className="live-project-btn"
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
    >
      <span>{label}</span>
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}
