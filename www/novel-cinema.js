'use strict';
const uwCinema=(()=>{
 const root=document.querySelector('main'), bg=document.getElementById('uw-background'), layer=document.getElementById('uw-weather'), button=document.getElementById('voice-toggle');
 const synth=window.speechSynthesis; let enabled=false,last=null,weather='';
 const profiles={'ミオ':[1.18,.95],'主人公':[.85,.94],'たんかしー':[1.55,1.12],'ガルド':[.65,.83],'アルヴィン':[.78,.88],'セラ':[1.25,.91],'フィオナ':[1.08,1.02],'ノエル':[1.3,1.02],'リュカ':[.95,1.03],'イオ':[.92,.85],'バルク':[.72,1.03],'エミル':[1.1,1.08]};
 function speak(){if(!synth||!enabled||!last)return;synth.cancel();const [speaker,text]=last;const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';const [pitch,rate]=profiles[speaker]||[1,.9];u.pitch=pitch;u.rate=rate;const voices=synth.getVoices().filter(v=>v.lang.startsWith('ja'));if(voices.length)u.voice=voices[Object.keys(profiles).indexOf(speaker)>=0?Object.keys(profiles).indexOf(speaker)%voices.length:0];synth.speak(u);}
 if(button){button.disabled=!synth;button.onclick=()=>{enabled=!enabled;button.textContent=enabled?'音声 ON':'音声 OFF';button.setAttribute('aria-pressed',String(enabled));if(enabled)speak();else synth.cancel();};}
 function particles(kind){if(!layer||kind===weather)return;weather=kind;layer.replaceChildren();layer.dataset.kind=kind;for(let i=0;i<24;i++){const e=document.createElement('i');e.style.setProperty('--x',((i*37)%100)+'%');e.style.setProperty('--delay',-(i%9)*.7+'s');e.style.setProperty('--duration',(4+i%6)+'s');layer.append(e);}}
 function scene(id,speaker,text){last=[speaker,text];const region=id.split('_')[0];const themes={valley:'valley',lake:'lake',marsh:'marsh',mine:'mine',snow:'snow'};const kinds={valley:'wind',lake:'light',marsh:'rain',mine:'light',snow:'snow'};const kind=kinds[region]||root.dataset.weather||'light';particles(kind);root.dataset.region=themes[region]||'village';if(typeof uwMusic!=='undefined'&&themes[region])uwMusic.cue(themes[region]);if(bg){const path='assets/novel/bg/'+(themes[region]||'village')+'.webp';if(bg.dataset.request!==path){bg.dataset.request=path;const probe=new Image();probe.onload=()=>{if(bg.dataset.request===path)bg.src=path;};probe.onerror=()=>{if(bg.dataset.request===path)bg.src='assets/novel/bg/village.webp';};probe.src=path;}}speak();}
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&synth)synth.cancel();});
 return {scene};
})();
