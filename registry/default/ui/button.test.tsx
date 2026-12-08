import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { Button, type TButtonProps } from './button';

function classesOf(props: TButtonProps) {
  const html = renderToStaticMarkup(<Button {...props}>Label</Button>);
  const className = /class="([^"]*)"/.exec(html)?.[1] ?? '';

  return className.split(' ');
}

describe('Button font', () => {
  it('keeps the mono face in a medium weight and the uppercase by default', () => {
    expect(classesOf({})).toEqual(
      expect.arrayContaining(['font-mono', 'font-medium', 'uppercase'])
    );
  });

  it('sets the sans face in a medium weight and the case of the label with font="sans"', () => {
    const classes = classesOf({ font: 'sans' });

    expect(classes).toEqual(
      expect.arrayContaining(['font-sans', 'font-medium', 'normal-case'])
    );
    expect(classes).not.toContain('font-mono');
    expect(classes).not.toContain('uppercase');
  });

  it('keeps the case of the label with font="sans" and caseSensitive={false}', () => {
    const classes = classesOf({ font: 'sans', caseSensitive: false });

    expect(classes).toContain('normal-case');
    expect(classes).not.toContain('uppercase');
  });
});

describe('Button variant="field"', () => {
  it.each([
    ['without caseSensitive', {}],
    ['with caseSensitive={false}', { caseSensitive: false }],
    ['with font="mono"', { font: 'mono' as const }],
  ])('keeps the sans face and the case of the value %s', (_, props) => {
    const classes = classesOf({ variant: 'field', ...props });

    expect(classes).toEqual(
      expect.arrayContaining([
        'font-sans',
        'font-normal',
        'normal-case',
        'justify-between',
      ])
    );
    expect(classes).not.toContain('uppercase');
    expect(classes).not.toContain('font-mono');
    expect(classes).not.toContain('font-medium');
    expect(classes).not.toContain('justify-center');
  });
});

describe('Button size="inline"', () => {
  it('removes the height and the padding', () => {
    const classes = classesOf({ variant: 'link', size: 'inline' });

    expect(classes).toEqual(expect.arrayContaining(['h-auto', 'p-0']));
    expect(classes).not.toContain('h-8');
    expect(classes).not.toContain('px-4');
  });
});
