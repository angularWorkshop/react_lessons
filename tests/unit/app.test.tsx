import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { render, screen } from '@testing-library/react';
import type { ComponentType } from 'react';
import * as React from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import ts from 'typescript';

import { App } from '../../src/App';

// Compiles src/components/ProfileCard.tsx in memory with isOnline switched to false
// and returns the resulting component. The file on disk is not touched.
function loadOfflineProfileCard(source: string): ComponentType | null {
  const isOnlineDeclaration = /\b((?:const|let)\s+isOnline(?:\s*:\s*boolean)?\s*=\s*)true\b/;

  if (!isOnlineDeclaration.test(source)) {
    return null;
  }

  const offlineSource = source.replace(isOnlineDeclaration, '$1false');
  const { outputText } = ts.transpileModule(offlineSource, {
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const modules: Record<string, unknown> = { react: React, 'react/jsx-runtime': jsxRuntime };
  const requireModule = (name: string): unknown => {
    if (!(name in modules)) {
      throw new Error(`ProfileCard.tsx imports ${name}; the offline check supports only react`);
    }

    return modules[name];
  };
  const moduleObject: { exports: Record<string, unknown> } = { exports: {} };

  new Function('require', 'module', 'exports', outputText)(
    requireModule,
    moduleObject,
    moduleObject.exports,
  );

  return (moduleObject.exports.ProfileCard as ComponentType | undefined) ?? null;
}

describe('Topic 2.2 runtime', () => {
  it('renders the profile heading and the card copy', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'Dynamic JSX profile' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ada Lovelace' })).toBeInTheDocument();
    expect(screen.getByText('Frontend engineer')).toBeInTheDocument();
  });

  it('renders a typed status label and a linked form field', () => {
    render(<App />);

    expect(screen.getByText('online')).toHaveStyle({ color: 'rgb(22, 163, 74)' });
    expect(screen.getByLabelText('Status note')).toHaveValue('Ready to review JSX output.');
  });
});

describe('Topic 2.2 source checks', () => {
  const profileCardSource = readFileSync(
    resolve(process.cwd(), 'src/components/ProfileCard.tsx'),
    'utf8',
  );
  const returnIndex = profileCardSource.lastIndexOf('return');
  const returnBlock = returnIndex === -1 ? '' : profileCardSource.slice(returnIndex);

  it('uses a typed CSSProperties object for the status style', () => {
    expect(profileCardSource).toMatch(/CSSProperties/);
    expect(profileCardSource).toMatch(
      /statusStyle\s*:\s*(React\.)?CSSProperties|satisfies\s+(React\.)?CSSProperties/,
    );
  });

  it('derives the status label and color from isOnline', () => {
    const OfflineProfileCard = loadOfflineProfileCard(profileCardSource);

    expect(OfflineProfileCard).not.toBeNull();
    render(OfflineProfileCard ? <OfflineProfileCard /> : <p />);

    const status = screen.getByText('offline');

    expect(screen.queryByText('online')).not.toBeInTheDocument();
    expect(status.style.color).not.toBe('');
    expect(status).not.toHaveStyle({ color: 'rgb(22, 163, 74)' });
  });

  it('keeps presentation strings out of the returned JSX', () => {
    expect(returnBlock).toContain('<article');
    expect(returnBlock).not.toMatch(/Ada Lovelace/);
    expect(returnBlock).not.toMatch(/Frontend engineer/);
    expect(returnBlock).not.toMatch(/online/);
  });
});
