import type { ComponentProps, ElementType } from 'react';

type TLinkProps = {
  href: string;
  target?: '_blank';
  rel?: string;
};

type TLinkComponent = ElementType<ComponentProps<'a'> & { href: string }>;

function isExternalUrl(href: string): boolean {
  return /^(?:https?:)?\/\//i.test(href);
}

const SAFE_PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:'];
const RELATIVE_BASE = 'https://relative.invalid';

// The URL parser drops the control characters of `java\nscript:`, as a browser does.
function hasSafeProtocol(href: string): boolean {
  return (
    !URL.canParse(href, RELATIVE_BASE) ||
    SAFE_PROTOCOLS.includes(new URL(href, RELATIVE_BASE).protocol)
  );
}

function getLinkProps(href: string): TLinkProps {
  if (!hasSafeProtocol(href)) {
    return { href: '#' };
  }

  return isExternalUrl(href)
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : { href };
}

export { getLinkProps, isExternalUrl, type TLinkComponent, type TLinkProps };
