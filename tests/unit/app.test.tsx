import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { render, screen, within } from '@testing-library/react';
import type { ComponentType } from 'react';

import { App } from '../../src/App';

// Loads whatever component files exist, so the test file still runs before they are created.
const componentModules = import.meta.glob<Record<string, unknown>>(
  '../../src/components/*.tsx',
  { eager: true },
);

function getComponentExport(name: string): unknown {
  return componentModules[`../../src/components/${name}.tsx`]?.[name];
}

describe('Topic 3.1 runtime', () => {
  it('renders the UI kit exercise shell', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'UI kit components' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Jordan Lee' })).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  it('renders the call-to-action buttons', () => {
    render(<App />);

    expect(screen.getByRole('button', { name: 'Message' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Follow' })).toBeInTheDocument();
  });

  it('keeps the starter classes on the card parts', () => {
    render(<App />);

    expect(screen.getByRole('button', { name: 'Message' })).toHaveClass(
      'button',
      'button--primary',
    );
    expect(screen.getByRole('button', { name: 'Follow' })).toHaveClass(
      'button',
      'button--secondary',
    );
    expect(screen.getByText('Active')).toHaveClass('badge', 'badge--active');
    expect(screen.getByRole('img', { name: 'Jordan Lee avatar' })).toHaveClass('avatar-image');
    expect(screen.getByLabelText('User card preview')).toHaveClass('user-card');
  });
});

describe('Topic 3.1 source checks', () => {
  const componentsDir = resolve(process.cwd(), 'src/components');
  const appSource = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8');

  it('keeps each UI kit primitive in its own file', () => {
    expect(existsSync(resolve(componentsDir, 'Button.tsx'))).toBe(true);
    expect(existsSync(resolve(componentsDir, 'Badge.tsx'))).toBe(true);
    expect(existsSync(resolve(componentsDir, 'Avatar.tsx'))).toBe(true);
    expect(existsSync(resolve(componentsDir, 'Card.tsx'))).toBe(true);
    expect(existsSync(resolve(componentsDir, 'UserCard.tsx'))).toBe(true);
  });

  it('exports each component by name from its own file', () => {
    for (const name of ['Button', 'Badge', 'Avatar', 'Card', 'UserCard']) {
      expect(getComponentExport(name), `src/components/${name}.tsx exports ${name}`).toBeTypeOf(
        'function',
      );
    }
  });

  it('renders the whole card from UserCard without props', () => {
    const UserCard = getComponentExport('UserCard') as ComponentType | undefined;

    expect(UserCard).toBeTypeOf('function');
    render(UserCard ? <UserCard /> : <p />);

    const card = screen.getByLabelText('User card preview');

    expect(card).toHaveClass('user-card');
    expect(within(card).getByRole('heading', { name: 'Jordan Lee' })).toBeInTheDocument();
    expect(within(card).getByText('Active')).toHaveClass('badge', 'badge--active');
    expect(within(card).getByRole('img', { name: 'Jordan Lee avatar' })).toHaveClass(
      'avatar-image',
    );
    expect(within(card).getByRole('button', { name: 'Message' })).toHaveClass(
      'button',
      'button--primary',
    );
    expect(within(card).getByRole('button', { name: 'Follow' })).toHaveClass(
      'button',
      'button--secondary',
    );
  });

  it('builds UserCard from the primitives', () => {
    const userCardPath = resolve(componentsDir, 'UserCard.tsx');
    const userCardSource = existsSync(userCardPath) ? readFileSync(userCardPath, 'utf8') : '';

    expect(userCardSource).toMatch(/<Card[\s>]/);
    expect(userCardSource).toMatch(/<Avatar[\s/]/);
    expect(userCardSource).toMatch(/<Badge[\s/]/);
    expect(userCardSource).toMatch(/<Button[\s/]/);
  });

  it('renders the page through UserCard composition', () => {
    expect(appSource).toMatch(/import\s+\{\s*UserCard\s*\}\s+from\s+'\.\/components\/UserCard'/);
    expect(appSource).toMatch(/<UserCard\s*\/>/);
  });
});
