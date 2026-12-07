// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

import { ESLint, type Linter } from 'eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import * as prettier from 'prettier';
import tseslint from 'typescript-eslint';

const root = process.cwd();

function severity(value: Linter.RuleEntry | undefined): number {
  const level = Array.isArray(value) ? value[0] : value;

  if (level === 'error' || level === 2) return 2;
  if (level === 'warn' || level === 1) return 1;
  return 0;
}

function listSourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(dir, entry.name);

    if (entry.isDirectory()) return listSourceFiles(fullPath);
    return /\.(tsx?|css)$/.test(entry.name) ? [fullPath] : [];
  });
}

describe('Topic 1.2 ESLint config', () => {
  it('enables the React hooks rules for TypeScript files', async () => {
    const eslint = new ESLint({ cwd: root });
    const config = (await eslint.calculateConfigForFile(
      resolve(root, 'src/App.tsx'),
    )) as Linter.Config;

    expect(severity(config.rules?.['react-hooks/rules-of-hooks'])).toBe(2);
    expect(
      severity(config.rules?.['react-hooks/exhaustive-deps']),
    ).toBeGreaterThan(0);
  }, 30_000);

  it('applies eslint-config-prettier after the other configs', async () => {
    const eslint = new ESLint({ cwd: root });
    const config = (await eslint.calculateConfigForFile(
      resolve(root, 'src/App.tsx'),
    )) as Linter.Config;

    expect(severity(config.rules?.['no-unexpected-multiline'])).toBe(0);
  }, 30_000);
});

describe('Topic 1.2 HookRulesDemo', () => {
  it('passes the recommended React hooks rules', async () => {
    const eslint = new ESLint({
      cwd: root,
      overrideConfigFile: true,
      overrideConfig: [
        {
          files: ['**/*.tsx'],
          languageOptions: { parser: tseslint.parser },
          plugins: { 'react-hooks': reactHooks as unknown as ESLint.Plugin },
          rules: reactHooks.configs.recommended.rules,
        },
      ],
    });
    const [result] = await eslint.lintFiles([
      'src/components/HookRulesDemo.tsx',
    ]);
    const messages = (result?.messages ?? []).map(
      (message) => `${message.ruleId ?? 'parser'}: ${message.message}`,
    );

    expect(messages).toEqual([]);
  }, 30_000);
});

describe('Topic 1.2 Prettier', () => {
  it('keeps every file in src formatted by Prettier', async () => {
    const unformatted: string[] = [];

    for (const file of listSourceFiles(resolve(root, 'src'))) {
      const options = await prettier.resolveConfig(file);
      const source = readFileSync(file, 'utf8');
      const formatted = await prettier.check(source, {
        ...options,
        filepath: file,
      });

      if (!formatted) unformatted.push(file.slice(root.length + 1));
    }

    expect(unformatted).toEqual([]);
  }, 30_000);
});
