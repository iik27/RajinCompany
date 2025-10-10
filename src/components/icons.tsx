"use client"

import * as React from 'react';
import Image from 'next/image';

export function Logo(props: React.ComponentProps<typeof Image>) {
  return (
    <Image
      src="/logo.svg"
      alt="Baker Old Logo"
      width={100}
      height={100}
      {...props}
    />
  );
}
