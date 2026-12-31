const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const hash = b => crypto.createHash('sha256').update(b).digest('hex');
const phase = process.argv[2];
if (!['before','after'].includes(phase)) throw Error('Invalid phase');
const pairs = [];
function scan(dir) {
  for (const e of fs.readdirSync(dir,{withFileTypes:true})) {
    const p = path.join(dir,e.name);
    if(e.isDirectory() && e.name !== 'historik') scan(p);
    else if(e.name === '_index.md') {
      const t=fs.readFileSync(p,'utf8');
      const m=t.match(/Rapportversion\s+v?(\d+\.\d+)/i);
      if(!m) continue;
      const archive=path.join(dir,'historik','v'+m[1]+'.md');
      if(!fs.existsSync(archive)) throw Error('Missing version archive: '+archive);
      pairs.push([p,archive]);
    }
  }
}
scan('content');
for(const [p,a] of pairs) {
  if(phase==='after') fs.copyFileSync(p,a);
  const normalized = b => phase === 'before' ? b.toString('utf8').replace(/<!-- PDF-ARKIV-START -->[\s\S]*?<!-- PDF-ARKIV-SLUT -->/g, '').replace(/^---\r?\n[\s\S]*?\r?\n---(?=\r?\n|$)/, front => front.replace(/^title:.*$/m, 'title:')).trim() : b;
  if(hash(normalized(fs.readFileSync(p)))!==hash(normalized(fs.readFileSync(a)))) throw Error('Version mismatch: '+p+' '+a);
  console.log('Identical:',p,a);
}
if(phase==='after') {
  const dir='static/kallor';
  for(const name of fs.readdirSync(dir).filter(n=>n.endsWith('.json'))) {
    const m=JSON.parse(fs.readFileSync(path.join(dir,name),'utf8'));
    if(m.status!=='saved') continue;
    const pdf=fs.readFileSync(path.join(dir,m.id+'.pdf'));
    if(pdf.subarray(0,5).toString()!=='%PDF-' || hash(pdf)!==m.sha256) throw Error('Invalid PDF: '+m.id);
  }
}
