import { copyFile, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

// Next's segment exporter can retain Windows separators in the generated
// filename. The client requests the same segment with dots on every platform.
const root = path.resolve('out');
const files = await readdir(root, { recursive: true, withFileTypes: true });
let copied = 0;

for (const file of files) {
  if (!file.isFile() || !file.name.endsWith('.txt')) continue;
  const source = path.join(file.parentPath, file.name);
  const parts = path.relative(root, source).split(path.sep);
  const segmentStart = parts.findIndex(part => part.startsWith('__next.'));
  if (segmentStart < 0 || segmentStart === parts.length - 1) continue;

  const destination = path.join(root, ...parts.slice(0, segmentStart), parts.slice(segmentStart).join('.'));
  try {
    const existing = await readFile(destination);
    const original = await readFile(source);
    if (!existing.equals(original)) throw new Error(`Conflicting segment payload ${destination}`);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await copyFile(source, destination);
    copied += 1;
  }
}

console.log(`Static export segment filenames verified. ${copied} Windows aliases added.`);
