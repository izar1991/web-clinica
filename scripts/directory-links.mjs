import {readFile, writeFile, readdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

export default {name:'villaquet-directory-links',hooks:{
  'astro:build:done':async({dir})=>{
    const folder=fileURLToPath(dir);
    const files=(await readdir(folder,{recursive:true})).filter(f=>f.endsWith('index.html'));
    const paths=new Set(files.map(f=>'/'+f.slice(0,-10)));
    for(const f of files){
      const file=join(folder,f);
      const html=await readFile(file,'utf8');
      const normalized=html.replace(/(<a\b[^>]*?\shref="(?:https:\/\/www\.villaquet\.com)?)(\/[^"?#\s]*)(?=["?#])/g,
        (s,prefix,path)=>paths.has(path+'/')?prefix+path+'/':s);
      if(normalized!==html)await writeFile(file,normalized);
    }
  }
}};
