const fs = require('node:fs');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const version = require('../package.json').version;
const releases = require('../releases.json');
const lock = require('../package-lock.json');
const label = version.replace(/\.0$/, '');
const write = process.argv.includes('--write');
assert.match(version, /^0\.[1-9]\d*\.0$/);
assert.equal(releases[0].version, label, 'Add the release notes first');
for (const [i, r] of releases.entries()) {
  assert.match(r.version, /^0\.[1-9]\d*$/);
  if (i) assert(Number(r.version.slice(2)) < Number(releases[i-1].version.slice(2)));
  assert(r.title && r.notes.length);
}
if (write) {
  lock.version = lock.packages[''].version = version;
  fs.writeFileSync('package-lock.json', JSON.stringify(lock,null,2)+'\n');
}
assert.equal(lock.version,version);
assert.equal(lock.packages[''].version,version);
for (const [file, pattern, count] of [
  ['www/index.html', /(?<=Ver\.)0\.\d+/g, 3],
  ['www/game.js', /(?<=const release13=')0\.\d+|(?<=h.textContent='Ver\.)0\.\d+(?= 統合更新';if\(h.nextElementSibling)/g, 2]
]) {
  const html = fs.readFileSync(file,'utf8');
  assert.equal(html.match(pattern)?.length,count,file);
  const updated = html.replace(pattern,label);
  if (write) fs.writeFileSync(file,updated);
  else assert(html===updated, 'Run npm run version:sync for '+file);
}
assert.equal(require('../capacitor.config.json').appId,'com.akashi.unknownworld');
const manifest = require('../asset-manifest.json');
const files = Object.keys(manifest);
assert.equal(files.filter(x=>/\.(webp|jpg)$/.test(x)).length,41);
assert.equal(files.filter(x=>x.endsWith('.mp3')).length,5);
assert.equal(files.length,46);
for (const file of files) {
  assert.match(file,/^assets\/(images|audio|music)\/[a-f0-9]+\.(mp3|jpg|webp)$/);
  const data = fs.readFileSync('www/'+file);
  assert.equal(data.length,manifest[file].bytes);
  assert.equal(crypto.createHash('sha256').update(data).digest('hex'),manifest[file].sha256,file);
}
const novelManifest = require('../novel-asset-manifest.json');
for (const [file, meta] of Object.entries(novelManifest)) {
  assert.match(file,/^assets\/novel\/(bg|cast)\/[a-z-]+\.webp$/);
  const data=fs.readFileSync('www/'+file);
  assert.equal(data.length,meta.bytes,file);
  assert.equal(crypto.createHash('sha256').update(data).digest('hex'),meta.sha256,file);
}
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const notes = releases.map(r=>'<article><b>Ver.'+r.version+'</b><div><h3>'+escape(r.title)+'</h3>'+
  r.notes.map(n=>'<p>'+escape(n)+'</p>').join('')+'</div></article>').join('');
const repo='https://github.com/akashi12345687-stack/UNKNOWNWORLD';
const run = process.env.GITHUB_RUN_ID;
const tested = process.argv.includes('--tested') && /^\d+$/.test(run) && /^[0-9a-f]{40}$/.test(process.env.GITHUB_SHA);
const url = tested ? repo+'/actions/runs/'+run : repo+'/actions/workflows/android.yml?query=branch%3Apreview';
const artifact = tested && /^[1-9]\d*$/.test(process.env.UW_ARTIFACT_ID)
  ? url+'/artifacts/'+process.env.UW_ARTIFACT_ID : null;
const html = fs.readFileSync('portal/index.html','utf8')
  .replaceAll('{{version}}',label).replaceAll('{{actions}}',url)
  .replace('{{update}}',artifact ? '<a href="'+artifact+'">更新用 APK の取得 ↗</a>' : '<span>更新用 APK は配布停止中</span>')
  .replace('{{result}}',tested ? '動作テスト合格 · '+process.env.GITHUB_SHA.slice(0,7) : '実行履歴を確認')
  .replace('{{notes}}',()=>notes);
// Only approved runtime files go to Pages. Never copy a checkout or a signing directory.
fs.rmSync('dist',{recursive:true,force:true});
for (const name of ['index.html','game.js','explore.css','explore.js','novel-stage.html','novel-prototype.html','novel-stage.css','novel-effects.css','novel-cast.css','novel-journal.css','novel-prototype.js','novel-stage-runtime.js','novel-cast.js','novel-music.js','novel-cinema.js','novel-cinema.css','novel-stage-cues.json',...files,...Object.keys(novelManifest)]) {
  const to = 'dist/play/'+name;
  fs.mkdirSync(require('node:path').dirname(to),{recursive:true});
  fs.copyFileSync('www/'+name,to);
}
fs.writeFileSync('dist/index.html',html);
console.log('Ver.'+label+' / legacy and novel assets verified / dist/play/');
