'use strict';
const uwCast=(()=>{
 const base='assets/novel/cast/';
 const emotions=new Set(['neutral','smile','surprise','thinking','sad','resolve']);
 const names={hero:'主人公',beetle:'たんかしー',mio:'ミオ'};
 const requested=new WeakMap();
 function show(img,path,fallback){if(requested.get(img)===path)return;requested.set(img,path);img.hidden=true;const load=(src,backup)=>{const probe=new Image();probe.onload=()=>{if(requested.get(img)!==path)return;img.src=src;img.hidden=false;};probe.onerror=()=>{if(requested.get(img)!==path)return;if(backup)load(backup,null);};probe.src=src;};load(path,fallback);}
 function cue(id,speaker,emotion){for(const [key,name] of Object.entries(names)){const img=document.getElementById('cast-'+key);if(!img)continue;img.classList.toggle('speaking',speaker===name);img.classList.toggle('listening',!!speaker&&speaker!==name);const e=key==='mio'&&emotions.has(emotion)?emotion:'neutral';show(img,base+key+'-'+e+'.webp',e==='neutral'?null:base+key+'-neutral.webp');}const face=document.getElementById('cast-face');if(face){if(speaker==='ミオ'){const e=emotions.has(emotion)?emotion:'neutral';show(face,base+'mio-face-'+e+'.webp',e==='neutral'?null:base+'mio-face-neutral.webp');}else{requested.delete(face);face.hidden=true;}}}
 return {cue};
})();
