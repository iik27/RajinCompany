import * as React from 'react';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7.193 3.939a8.5 8.5 0 1 0 9.614 9.614" />
      <path d="M12 12h.01" />
      <path d="M3.5 12a8.5 8.5 0 0 1 8.5-8.5" />
      <path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" />
      <path d="M12 20.5a8.5 8.5 0 0 1-8.5-8.5" />
    </svg>
  );
}
