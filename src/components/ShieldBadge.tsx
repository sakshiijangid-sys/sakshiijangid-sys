import { useState } from 'react';

interface ShieldBadgeProps {
  src: string;
  alt: string;
  leftText?: string;
  rightText: string;
  leftBg?: string;
  rightBg: string;
  rightTextColor?: string;
}

export function ShieldBadge({
  src,
  alt,
  leftText,
  rightText,
  leftBg = '#555555',
  rightBg,
  rightTextColor = '#FFFFFF',
}: ShieldBadgeProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className="inline-flex items-stretch overflow-hidden font-mono text-[11px] font-semibold tracking-wider leading-none select-none"
        style={{ height: '28px' }}
        aria-label={alt}
      >
        {leftText ? (
          <span
            className="inline-flex items-center px-2.5 text-white"
            style={{ backgroundColor: leftBg }}
          >
            {leftText}
          </span>
        ) : null}
        <span
          className="inline-flex items-center px-3"
          style={{ backgroundColor: rightBg, color: rightTextColor }}
        >
          {rightText}
        </span>
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-7 w-auto block"
    />
  );
}
