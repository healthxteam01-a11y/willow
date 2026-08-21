import { copyFile, mkdir, rm } from 'node:fs/promises';

await rm('.open-next', { recursive: true, force: true });
await mkdir('.open-next/assets', { recursive: true });
await copyFile('willow.html', '.open-next/assets/willow.html');
await copyFile('sites/worker.js', '.open-next/worker.js');

console.log('Sites bundle created in .open-next');
