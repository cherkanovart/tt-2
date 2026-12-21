import { execFileSync } from 'node:child_process';
import process from 'node:process';
import { check, getFileInfo, resolveConfig } from 'prettier';

function readGit(...args) {
  return execFileSync('git', args, { encoding: 'utf8' });
}

const stagedPaths = readGit(
  'diff',
  '--cached',
  '--name-only',
  '--diff-filter=ACMR',
  '-z',
)
  .split('\0')
  .filter(Boolean);

const unformatted = [];

for (const path of stagedPaths) {
  const { ignored, inferredParser } = await getFileInfo(path, {
    ignorePath: ['.gitignore', '.prettierignore'],
  });
  if (ignored || !inferredParser) continue;

  const source = readGit('show', `:${path}`);
  const config = await resolveConfig(path, { editorconfig: true });
  if (!(await check(source, { ...config, filepath: path }))) {
    unformatted.push(path);
  }
}

if (unformatted.length) {
  process.stderr.write(
    [
      'Prettier found formatting issues in staged files.',
      ...unformatted,
      'Format those files with Prettier and stage them again.',
      '',
    ].join('\n'),
  );
  process.exitCode = 1;
}
