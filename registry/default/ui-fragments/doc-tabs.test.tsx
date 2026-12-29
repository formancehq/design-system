import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { DocTab, DocTabs, type TDocTabsProps } from './doc-tabs';

function renderTabs(props: TDocTabsProps) {
  const html = renderToStaticMarkup(<DocTabs {...props} />);
  const triggers = [...html.matchAll(/<button([^>]*)>([^<]*)<\/button>/g)];

  return {
    html,
    labels: triggers.map(([, , label]) => label),
    selected: triggers.map(([, attributes]) =>
      attributes?.includes('aria-selected="true"')
    ),
  };
}

describe('DocTabs', () => {
  it('reads the tabs inside fragments, in order', () => {
    const { labels } = renderTabs({
      children: (
        <>
          <DocTab label="fctl">One</DocTab>
          <>
            <DocTab label="curl">Two</DocTab>
            {[
              <DocTab key="sdk" label="TypeScript">
                Three
              </DocTab>,
            ]}
          </>
        </>
      ),
    });

    expect(labels).toEqual(['fctl', 'curl', 'TypeScript']);
  });

  it('keeps two tabs with the same label and opens only the first one', () => {
    const { html, labels, selected } = renderTabs({
      defaultTab: 'curl',
      children: [
        <DocTab key="a" label="fctl">
          Zero
        </DocTab>,
        <DocTab key="b" label="curl">
          First body
        </DocTab>,
        <DocTab key="c" label="curl">
          Second body
        </DocTab>,
      ],
    });

    expect(labels).toEqual(['fctl', 'curl', 'curl']);
    expect(selected).toEqual([false, true, false]);
    expect(html).toContain('First body');
    expect(html).not.toContain('Second body');
  });

  it('ignores children that are not tabs', () => {
    const { html, labels } = renderTabs({
      children: [
        'text',
        null,
        <p key="p">Paragraph</p>,
        <DocTab key="tab" label="fctl">
          Body
        </DocTab>,
      ],
    });

    expect(labels).toEqual(['fctl']);
    expect(html).not.toContain('Paragraph');
  });

  it('opens the first tab when no tab has the default label', () => {
    const { selected } = renderTabs({
      defaultTab: 'unknown',
      children: [
        <DocTab key="a" label="fctl">
          One
        </DocTab>,
        <DocTab key="b" label="curl">
          Two
        </DocTab>,
      ],
    });

    expect(selected).toEqual([true, false]);
  });
});
