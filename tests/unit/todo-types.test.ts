// @vitest-environment node
import { resolve } from 'node:path';

import ts from 'typescript';

// Each probe is a tiny .ts file that uses the types from src/types/todo.ts.
// The TypeScript compiler checks them in memory, without touching the disk.
const PROBES = {
  validPriorities: "const values: Priority[] = ['low', 'medium', 'high'];",
  validFilters: "const values: Filter[] = ['all', 'active', 'completed'];",
  unknownPriority: "const value: Priority = 'urgent';",
  unknownFilter: "const value: Filter = 'archived';",
} as const;

type ProbeName = keyof typeof PROBES;

function toPosix(path: string): string {
  return path.replace(/\\/g, '/');
}

function collectProbeErrors(): Record<ProbeName, string[]> {
  const root = process.cwd();
  const parsed = ts.getParsedCommandLineOfConfigFile(
    resolve(root, 'tsconfig.app.json'),
    {},
    { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => undefined },
  );
  const options: ts.CompilerOptions = { ...parsed?.options, types: [], noEmit: true };
  const probeSources = new Map<string, string>();
  const probeNames = new Map<string, ProbeName>();

  for (const name of Object.keys(PROBES) as ProbeName[]) {
    const fileName = toPosix(resolve(root, `src/__probe_${name}.ts`));
    probeNames.set(fileName, name);
    probeSources.set(
      fileName,
      `import type { Filter, Priority } from './types/todo';\n\nexport ${PROBES[name]}\n`,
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
      : ts.createSourceFile(fileName, probeSource, languageVersion, true, ts.ScriptKind.TS);
  };

  const program = ts.createProgram([...probeNames.keys()], options, host);
  const result = {} as Record<ProbeName, string[]>;

  for (const [fileName, name] of probeNames) {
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

describe('Todo App types', () => {
  let errors: Record<ProbeName, string[]>;

  beforeAll(() => {
    errors = collectProbeErrors();
  }, 60_000);

  it('accepts the known priorities and filters', () => {
    expect(errors.validPriorities).toEqual([]);
    expect(errors.validFilters).toEqual([]);
  });

  it('rejects a priority outside the Priority union', () => {
    expect(errors.unknownPriority).not.toEqual([]);
  });

  it('rejects a filter outside the Filter union', () => {
    expect(errors.unknownFilter).not.toEqual([]);
  });
});
