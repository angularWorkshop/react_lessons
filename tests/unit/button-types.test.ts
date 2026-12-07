// @vitest-environment node
import { resolve } from 'node:path';

import ts from 'typescript';

// Each probe is a tiny .tsx file that uses Button. The TypeScript compiler checks
// all probes against the real src/components/Button.tsx, without touching the disk.
const PROBES = {
  nativeButton: '<Button label="Save" />',
  submitButton: '<Button as="button" label="Send" type="submit" />',
  link: '<Button as="a" label="Docs" href="https://example.com" />',
  badge: '<Button as="div" label="Draft" />',
  linkWithoutHref: '<Button as="a" label="Docs" />',
  linkWithType: '<Button as="a" label="Docs" href="https://example.com" type="submit" />',
  buttonWithHref: '<Button as="button" label="Send" href="https://example.com" />',
  badgeWithHref: '<Button as="div" label="Draft" href="https://example.com" />',
  badgeWithType: '<Button as="div" label="Draft" type="button" />',
} as const;

type ProbeName = keyof typeof PROBES;

function toPosix(path: string): string {
  return path.replace(/\\/g, '/');
}

function collectProbeErrors(): Record<ProbeName, string[]> {
  const root = process.cwd();
  const configPath = resolve(root, 'tsconfig.app.json');
  const parsed = ts.getParsedCommandLineOfConfigFile(
    configPath,
    {},
    {
      ...ts.sys,
      onUnRecoverableConfigFileDiagnostic: () => undefined,
    },
  );
  const options: ts.CompilerOptions = { ...parsed?.options, types: [], noEmit: true };

  const probeFiles = new Map<string, ProbeName>();
  const probeSources = new Map<string, string>();

  for (const name of Object.keys(PROBES) as ProbeName[]) {
    const fileName = toPosix(resolve(root, `src/__probe_${name}.tsx`));
    probeFiles.set(fileName, name);
    probeSources.set(
      fileName,
      `import { Button } from './components/Button';\n\nexport const probe = ${PROBES[name]};\n`,
    );
  }

  const host = ts.createCompilerHost(options);
  const readFile = host.readFile.bind(host);
  const fileExists = host.fileExists.bind(host);
  const getSourceFile = host.getSourceFile.bind(host);

  host.readFile = (fileName) => probeSources.get(toPosix(fileName)) ?? readFile(fileName);
  host.fileExists = (fileName) => probeSources.has(toPosix(fileName)) || fileExists(fileName);
  host.getSourceFile = (fileName, languageVersion, onError, shouldCreate) => {
    const probeSource = probeSources.get(toPosix(fileName));

    return probeSource === undefined
      ? getSourceFile(fileName, languageVersion, onError, shouldCreate)
      : ts.createSourceFile(fileName, probeSource, languageVersion, true, ts.ScriptKind.TSX);
  };

  const program = ts.createProgram([...probeFiles.keys()], options, host);
  const result = {} as Record<ProbeName, string[]>;

  for (const [fileName, name] of probeFiles) {
    const sourceFile = program.getSourceFile(fileName);
    result[name] = sourceFile
      ? [
          ...program.getSemanticDiagnostics(sourceFile),
          ...program.getSyntacticDiagnostics(sourceFile),
        ].map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'))
      : ['probe file was not compiled'];
  }

  return result;
}

describe('Topic 5.2 Button prop types', () => {
  let errors: Record<ProbeName, string[]>;

  beforeAll(() => {
    errors = collectProbeErrors();
  }, 60_000);

  it('accepts the valid forms of Button', () => {
    expect(errors.nativeButton).toEqual([]);
    expect(errors.submitButton).toEqual([]);
    expect(errors.link).toEqual([]);
    expect(errors.badge).toEqual([]);
  });

  it('requires href for as="a" and forbids type there', () => {
    expect(errors.linkWithoutHref).not.toEqual([]);
    expect(errors.linkWithType).not.toEqual([]);
  });

  it('forbids href on the button form', () => {
    expect(errors.buttonWithHref).not.toEqual([]);
  });

  it('forbids href and type on the div form', () => {
    expect(errors.badgeWithHref).not.toEqual([]);
    expect(errors.badgeWithType).not.toEqual([]);
  });
});
