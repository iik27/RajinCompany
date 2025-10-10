"use client"

import Image from "next/image";
import * as React from 'react';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  // The 'props' are spread to allow for custom className, width, height, etc.
  return (
    <Image 
      src="/logo.png" 
      alt="Baker Old Logo"
      width={props.width ? Number(props.width) : 80}
      height={props.height ? Number(props.height) : 80}
      className={props.className}
      priority // Preload the logo image as it's likely LCP
    />
  );
}