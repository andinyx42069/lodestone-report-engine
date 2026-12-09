import { readFileSync,writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { root,sourceFiles } from './source-files.mjs';

const files={};
for(const file of sourceFiles())if(file.name!=='SOURCE-MANIFEST.json'){
  const bytes=readFileSync(file.path);files[file.name]={bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')};
}
writeFileSync(join(root,'SOURCE-MANIFEST.json'),JSON.stringify({formatVersion:1,engineVersion:'0.1.13',scope:'engine-and-pdf-reader-only',privateGitHistoryIncluded:false,files},null,2)+'\n');
console.log(JSON.stringify({prepared:true,sourceFiles:Object.keys(files).length}));
