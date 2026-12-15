import { render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { useDocumentTitle } from '../../../src/core/routing/use-document-title';

function TitledPage({ title }: { title: string }) {
  useDocumentTitle(title, 'Brand');
  return null;
}

describe('useDocumentTitle', () => {
  afterEach(() => {
    document.title = '';
  });

  it('puts the page title before the app name', () => {
    render(<TitledPage title="Reports" />);

    const title = document.title;

    expect(title).toBe('Reports — Brand');
  });

  it('updates the title when the page title changes', () => {
    const { rerender } = render(<TitledPage title="Reports" />);

    rerender(<TitledPage title="Posiciones" />);

    expect(document.title).toBe('Posiciones — Brand');
  });
});
