import assert from 'node:assert/strict';
import { readFileSync,mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { root } from './source-files.mjs';

const dest=join(root,'.verification/fresh-pack');mkdirSync(dest,{recursive:true});
const npm=process.platform==='win32'?'npm.cmd':'npm',packed=spawnSync(npm,['pack','--json','--pack-destination',dest],{cwd:join(root,'packages/report-engine'),encoding:'utf8',shell:process.platform==='win32'});
assert.equal(packed.status,0,'Fresh engine npm pack failed.');const[entry]=JSON.parse(packed.stdout);
const fresh=readFileSync(join(dest,entry.filename)),accepted=readFileSync(join(root,'releases/report-engine/andinyx42069-report-engine-0.1.13.tgz'));
assert.equal(entry.version,'0.1.13');assert.equal(entry.entryCount,55);assert.deepEqual(fresh,accepted,'Fresh engine package differs from the immutable recovery archive.');
console.log(JSON.stringify({packageExact:true,bytes:fresh.length,sha256:createHash('sha256').update(fresh).digest('hex'),members:entry.entryCount}));
