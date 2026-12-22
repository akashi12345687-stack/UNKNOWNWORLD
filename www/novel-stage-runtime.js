'use strict';
const stageCues={"start":["village","neutral","light"],"square":["village","neutral","light"],"bread":["village","neutral","light"],"reply":["village","surprise","light"],"baker":["village","neutral","light"],"mio":["village","thinking","petals"],"beetle":["village","surprise","petals"],"laugh":["village","smile","petals"],"gate":["gate","neutral","wind"],"warning":["gate","resolve","wind"],"promise":["gate","thinking","wind"],"home":["gate","smile","wind"],"world":["gate","smile","wind"],"road":["road","neutral","wind"],"end":["road","smile","wind"]};
Object.assign(stageCues,{"valley_arrival":["road","neutral","wind"],"valley_map":["road","neutral","wind"],"valley_father":["road","neutral","wind"],"valley_mio":["road","smile","wind"],"valley_garden":["road","neutral","wind"],"valley_noel":["road","neutral","wind"],"valley_choice":["road","neutral","wind"],"valley_study":["road","neutral","wind"],"valley_studyreply":["road","neutral","wind"],"valley_talk":["road","neutral","wind"],"valley_talkreply":["road","neutral","wind"],"valley_evening":["road","neutral","wind"],"valley_end":["road","smile","wind"]});
Object.assign(stageCues,{"lake_arrival":["road","neutral","light"],"lake_song":["road","neutral","light"],"lake_mio":["road","neutral","light"],"lake_emil":["road","neutral","light"],"lake_water":["road","neutral","light"],"lake_reply":["road","neutral","light"],"lake_choice":["road","neutral","light"],"lake_music":["road","neutral","light"],"lake_musicreply":["road","neutral","light"],"lake_tech":["road","neutral","light"],"lake_techreply":["road","neutral","light"],"lake_end":["road","smile","light"]});
function applyStageCue(id,speaker){
 const root=document.querySelector('main'), cue=stageCues[id];
 if(!root||!cue)return;
 [root.dataset.location,root.dataset.emotion,root.dataset.weather]=cue;
 root.dataset.speaker=speaker;
 if(typeof uwCast!=="undefined")uwCast.cue(id,speaker,cue[1]);
 if(typeof uwMusic!== "undefined")uwMusic.cue(cue[0]);
 const progress=document.getElementById('stage-progress');
 if(progress&&id.startsWith('lake_')){progress.max=10;progress.value=({arrival:1,song:2,mio:3,emil:4,water:5,reply:6,choice:7,music:8,musicreply:9,tech:8,techreply:9,end:10})[id.slice(5)];}else if(progress&&id.startsWith('valley_')){progress.max=11;progress.value=({arrival:1,map:2,father:3,mio:4,garden:5,noel:6,choice:7,study:8,studyreply:9,talk:8,talkreply:9,evening:10,end:11})[id.slice(7)];}else if(progress){progress.max=14;progress.value=Math.min(14,Object.keys(stageCues).indexOf(id)+1-(id==='world'||id==='road'||id==='end'?1:0));}
}
