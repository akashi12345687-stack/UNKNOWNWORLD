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
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const notes = releases.map(r=>'<article><b>Ver.'+r.version+'</b><div><h3>'+escape(r.title)+'</h3>'+
  r.notes.map(n=>'<p>'+escape(n)+'</p>').join('')+'</div></article>').join('');
const repo='https://github.com/akashi12345687-stack/UNKNOWNWORLD';
const run = process.env.GITHUB_RUN_ID;
const tested = process.argv.includes('--tested') && /^\d+$/.test(run) && /^[0-9a-f]{40}$/.test(process.env.GITHUB_SHA);
const url = tested ? repo+'/actions/runs/'+run : repo+'/actions/workflows/android.yml?query=branch%3Apreview';
const artifact = tested && /^\d+$/.test(process.env.UW_ARTIFACT_ID)
  ? url+'/artifacts/'+process.env.UW_ARTIFACT_ID : url+'#artifacts';
const screenshotArtifact = tested && /^\d+$/.test(process.env.UW_SCREENSHOT_ARTIFACT_ID)
  ? url+'/artifacts/'+process.env.UW_SCREENSHOT_ARTIFACT_ID : null;
const screenshotFiles = ['portal.png','exploration.png'];
const hasScreenshots = tested && screenshotFiles.every(n=>fs.existsSync('out/screenshots/'+n));
const screenshotSection = hasScreenshots
  ? '<div class="actual-screen"><h3>実際のゲーム画面</h3><a href="./screenshots/exploration.png"><img loading="lazy" src="./screenshots/exploration.png" alt="自動操作テスト中の探索画面"></a><p>Chromiumで撮影した開発版の画面です。Android実機ではありません。</p>'+
    (screenshotArtifact ? '<p><a href="'+screenshotArtifact+'">画面画像を取得 ↗</a></p>' : '')+'</div>' : '';
const html = fs.readFileSync('portal/index.html','utf8')
  .replaceAll('{{version}}',label).replaceAll('{{actions}}',url)
  .replace('{{artifact}}',artifact)
  .replace('{{result}}',tested ? 'テスト・APK検証 合格 · '+process.env.GITHUB_SHA.slice(0,7) : '実行履歴を確認')
  .replace('{{notes}}',()=>notes)
  .replace('{{screenshots}}',()=>screenshotSection);
// Only approved runtime files go to Pages. Never copy a checkout or a signing directory.
fs.rmSync('dist',{recursive:true,force:true});
for (const name of ['index.html','game.js','explore.css','explore.js',...files]) {
  const to = 'dist/play/'+name;
  fs.mkdirSync(require('node:path').dirname(to),{recursive:true});
  fs.copyFileSync('www/'+name,to);
}
if (hasScreenshots) {
  fs.mkdirSync('dist/screenshots',{recursive:true});
  for (const name of screenshotFiles) fs.copyFileSync('out/screenshots/'+name,'dist/screenshots/'+name);
}
fs.writeFileSync('dist/index.html',html);
console.log('Ver.'+label+' / 46 assets verified / dist/play/');
