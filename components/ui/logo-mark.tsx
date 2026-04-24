"use client";

import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface LogoMarkProps {
  size?: number;
  className?: string;
  /** if set, exposes an accessible name for the mark */
  title?: string;
}

export function LogoMark({ size = 24, className, title }: LogoMarkProps) {
  const uid = useId();
  const gradId = `logo-grad-${uid.replace(/:/g, "")}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : "graphics-symbol"}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z"
        fill={`url(#${gradId})`}
        opacity="0.15"
      />
      <path
        d="M8 14C8 14 9.5 16 12 16C14.5 16 16 14 16 14"
        stroke={`url(#${gradId})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="9" cy="10" r="1.25" fill={`url(#${gradId})`} />
      <circle cx="15" cy="10" r="1.25" fill={`url(#${gradId})`} />
      <defs>
        <linearGradient id={gradId} x1="2" y1="2" x2="22" y2="22">
          <stop stopColor="var(--accent-color)" />
          <stop offset="1" stopColor="var(--accent-color-end)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
