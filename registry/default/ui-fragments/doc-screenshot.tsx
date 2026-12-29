import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

type TDocScreenshotProps = Omit<ComponentProps<'figure'>, 'children'> &
  Pick<ComponentProps<'img'>, 'width' | 'height'> & {
    src: string;
    alt: string;
    caption?: string;
    product?: string;
    version?: string;
    date?: string;
  };

function DocScreenshot({
  src,
  alt,
  width,
  height,
  caption,
  product,
  version,
  date,
  className,
  ...props
}: TDocScreenshotProps) {
  const metadata = [product, version, date].filter(Boolean).join(' · ');

  return (
    <figure
      data-slot="doc-screenshot"
      className={cn('flex min-w-0 flex-col gap-2', className)}
      {...props}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className="h-auto max-w-full self-start border"
      />
      {(caption || metadata) && (
        <figcaption className="not-typeset flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {caption && <span className="min-w-0 wrap-anywhere">{caption}</span>}
          {metadata && <span className="font-mono">{metadata}</span>}
        </figcaption>
      )}
    </figure>
  );
}

export { DocScreenshot, type TDocScreenshotProps };
