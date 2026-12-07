import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { fireEvent, render, screen } from '@testing-library/react';

import { App } from '../../src/App';

describe('Topic 4.2 runtime', () => {
  it('renders the card and modal preview', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'Children and typed callbacks' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Release checklist' })).toBeInTheDocument();
    expect(screen.getByLabelText('Preview modal')).toBeInTheDocument();
  });

  it('shows the optional footer and the close button', () => {
    render(<App />);

    expect(screen.getByText('Last updated 5 minutes ago')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });

  it('closes the modal when Close is clicked', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));

    expect(screen.queryByLabelText('Preview modal')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Release checklist' })).toBeInTheDocument();
  });
});

describe('Topic 4.2 source checks', () => {
  const cardSource = readFileSync(resolve(process.cwd(), 'src/components/Card.tsx'), 'utf8');
  const modalSource = readFileSync(resolve(process.cwd(), 'src/components/Modal.tsx'), 'utf8');

  it('types children and the optional footer as ReactNode', () => {
    expect(cardSource).toMatch(/children:\s*ReactNode/);
    expect(cardSource).toMatch(/footer\?:\s*ReactNode/);
  });

  it('types onClose as a callback and uses children in Modal', () => {
    expect(modalSource).toMatch(/onClose:\s*\(\)\s*=>\s*void/);
    expect(modalSource).toMatch(/children:\s*ReactNode/);
  });
});
