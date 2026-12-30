import { describe, expect, it } from 'vitest';

import { getLinkProps } from '@/registry/default/lib/link-props';

describe('getLinkProps', () => {
  it.each([
    'https://example.com',
    'http://example.com',
    'HTTPS://example.com',
    '//example.com',
  ])('opens %s in a new tab', (href) => {
    expect(getLinkProps(href)).toEqual({
      href,
      target: '_blank',
      rel: 'noopener noreferrer',
    });
  });

  it.each([
    'javascript:alert(1)',
    'JavaScript:alert(1)',
    ' java\nscript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'vbscript:msgbox(1)',
    'javascript://[/%0aalert(1)',
    'https://[',
  ])('does not follow %j', (href) => {
    expect(getLinkProps(href)).toEqual({ href: '#' });
  });

  it.each(['/ledger', '#setup', './https://page', 'mailto:a@example.com'])(
    'keeps %s in the same tab',
    (href) => {
      expect(getLinkProps(href)).toEqual({ href });
    }
  );
});
