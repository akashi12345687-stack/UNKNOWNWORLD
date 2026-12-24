const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('www/novel-prototype.js','utf8');
const scenes=vm.runInNewContext(src.split("const key=")[0]+'scenes');
const seen=new Set();let routes=0;
function walk(id,path){
 assert(scenes[id]&&!path.includes(id),id);seen.add(id);
 const s=scenes[id],edges=s.choices?.map(x=>x[1])??(s.next?[s.next]:[]);
 if(!edges.length){assert.equal(id,'snow_end');routes++;}
 for(const edge of edges)walk(edge,[...path,id]);
}
walk('start',[]);assert.equal(seen.size,77);assert.equal(routes,64);
console.log({scenes:seen.size,routes});
const elements = new Map();
function element() {
 return {children:[], replaceChildren(){this.children=[];}, append(child){this.children.push(child);},
   setAttribute(name,value){this[name]=value;}, showModal(){this.open=true;}, close(){this.open=false;}, focus(){}};
}
const storage=new Map([['unknown-world-v01','{"xp":12}']]);
const document={
 createElement:element,
 querySelector:()=>({dataset:{}}),
 getElementById(id){
  if(!elements.has(id))elements.set(id,element());
  return elements.get(id);
 }
};
const context=vm.createContext({document,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
 matchMedia:()=>({matches:true}),setInterval,clearInterval});
vm.runInContext(fs.readFileSync('www/novel-stage-runtime.js','utf8')+src,context);
const old=JSON.stringify({id:'mine_end',history:['start'],diary:[]});
storage.set('uw.novel.prototype.v1',old);
const el=document.getElementById;
el('load').onclick();el('next').onclick();
assert.match(el('chapter').textContent,/第五章/);
assert.equal(el('stage-progress').value,1);
for(let i=0;i<5;i++)el('next').onclick();
assert.equal(el('choices').children.length,2);
el('choices').children[0].onclick();
for(let i=0;i<2;i++)el('next').onclick();
el('diary').onclick();assert.match(el('journal-title').textContent,/灯の家/);
el('people').onclick();assert.match(el('people-name').textContent,/アルヴィン/);
el('save-transfer-open').onclick();
const snapshot=el('save-transfer-text').value;
assert.equal(JSON.parse(snapshot).id,'snow_end');
el('save-transfer-text').value='invalid';
el('save-transfer-load').onclick();
assert.match(el('save-transfer-status').textContent,/有効/);
assert.equal(storage.get('uw.novel.prototype.v1'),old);
el('save-transfer-text').value=snapshot;
el('save-transfer-load').onclick();el('save').onclick();
assert.equal(storage.get('uw.novel.prototype.v1'),snapshot);
assert.equal(storage.get('unknown-world-v01'),'{"xp":12}');
console.log('Verified legacy novel save, chapter transition, choice, journal, cast and backup');

const beforeNotes = storage.get('uw.novel.prototype.v1');
el('knowledge').onclick();
assert.match(el('field-content').children[0]?.textContent ?? el('field-content').textContent, /守護晶|旅を進める/);
el('field-close').onclick();
vm.runInContext("state.history.push('lake_end', 'lake_reply', 'snow_repairreply')", context);
el('revisit').onclick();
assert.equal(el('field-content').children.length, 6);
assert(el('field-content').children.some(e=>/ミナ/.test(e.textContent)));
el('field-close').onclick();
el('knowledge').onclick();
assert(el('field-content').children.some(e=>e.textContent==='水を分ける浅い溝'));
assert.equal(storage.get('uw.novel.prototype.v1'), beforeNotes);
console.log('Verified discovery gating, revisit entries and unchanged stored save');
