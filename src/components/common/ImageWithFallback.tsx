import { useState, type ReactNode } from "react";

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  fallback: ReactNode;
}

/** Shows `fallback` when the image file does not exist. Use key={src} if src changes. */
export default function ImageWithFallback({
  src,
  alt,
  className,
  fallback,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <>{fallback}</>;

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
