'use strict';
const stageCues={"start":["village","neutral","light"],"square":["village","neutral","light"],"bread":["village","neutral","light"],"reply":["village","surprise","light"],"baker":["village","neutral","light"],"mio":["village","thinking","petals"],"beetle":["village","surprise","petals"],"laugh":["village","smile","petals"],"gate":["gate","neutral","wind"],"warning":["gate","resolve","wind"],"promise":["gate","thinking","wind"],"home":["gate","smile","wind"],"world":["gate","smile","wind"],"road":["road","neutral","wind"],"end":["road","smile","wind"]};
function applyStageCue(id,speaker){
 const root=document.querySelector('main'), cue=stageCues[id];
 if(!root||!cue)return;
 [root.dataset.location,root.dataset.emotion,root.dataset.weather]=cue;
 root.dataset.speaker=speaker;
 if(typeof uwCast!=="undefined")uwCast.cue(id,speaker,cue[1]);
 if(typeof uwMusic!== "undefined")uwMusic.cue(cue[0]);
 const progress=document.getElementById('stage-progress');
 if(progress)progress.value=Math.min(14,Object.keys(stageCues).indexOf(id)+1-(id==='world'||id==='road'||id==='end'?1:0));
}
