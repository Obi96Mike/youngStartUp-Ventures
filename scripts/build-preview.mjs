import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { publicRoutes } from '../astro-source/src/data/routes.ts';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=relative=>readFile(path.join(root,relative),'utf8');
const [pageText,assetText,videoText,formSource,runtimeSource,hostingText]=await Promise.all([
  read('preview/pages.json'),read('preview/assets.json'),read('preview/videos.json'),read('preview/form-handler.mjs'),read('worker/runtime.mjs'),read('.openai/hosting.json')
]);
const pages=JSON.parse(pageText);
const assets={...JSON.parse(assetText), ...JSON.parse(videoText)};
const hosting=JSON.parse(hostingText);
if (!hosting.project_id) throw new Error('Missing confirmed Site identity.');
if (!pages['/404/'] || publicRoutes.some(route => !pages[route])) throw new Error('The complete declared Astro page export is required.');
for (const source of [formSource,runtimeSource]) if (/^\s*import\s/m.test(source)) throw new Error('The Worker runtime must be self-contained.');
const unexport=source=>source.replace(/^export\s+(?=(?:async\s+)?function\b|const\b|let\b|class\b)/gm,'');
const code=`// Private YSV review snapshot. Generated from tracked preview source.\nconst previewForms=(()=>{\n${unexport(formSource)}\nreturn {handlePreviewLead};\n})();\nconst pages=${JSON.stringify(pages)};\nconst assets=${JSON.stringify(assets)};\n${unexport(runtimeSource)}\nexport default createPreviewWorker(pages,assets,previewForms.handlePreviewLead);\n`;
await mkdir(path.join(root,'dist/server'),{recursive:true});
await mkdir(path.join(root,'dist/.openai'),{recursive:true});
await writeFile(path.join(root,'dist/server/index.js'),code);
await writeFile(path.join(root,'dist/.openai/hosting.json'),JSON.stringify(hosting,null,2)+'\n');
console.log(JSON.stringify({pages:Object.keys(pages).length,assets:Object.keys(assets).length,workerBytes:Buffer.byteLength(code),formMode:'validation-only'},null,2));
