import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { fireEvent, render, screen, within } from '@testing-library/react';

import { App } from '../../src/App';

describe('Topic 6.2 runtime', () => {
  it('renders the typed form shell', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Typed form state' })).toBeInTheDocument();
    expect(screen.getByLabelText('Full name')).toHaveValue('Mila Fox');
    expect(screen.getByRole('combobox', { name: 'Track' })).toHaveValue('Frontend');
  });

  it('updates the live summary when text fields change', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Full name'), {
      target: { value: 'Alex Turner' },
    });
    fireEvent.change(screen.getByLabelText('City'), {
      target: { value: 'Warsaw' },
    });

    expect(screen.getByText('Alex Turner')).toBeInTheDocument();
    expect(screen.getByText('Warsaw')).toBeInTheDocument();
  });

  it('updates the track with the select control', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Track'), {
      target: { value: 'Design' },
    });

    expect(screen.getByRole('combobox', { name: 'Track' })).toHaveValue('Design');
    expect(within(screen.getByLabelText('Live summary')).getByText('Design')).toBeInTheDocument();
  });
});

describe('Topic 6.2 source checks', () => {
  const appSource = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8');

  it('types the form state explicitly', () => {
    expect(appSource).toMatch(/useState<FormState>\(/);
  });

  it('uses one shared change handler for input and select fields', () => {
    const handlers = [...appSource.matchAll(/onChange=\{(\w+)\}/g)].map((match) => match[1]);

    expect(handlers).toHaveLength(4);
    expect(new Set(handlers).size).toBe(1);
    expect(appSource).toMatch(
      /ChangeEvent<\s*(HTMLInputElement\s*\|\s*HTMLSelectElement|HTMLSelectElement\s*\|\s*HTMLInputElement)\s*>/,
    );
  });

  it('updates fields through computed property names', () => {
    expect(appSource).toMatch(/\[\s*\w+\s*\]\s*:/);
  });
});
