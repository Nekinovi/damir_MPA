import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fit?: 'cover' | 'contain';
  blendMultiply?: boolean;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  className,
  objectPosition,
  fit = 'cover',
  blendMultiply = false,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full bg-[#eceae4] flex flex-col items-center justify-center gap-2 p-6 text-[#656058]"
        role="img"
        aria-label={alt}
      >
        <ShoppingBag className="w-6 h-6 opacity-50" strokeWidth={1.25} />
        <span className="text-xs text-center max-w-[180px] leading-snug">{alt}</span>
      </div>
    );
  }

  const resolvedClasses =
    className ??
    `w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${
      blendMultiply ? 'mix-blend-multiply' : ''
    }`;

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={resolvedClasses}
      style={objectPosition ? { objectPosition } : undefined}
    />
  );
}
