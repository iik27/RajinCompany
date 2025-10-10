"use client"

import * as React from 'react';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width="100"
      height="100"
      {...props}
    >
      <rect width="100" height="100" rx="20" fill="hsl(var(--sidebar-primary))" />
      <text
        x="50"
        y="55"
        fontFamily="Arial, sans-serif"
        fontSize="50"
        fill="hsl(var(--sidebar-primary-foreground))"
        textAnchor="middle"
        dominantBaseline="middle"
        fontWeight="bold"
      >
        BO
      </text>
    </svg>
  );
}