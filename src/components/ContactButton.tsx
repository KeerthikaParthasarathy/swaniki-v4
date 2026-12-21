"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = {
  href?: string;
  label?: string;
  className?: string;
};

export default function ContactButton({
  href = "/about",
  label = "Let's talk",
  className = "",
}: Props) {
  return (
    <Link href={href} className={`contact-pill ${className}`.trim()}>
      <span className="contact-pill-label">{label}</span>
      <span className="contact-pill-icon" aria-hidden="true">
        <ArrowUpRight size={18} />
      </span>
    </Link>
  );
}
