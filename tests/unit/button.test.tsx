import type { ComponentType } from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import { Button } from '../../src/components/Button';

// Props go through a loose type so this file compiles before Button accepts native attributes.
const LooseButton = Button as unknown as ComponentType<Record<string, unknown>>;

describe('Topic 4.1 Button component', () => {
  it('forwards native attributes and event handlers to <button>', () => {
    const handleClick = vi.fn();

    render(
      <LooseButton
        label="Archive"
        variant="primary"
        size="md"
        title="Archive the project"
        data-testid="archive-button"
        onClick={handleClick}
      />,
    );

    const button = screen.getByRole('button', { name: 'Archive' });
    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(button).toHaveAttribute('title', 'Archive the project');
    expect(button).toHaveAttribute('data-testid', 'archive-button');
  });

  it('keeps variant and size classes when a className is passed', () => {
    render(<LooseButton label="Export" variant="danger" size="sm" className="toolbar-button" />);

    expect(screen.getByRole('button', { name: 'Export' })).toHaveClass(
      'button',
      'button--danger',
      'button--sm',
      'toolbar-button',
    );
  });

  it('uses type="button" by default and lets the caller override it', () => {
    render(
      <>
        <LooseButton label="Preview" variant="secondary" size="md" />
        <LooseButton label="Submit form" variant="primary" size="md" type="submit" />
      </>,
    );

    expect(screen.getByRole('button', { name: 'Preview' })).toHaveAttribute('type', 'button');
    expect(screen.getByRole('button', { name: 'Submit form' })).toHaveAttribute('type', 'submit');
  });
});
