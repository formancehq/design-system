import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { Button, type TButtonProps } from './button';

function classesOf(props: TButtonProps) {
  const html = renderToStaticMarkup(<Button {...props}>Label</Button>);
  const className = /class="([^"]*)"/.exec(html)?.[1] ?? '';

  return className.split(' ');
}

describe('Button font', () => {
  it('sets the sans face in a medium weight and keeps the case of the label', () => {
    const classes = classesOf({});

    expect(classes).toEqual(
      expect.arrayContaining(['font-sans', 'font-medium'])
    );
    expect(classes).not.toContain('font-mono');
    expect(classes).not.toContain('uppercase');
  });
});

describe('Button variant="field"', () => {
  it('sets a normal weight and aligns the content to the edges', () => {
    const classes = classesOf({ variant: 'field' });

    expect(classes).toEqual(
      expect.arrayContaining(['font-sans', 'font-normal', 'justify-between'])
    );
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
