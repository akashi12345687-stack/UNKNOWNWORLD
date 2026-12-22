const fs=require('node:fs'),assert=require('node:assert/strict');
const config=require('../capacitor.config.json');
assert.equal(config.appId,'com.akashi.unknownworld');
assert.equal(config.server.appStartPath,'/novel-stage.html');
for(const file of ['novel-stage.html','index.html','novel-cinema.js','novel-cinema.css',...Object.keys(require('../novel-asset-manifest.json'))])assert.deepEqual(fs.readFileSync('dist/play/'+file),fs.readFileSync('www/'+file),file);
assert.match(fs.readFileSync('www/game.js','utf8'),/const key='unknown-world-v01'/);
assert.match(fs.readFileSync('www/novel-prototype.js','utf8'),/const key='uw.novel.prototype.v1'/);
console.log('App identity, entry point, save namespaces and packaged assets OK');
