import { spawn, spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(project);
const major = Number(process.versions.node.split('.')[0]);
if (major < 24) {
  console.error(`Node.js 24 or newer is required. This computer has ${process.version}.\nInstall a supported version from https://nodejs.org/en/download`);
  process.exit(1);
}

const url = 'http://127.0.0.1:4321/';
async function identifyServer() {
  try {
    const response = await fetch(new URL('api/health/', url), { signal: AbortSignal.timeout(1500) });
    if (!response.ok) return false;
    const result = await response.json();
    return result.application === 'ysv-website' && result.status === 'ok';
  } catch { return false; }
}

function openBrowser() {
  console.log(`\nYour local website: ${url}\n`);
  const command = process.platform === 'darwin' ? ['open', [url]] : process.platform === 'win32' ? ['cmd', ['/c', 'start', '', url]] : ['xdg-open', [url]];
  const browser = spawn(command[0], command[1], { detached:true, stdio:'ignore' });
  browser.on('error', () => console.log('Open the local website address above in your browser.'));
  browser.unref();
}

if (await identifyServer()) {
  console.error('A YSV website is already running on port 4321. To ensure you start this downloaded folder, stop the existing process with Control+C in its Terminal window, then run this launcher again.');
  process.exit(1);
}

if (!existsSync(path.join(project, 'node_modules/astro/package.json'))) {
  console.log('\nInstalling the project dependencies from package-lock.json. This requires an internet connection.\n');
  const installCommand = process.platform === 'win32' ? 'cmd.exe' : 'npm';
  const installArgs = process.platform === 'win32' ? ['/d','/s','/c','npm ci --no-fund'] : ['ci','--no-fund'];
  const install = spawnSync(installCommand, installArgs, { cwd:project, stdio:'inherit', env:{...process.env, ASTRO_TELEMETRY_DISABLED:'1'} });
  if (install.error || install.status !== 0) {
    console.error('\nDependency installation did not complete. Check the output above, your connection and Node version, then run the launcher again.');
    process.exit(install.status || 1);
  }
}

const astroPackage = JSON.parse(readFileSync(path.join(project,'node_modules/astro/package.json'),'utf8'));
const astroBin = path.resolve(project,'node_modules/astro',typeof astroPackage.bin === 'string' ? astroPackage.bin : astroPackage.bin.astro);
console.log('\nStarting youngStartup Ventures on this computer only. Press Control+C in this window to stop.\n');
const server = spawn(process.execPath, [astroBin,'dev','--ignore-lock','--host','127.0.0.1','--port','4321'], { cwd:project, stdio:'inherit', env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'} });
let attempts = 0;
let checking = false;
const ready = setInterval(async () => {
  if (checking) return;
  checking = true;
  attempts++;
  if (await identifyServer()) { clearInterval(ready); openBrowser(); }
  else if (attempts >= 30) { clearInterval(ready); console.log('\nThe server has not confirmed readiness yet. Check its messages above.'); }
  checking = false;
},1000);
ready.unref();
server.on('error', error => { console.error(error.message); process.exitCode=1; clearInterval(ready); });
server.on('exit', code => { clearInterval(ready); process.exit(code || 0); });
for (const signal of ['SIGINT','SIGTERM']) process.on(signal, () => { clearInterval(ready); server.kill(signal); });
