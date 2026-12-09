import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderMeta,
  PageHeaderSummary,
  PageHeaderTitle,
  type TPageHeaderProps,
} from './page-header';

function classesBySlot(props: TPageHeaderProps) {
  const html = renderToStaticMarkup(
    <PageHeader {...props}>
      <PageHeaderMeta>
        <PageHeaderSummary>
          <PageHeaderTitle>Title</PageHeaderTitle>
          <PageHeaderDescription>Description</PageHeaderDescription>
        </PageHeaderSummary>
      </PageHeaderMeta>
    </PageHeader>
  );
  const classesOf = (slot: string) =>
    (
      new RegExp(`data-slot="${slot}"[^>]*class="([^"]*)"`).exec(html)?.[1] ??
      ''
    ).split(' ');

  return {
    root: classesOf('page-header'),
    title: classesOf('page-header-title'),
    description: classesOf('page-header-description'),
  };
}

describe('PageHeader density', () => {
  it('keeps the padding of the size and the large title by default', () => {
    const { root, title, description } = classesBySlot({ size: 'full' });

    expect(root).toContain('py-4');
    expect(title).toContain('text-4xl');
    expect(description).not.toContain('text-sm');
  });

  it.each(['default', 'full'] as const)(
    'replaces the padding of size="%s" with density="compact"',
    (size) => {
      const { root } = classesBySlot({ size, density: 'compact' });

      expect(root).toContain('py-3');
      expect(root).not.toContain('py-4');
      expect(root).not.toContain('py-8');
    }
  );

  it('draws a text-2xl title and a text-sm description with density="compact"', () => {
    const { title, description } = classesBySlot({ density: 'compact' });

    expect(title).toContain('text-2xl');
    expect(title).not.toContain('text-4xl');
    expect(description).toContain('text-sm');
  });
});
