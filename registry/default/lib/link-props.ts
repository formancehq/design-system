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

function getLinkProps(href: string): TLinkProps {
  return isExternalUrl(href)
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : { href };
}

export { getLinkProps, isExternalUrl, type TLinkComponent, type TLinkProps };
