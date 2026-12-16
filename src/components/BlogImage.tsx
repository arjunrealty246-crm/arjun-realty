"use client";

import Image from "next/image";
import { useState } from "react";

interface BlogImageProps {
  src: string;
  alt: string;
  className: string;
}

export default function BlogImage({ src, alt, className }: BlogImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) return null;

  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={675}
      unoptimized
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
