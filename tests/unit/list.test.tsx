import type { ComponentType, ReactNode } from 'react';

import { render, screen } from '@testing-library/react';

import { List } from '../../src/components/List';

// Props go through a loose type so this file compiles before List becomes generic.
const LooseList = List as unknown as ComponentType<Record<string, unknown>>;

function collectKeyWarnings(run: () => void): string[] {
  const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);

  try {
    run();
    return errorSpy.mock.calls
      .map((call) => call.map(String).join(' '))
      .filter((message) => message.includes('key'));
  } finally {
    errorSpy.mockRestore();
  }
}

describe('Topic 5.1 List component', () => {
  it('takes keys from keyExtractor', () => {
    const books = [
      { isbn: '978-0', title: 'Refactoring' },
      { isbn: '978-1', title: 'Clean Code' },
    ];
    const keyExtractor = vi.fn((book: { isbn: string }) => book.isbn);

    const warnings = collectKeyWarnings(() => {
      render(
        <LooseList
          items={books}
          keyExtractor={keyExtractor}
          renderItem={(book: { title: string }): ReactNode => <em>{book.title}</em>}
        />,
      );
    });

    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Refactoring',
      'Clean Code',
    ]);
    expect(keyExtractor).toHaveBeenCalledWith(books[0]);
    expect(warnings).toEqual([]);
  });

  it('renders a list of strings without keyExtractor and without key warnings', () => {
    const warnings = collectKeyWarnings(() => {
      render(
        <LooseList
          items={['react', 'vue', 'svelte']}
          renderItem={(tag: string): ReactNode => <code>#{tag}</code>}
        />,
      );
    });

    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      '#react',
      '#vue',
      '#svelte',
    ]);
    expect(warnings).toEqual([]);
  });
});
