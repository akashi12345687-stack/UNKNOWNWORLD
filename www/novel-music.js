'use strict';
const uwMusic=(()=>{
 const themes={valley:[62,67,69,74,72,69,67,64],lake:[65,69,72,74,72,69,67,65],marsh:[57,60,64,67,65,64,60,57],snow:[57,62,65,69,65,62,60,57],village:[62,65,67,69,67,65,62,60],gate:[62,64,65,69,67,64,62,57],road:[62,65,69,72,69,67,65,62],mine:[50,57,60,62,60,57,55,50]};
 let ctx=null,bus=null,clock=null,theme='village',index=0,enabled=false;
 function note(m,t,d,v,type){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=440*Math.pow(2,(m-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.035);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.02);o.onended=()=>{o.disconnect();g.disconnect()};}
 function tick(){if(!enabled||ctx.state!=='running')return;const t=ctx.currentTime+.03,m=themes[theme][index%8];note(m,t,.48,.09,theme==='mine'?'triangle':'sine');if(theme==='mine'&&index%2===0)note(74,t,.12,.018,'sine');if(index%4===0)note(theme==='gate'?45:50,t,1.1,.035,'triangle');index++;}
 function cue(location){if(themes[location]&&theme!==location){theme=location;index=0;}}
 async function toggle(){const b=document.getElementById('music-toggle');if(enabled){enabled=false;clearInterval(clock);clock=null;bus.gain.setTargetAtTime(0,ctx.currentTime,.04);b.textContent='音楽 OFF';b.setAttribute('aria-pressed','false');return;}try{const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error('unsupported');if(!ctx){ctx=new C();bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination);}await ctx.resume();enabled=true;bus.gain.setTargetAtTime(.7,ctx.currentTime,.04);tick();clock=setInterval(tick,560);b.textContent='音楽 ON';b.setAttribute('aria-pressed','true');}catch{b.textContent='音楽利用不可';}}
 document.getElementById('music-toggle')?.addEventListener('click',toggle);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&enabled)toggle();});
 return {cue};
})();
