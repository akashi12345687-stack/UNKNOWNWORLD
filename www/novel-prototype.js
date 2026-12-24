'use strict';
const scenes={"start":{"speaker":"","text":"朝一番の鐘が鳴る。窓を開けると、焼きたてのパンの匂いと、石畳を掃く音が流れ込んできた。","next":"square"},"square":{"speaker":"","text":"広場の守護晶は、今日も淡い青色に輝いていた。朝日が当たる面は透き通り、雨筋の跡が残る面は白く曇っている。","next":"bread"},"bread":{"speaker":"パン屋","text":"おい、旅人さん。これを持っていきな。昨日の残りじゃないぞ。お前たちのために焼いたんだ。","next":"reply"},"reply":{"speaker":"主人公","text":"こんなに？ 店の分は足りるのか？","next":"baker"},"baker":{"speaker":"パン屋","text":"足りるさ。粉屋が早起きしてくれたからな。帰ったら、向こうのパンの作り方を教えてくれ。","next":"mio"},"mio":{"speaker":"ミオ","text":"待って、今の話、書いてもいい？ パン屋さんだけじゃなくて、粉屋さんにもお礼を言わなきゃね。","next":"beetle"},"beetle":{"speaker":"","text":"たんかしーが袋に頭を突っ込むと、パン屋は笑って低い椅子を引いた。「そこの坊や、座って食べな。熱いから気をつけて」。ミオは皿を差し出した。","next":"laugh"},"laugh":{"speaker":"ミオ","text":"もう！ 最初の旅の記録が、たんかしーのつまみ食いになっちゃうよ。","next":"gate"},"gate":{"speaker":"","text":"村の門の前で、旅晶を受け取る。小さな石なのに、両手で持つと妙に重く感じられた。","next":"warning"},"warning":{"speaker":"門番","text":"光が弱くなったら引き返せ。遠くへ行くことより、帰ってくることの方が難しいんだ。","next":"promise"},"promise":{"speaker":"ミオ","text":"ねえ。最初のページには何を書こうか？","choices":[["帰る場所のこと","home"],["まだ知らない世界のこと","world"]]},"home":{"speaker":"主人公","text":"帰る場所があるから、旅に出られるんだと思う。","memory":"帰る場所について話した朝","next":"road"},"world":{"speaker":"主人公","text":"まだ知らない世界を、この本に残そう。","memory":"未知の世界について話した朝","next":"road"},"road":{"speaker":"","text":"門を越えると、草の匂いがした。振り返れば、村の人たちが小さく手を振っている。ミオは本を開き、今日の日付を書いた。","next":"end"},"end":{"speaker":"ミオ","text":"いつか、この本を一緒に読み返そうね。約束だよ。","next":"valley_arrival"},"valley_arrival":{"speaker":"","text":"谷に入ると、風車の羽根がゆっくり回っていた。草の波の向こうに、青い守護晶の光が見える。","next":"valley_map"},"valley_map":{"speaker":"リュカ","text":"待った。その道は地図よりも先に崩れている。風車の修理に行く人を迷わせてからは、古い線の横に、確かめた日を書くようにしているんだ。","next":"valley_father"},"valley_father":{"speaker":"リュカ","text":"父の地図には、今は通れない道も残っている。消してしまえば楽だけど、誰かが歩いた証まで消したくない。","next":"valley_mio"},"valley_mio":{"speaker":"ミオ","text":"じゃあ、昔の道と今の道、両方を残そうよ。私の日記もそうしたいな。","next":"valley_garden"},"valley_garden":{"speaker":"","text":"ノエルは苗に水をやりながら、たんかしーに小さなひしゃくを渡した。「こっちを頼める？」。しゃがんだ子の手にも届くよう、水桶を石垣の下へ移した。","next":"valley_noel"},"valley_noel":{"speaker":"ノエル","text":"故郷では水を汲むだけで午前中が終わった。いつか緑を取り戻したい。でも、この苗のために、誰かの水桶を空にしたくない。","next":"valley_choice"},"valley_choice":{"speaker":"ノエル","text":"旅人なら、どうする？ 少ない水で育てる方法を探す？ それとも、まず村の人に相談する？","choices":[["土と水の使い方を調べる","valley_study"],["村の人に相談する","valley_talk"]]},"valley_study":{"speaker":"主人公","text":"まず土を調べよう。水を増やさなくても、乾きにくくできるかもしれない。","next":"valley_studyreply"},"valley_studyreply":{"speaker":"ノエル","text":"そうね。石の陰と草を敷いた土を比べてみる。答えが出るまで時間はかかるけど。","next":"valley_evening"},"valley_talk":{"speaker":"主人公","text":"村の人に相談しよう。水を使うのは君だけじゃないから。","next":"valley_talkreply"},"valley_talkreply":{"speaker":"ノエル","text":"うん。明日の水番に話してみる。私の夢だけで、誰かの暮らしを苦しくしたくないもの。","next":"valley_evening"},"valley_evening":{"speaker":"","text":"夕暮れ、風車の影が長く伸びた。リュカは地図の余白に新しい道を描き、ノエルは苗のそばに小さな札を立てた。","next":"valley_end"},"valley_end":{"speaker":"ミオ","text":"次に来たとき、この苗がどうなっているか楽しみだね。今日のこと、ちゃんと書いておくよ。","next":"lake_arrival"},"lake_arrival":{"speaker":"","text":"水鏡の里に着いた。水路を渡る風に、聞いたことのない笛の音が混じっていた。","next":"lake_song"},"lake_song":{"speaker":"セラ","text":"この曲は舟を迎える歌。帰ってくる人が、遠くからでも里を見つけられるようにね。","next":"lake_mio"},"lake_mio":{"speaker":"ミオ","text":"音楽にも帰る場所があるんだ。楽譜を写してもいい？","next":"lake_emil"},"lake_emil":{"speaker":"エミル","text":"水車の力を測っているんだ。いつか空を飛ぶ機械を作りたいけど、粉を挽く時間は削れない。測るのは粉屋が休む昼だけさ。","next":"lake_water"},"lake_water":{"speaker":"主人公","text":"この水路なら、少ない水で苗を育てる工夫もあるのか？","next":"lake_reply"},"lake_reply":{"speaker":"エミル","text":"根元に少しずつ水を届ける溝があるよ。図を描こうか。","next":"lake_choice"},"lake_choice":{"speaker":"ミオ","text":"出発まで少し時間があるね。何を記録しよう？","choices":[["舟を迎える歌を学ぶ","lake_music"],["水路の工夫を学ぶ","lake_tech"]]},"lake_music":{"speaker":"主人公","text":"セラの歌を教えてもらおう。","next":"lake_musicreply"},"lake_musicreply":{"speaker":"セラ","text":"いいよ。でも歌は楽譜だけじゃない。誰を待って歌うのかも覚えてね。","next":"lake_end"},"lake_tech":{"speaker":"主人公","text":"エミルの水路を見せてもらおう。","next":"lake_techreply"},"lake_techreply":{"speaker":"エミル","text":"もちろん。村の人が何年も直してきたものだから、僕だけの発明じゃないよ。","next":"lake_end"},"lake_end":{"speaker":"ミオ","text":"ノエルには水路の図を届けたいな。歌は、セラが誰を待って吹いていたかも一緒に伝える。どちらもそこを忘れると、別のものになりそうだから。","next":"marsh_arrival"},"marsh_arrival":{"speaker":"","text":"翡翠色の水面に細い木道が伸びていた。荷舟のそばで、フィオナが濡れた帳面を乾かしている。","next":"marsh_trade"},"marsh_trade":{"speaker":"フィオナ","text":"塩と布を届けて、帰りに薬草を積むの。兄から帳面を引き継いだとき、重さの隣に、誰が何を待っているかを書く欄を足したよ。","next":"marsh_book"},"marsh_book":{"speaker":"フィオナ","text":"これは兄の交易帳。最後のページだけ、届け先が書かれていないの。","next":"marsh_map"},"marsh_map":{"speaker":"ミオ","text":"リュカが見せてくれた地図にも、似た印があったよ。ほら、私の写しに残ってる。","next":"marsh_mark"},"marsh_mark":{"speaker":"フィオナ","text":"二重の輪……兄は何を運ぼうとしていたんだろう。","next":"marsh_boat"},"marsh_boat":{"speaker":"","text":"舟守が古い水路を指した。そこには守護晶の光が届かない。旅晶を持っていても帰りの余力が必要だ。","next":"marsh_choice"},"marsh_choice":{"speaker":"フィオナ","text":"今すぐ確かめたい。でも、荷物を待っている村もある。どうしようか。","choices":[["舟守に昔の道を聞く","marsh_ask"],["待っている村へ荷物を届ける","marsh_deliver"]]},"marsh_ask":{"speaker":"主人公","text":"まず舟守たちに聞こう。昔の交易路を知っている人がいるかもしれない。","next":"marsh_askreply"},"marsh_askreply":{"speaker":"フィオナ","text":"そうね。兄のことを知る人を探すのも、旅の一つだね。","next":"marsh_end"},"marsh_deliver":{"speaker":"主人公","text":"先に荷物を届けよう。待っている人たちを忘れたくない。","next":"marsh_deliverreply"},"marsh_deliverreply":{"speaker":"フィオナ","text":"兄もきっとそうしたと思う。ありがとう。","next":"marsh_end"},"marsh_end":{"speaker":"ミオ","text":"答えはまだ分からない。でも、地図と帳面がつながった。リュカにも知らせようね。","next":"mine_arrival"},"mine_arrival":{"speaker":"","text":"赤土の崖に囲まれた集落に着いた。工房から金槌の音が響く。","next":"mine_hammer"},"mine_hammer":{"speaker":"ガルド","text":"師匠の金槌だ。もう使えないが、捨てる気にはなれなくてな。","next":"mine_craft"},"mine_craft":{"speaker":"ガルド","text":"旅晶の覆いを直す手順を弟子に教えている。曇りが拭いて取れるのか、表面そのものが傷んでいるのか、まずそこを見分ける。砦にもこの順番を書いて渡してくれ。","next":"mine_archive"},"mine_archive":{"speaker":"イオ","text":"古い日誌に娘の誕生日と夕食の献立が書いてある。明日は家族で出かける約束だったらしい。","next":"mine_tomorrow"},"mine_tomorrow":{"speaker":"ミオ","text":"……その明日は、来たのかな。","next":"mine_mark"},"mine_mark":{"speaker":"イオ","text":"二重の輪に似た印もある。ただ、同じ意味とは限らない。写しを預かってもいいかい？","next":"mine_meal"},"mine_meal":{"speaker":"バルク","text":"日誌の料理を作りたいが、昔の食材は手に入らない。どうしたものかな。","next":"mine_choice"},"mine_choice":{"speaker":"ミオ","text":"昔の味を探す？ それとも今の食材で作ってみる？","choices":[["昔の味に近づける","mine_old"],["今の食材で新しい味を作る","mine_new"]]},"mine_old":{"speaker":"主人公","text":"昔の味に近づけてみよう。分からないところは分からないまま記録しよう。","next":"mine_oldreply"},"mine_oldreply":{"speaker":"バルク","text":"そうだな。想像と記録を混ぜないようにしよう。","next":"mine_bread"},"mine_new":{"speaker":"主人公","text":"今の土地の食材で、新しい味を作ろう。","next":"mine_newreply"},"mine_newreply":{"speaker":"バルク","text":"昔の知恵を今の暮らしに生かすんだな。","next":"mine_bread"},"mine_bread":{"speaker":"バルク","text":"この穀物の焼き方も持っていきな。故郷のパン屋さんに教えてやるといい。","next":"mine_end"},"mine_end":{"speaker":"ミオ","text":"道具も料理も日誌も、誰かが生きていた証なんだね。今日のことも残しておこう。","next":"snow_arrival"},"snow_arrival":{"speaker":"語り","text":"雪の向こうに砦の灯が見えた。日の差す時間が短くなると、門番は守護晶の光を同じ時刻に書き留める。門ではアルヴィンが旅人の名を確かめていた。","next":"snow_guard"},"snow_guard":{"speaker":"アルヴィン","text":"騎士だった頃は剣の数を数えた。今は名簿を読む。誰が外にいて、誰が家で待つのか。一人ずつ覚えていれば、帰ってきた足音を聞き逃さない。","next":"snow_lamp"},"snow_lamp":{"speaker":"ミオ","text":"あの窓だけ、昼間なのに灯がついているね。","next":"snow_promise"},"snow_promise":{"speaker":"アルヴィン","text":"帰らない仲間の家だ。家族は灯を消さないと決めている。","next":"snow_family"},"snow_family":{"speaker":"住民","text":"待つだけじゃないよ。私は明日も砦の手袋を縫う。帰ってくる人には必要だからね。","next":"snow_choice"},"snow_choice":{"speaker":"アルヴィン","text":"外の捜索は旅晶の余力が足りない。今夜はどう過ごす？","choices":[["家族の話を聞く","snow_listen"],["砦の装備を整える","snow_repair"]]},"snow_listen":{"speaker":"主人公","text":"家族の話を聞こう。記録に残すかどうかも本人に聞きたい。","next":"snow_listenreply"},"snow_listenreply":{"speaker":"住民","text":"名前は書いていい。でも、最後の手紙は私だけのものにしておくれ。","next":"snow_end"},"snow_repair":{"speaker":"主人公","text":"まず砦の装備を整えよう。次に出る人を無事に帰したい。","next":"snow_repairreply"},"snow_repairreply":{"speaker":"アルヴィン","text":"ガルドの修理技術が役に立つ。明日のためにできることをしよう。","next":"snow_end"},"snow_end":{"speaker":"ミオ","text":"待つ人にも、旅立つ人にも、明日がある。今日の灯を忘れないよ。"}};
const key='uw.novel.prototype.v1';let state={id:'start',history:[],diary:[]},timer=null;const el=id=>document.getElementById(id);
const journalEntries={"baker":["朝のパン","パン屋さんは私たちのために早起きしてくれた。粉屋さんも。旅の荷物には、村のみんなの仕事が詰まっている。帰ったら新しいパンの作り方を伝えたい。"],"laugh":["小さな旅人","たんかしーが出発前にパンをつまみ食い。困った顔をしたけれど、私も少し笑ってしまった。"],"warning":["帰るための約束","門番さんは、遠くへ行くより帰ってくる方が難しいと言った。旅晶の光を忘れずに見ていよう。"],"home":["帰る場所","彼は帰る場所があるから旅に出られると言った。この村の名前も、みんなの顔も、忘れないように書いておこう。"],"world":["知らない世界","彼はまだ知らない世界を本に残そうと言った。白いページがどんな言葉で埋まるのか、今から楽しみ。"],"end":["最初の約束","村のみんなが手を振っていた。いつか、この本を一緒に読み返そう。今日の約束を、最初のページに残す。"]};
Object.assign(journalEntries,{"valley_father":["消さない地図","リュカは父の地図を大切にしていた。昔の道も今の道も、誰かが歩いた証として残したい。"],"valley_studyreply":["小さな実験","ノエルは土の乾き方を比べることにした。次に来るとき、結果を聞こう。"],"valley_talkreply":["みんなの水","ノエルは水番に相談することにした。夢を育てるには、周りの暮らしも大切にしなければならない。"],"valley_end":["風の谷の苗","夕暮れの谷で、次の再会を約束した。苗が育つまで、旅は続く。"]});
Object.assign(journalEntries,{"lake_song":["舟を迎える歌","セラの笛は帰る人を迎えるための音だった。"],"lake_reply":["水の道","エミルに苗へ水を届ける溝の話を聞いた。ノエルに伝えたい。"],"lake_musicreply":["歌の意味","楽譜だけではなく、誰を待って歌うのかも覚えておこう。"],"lake_techreply":["受け継ぐ工夫","水路は村のみんなが長い年月をかけて直してきたもの。"]});
Object.assign(journalEntries,{"marsh_trade":["村をつなぐ舟","フィオナは塩と布を運び、薬草を持ち帰る。村は互いの仕事に支えられている。"],"marsh_mark":["二重の輪","リュカの地図の写しとフィオナの兄の帳面に似た印があった。意味はまだ分からない。"],"marsh_askreply":["昔の道を知る人","舟守たちから話を聞くことにした。"],"marsh_deliverreply":["待っている人","先に荷物を届けることにした。誰かの暮らしを支える旅も大切だ。"]});
Object.assign(journalEntries,{"mine_craft":["受け継がれる炎","ガルドは旅晶の覆いを直す技術を弟子に教えている。"],"mine_tomorrow":["来なかったかもしれない明日","古い日誌には家族の約束があった。その結末は分からない。"],"mine_mark":["印の写し","イオに二重の輪の写しを預ける相談をした。意味は未確定。"],"mine_oldreply":["昔の食卓","記録と想像を区別しながら昔の味を探す。"],"mine_newreply":["新しい味","今の食材で昔の知恵を受け継ぐ。"],"mine_bread":["故郷への土産","バルクに穀物の焼き方を教わった。パン屋さんに伝えたい。"]});
function journalText(){const visited=[...new Set([...state.history,state.id])];return visited.filter(id=>Object.hasOwn(journalEntries,id)).map(id=>{const [title,body]=journalEntries[id];return '◆ '+title+'\n'+body;}).join('\n\n')||'まだ記録はありません。';}
let typing=null, pendingText='';
function finishText(){clearInterval(typing);typing=null;el('line').textContent=pendingText;el('next').disabled=!scenes[state.id].next;for(const b of el('choices').children)b.disabled=false;}
function showText(value){clearInterval(typing);pendingText=value;const chars=Array.from(value);if(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches){finishText();return;}let i=0;el('line').textContent='';typing=setInterval(()=>{i++;el('line').textContent=chars.slice(0,i).join('');if(i>=chars.length)finishText();},25);}
function render(){const s=scenes[state.id];el('chapter').textContent=state.id.startsWith('snow_')?'第五章・雪の砦':state.id.startsWith('mine_')?'第四章・赤土坑道':state.id.startsWith('marsh_')?'第三章・翡翠湿原':state.id.startsWith('lake_')?'第二章・水鏡の里':state.id.startsWith('valley_')?'第一章・風の谷':'序章・まだ何も書かれていない本';if(typeof applyStageCue==='function')applyStageCue(state.id,s.speaker);el('speaker').textContent=s.speaker;
 const ending=el('chapter-end');
 if(ending)ending.hidden=state.id!=='snow_end';
 showText(s.text);if(typeof uwCinema!=="undefined")uwCinema.scene(state.id,s.speaker,s.text);el('choices').replaceChildren();for(const [label,target] of s.choices||[]){const b=document.createElement('button');b.textContent=label;b.disabled=typing!==null;b.onclick=()=>go(target);el('choices').append(b)}el('next').disabled=typing===null&&!s.next;if(!s.next)stop();}
function go(id){if(!Object.hasOwn(scenes,id))return;state.history.push(state.id);state.id=id;const m=scenes[id].memory;if(m&&!state.diary.includes(m))state.diary.push(m);render()}
function stop(){clearInterval(timer);timer=null;el('auto').textContent='オート'}
el('next').onclick=()=>{if(typing!==null){finishText();return;}go(scenes[state.id].next);};el('line').onclick=()=>{if(typing!==null)finishText();};el('log').onclick=()=>el('extra').textContent=[...state.history,state.id].map(id=>scenes[id].speaker+'：'+scenes[id].text).join('\n');el('diary').onclick=()=>{stop();finishText();const book=el('journal-book');if(!book||typeof book.showModal!=='function'){el('extra').textContent=journalText();return;}const pages=[...new Set([...state.history,state.id])].filter(id=>Object.hasOwn(journalEntries,id)).map(id=>journalEntries[id]);let page=0;function draw(){const entry=pages[page];el('journal-title').textContent=entry?entry[0]:'白いページ';el('journal-body').textContent=entry?entry[1]:'まだ記録はありません。';el('journal-count').textContent=pages.length?(page+1)+' / '+pages.length:'0 / 0';el('journal-prev').disabled=page===0;el('journal-next').disabled=page+1>=pages.length;}el('journal-prev').onclick=()=>{if(page>0){page--;draw();}};el('journal-next').onclick=()=>{if(page+1<pages.length){page++;draw();}};el('journal-close').onclick=()=>book.close();book.onclose=()=>el('diary').focus();draw();if(!book.open)book.showModal();};
el('save').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(state));el('status').textContent='保存しました'}catch{el('status').textContent='保存できませんでした'}};
function restoreNovel(raw) {
 const candidate = JSON.parse(raw);
 if (!candidate || typeof candidate.id !== 'string' || !Object.hasOwn(scenes,candidate.id) ||
     !Array.isArray(candidate.history) || !candidate.history.every(id=>typeof id==='string' && Object.hasOwn(scenes,id)) ||
     !Array.isArray(candidate.diary) || !candidate.diary.every(m=>Object.values(scenes).some(x=>x.memory===m))) {
   throw Error('Invalid novel save');
 }
 return candidate;
}
function applyNovelSave(candidate) {
 stop();state=candidate;render();el('extra').textContent='';el('status').textContent='読み込みました';
}
el('load').onclick=()=>{
 try{applyNovelSave(restoreNovel(localStorage.getItem(key)));}catch{el('status').textContent='有効な保存がありません';}
};
el('auto').onclick=()=>{if(timer){stop();return}if(!scenes[state.id].next)return;timer=setInterval(()=>{if(typing===null)go(scenes[state.id].next);},3000);el('auto').textContent='停止'};render();
const peopleRecords=[{"id":"mio","name":"ミオ","facts":[["mio","旅の記録者。人々の仕事や言葉を日記に残す。"],["end","旅の本をいつか一緒に読み返す約束をした。"]]},{"id":"baker","name":"パン屋","facts":[["bread","旅人のために焼きたてのパンを用意した。"],["baker","粉屋の協力に感謝し、旅先のパンの作り方を知りたがっている。"]]},{"id":"miller","name":"粉屋","facts":[["baker","旅人のパンを用意するため早起きした。まだ直接会っていない。"]]},{"id":"beetle","name":"たんかしー","facts":[["beetle","パンが好きな小さな旅の仲間。"]]},{"id":"guard","name":"門番","facts":[["warning","旅晶の光が弱くなったら帰還するよう助言した。"]]}];
peopleRecords.push({id:'lyuka',name:'リュカ',facts:[['valley_map','風読みの地図師。'],['valley_father','父の地図に残る昔の道を大切にしている。']]},{id:'noel',name:'ノエル',facts:[['valley_noel','乾いた故郷を緑に戻したいと願う。'],['valley_studyreply','土の乾き方を比較する実験を始める。'],['valley_talkreply','村の水番に相談することを決めた。']]});
peopleRecords.push(...[{"id":"sera","name":"セラ","facts":[["lake_song","舟を迎える歌を奏でる笛奏者。"]]},{"id":"emil","name":"エミル","facts":[["lake_emil","空を飛ぶ機械の復活を夢見る。"],["lake_reply","水路の工夫を旅人に教えた。"]]}]);
peopleRecords.push(...[{"id":"fiona","name":"フィオナ","facts":[["marsh_trade","村々を結ぶ行商人。"],["marsh_book","兄の交易帳を大切にしている。"],["marsh_mark","リュカの地図と似た印を見つけた。"]]}]);
peopleRecords.push(...[{"id":"gald","name":"ガルド","facts":[["mine_hammer","師匠の金槌を大切にしている。"],["mine_craft","旅晶の覆いを直す技術を継承する。"]]},{"id":"io","name":"イオ","facts":[["mine_archive","古い日誌を研究する。"],["mine_mark","二重の輪の印を慎重に調べる。"]]},{"id":"bulk","name":"バルク","facts":[["mine_meal","昔の料理を研究する旅の料理人。"],["mine_bread","穀物の焼き方を教えてくれた。"]]}]);
if(el('people'))el('people').onclick=()=>{stop();finishText();const visited=new Set([...state.history,state.id]);const records=peopleRecords.map(p=>({name:p.name,facts:p.facts.filter(([id])=>visited.has(id)).map(([,fact])=>fact)})).filter(p=>p.facts.length);const book=el('people-book');if(!book||typeof book.showModal!=='function'){el('extra').textContent=records.map(p=>p.name+'\n'+p.facts.join('\n')).join('\n\n')||'まだ記録はありません。';return;}const list=el('people-list');list.replaceChildren();for(const p of records){const b=document.createElement('button');b.textContent=p.name;b.onclick=()=>{el('people-name').textContent=p.name;el('people-facts').textContent=p.facts.join('\n\n');};list.append(b);}el('people-name').textContent=records[0]?.name||'未記録';el('people-facts').textContent=records[0]?.facts.join('\n\n')||'まだ記録はありません。';el('people-close').onclick=()=>book.close();book.onclose=()=>el('people').focus();if(!book.open)book.showModal();};


Object.assign(journalEntries,{"snow_listenreply": ["灯の家", "名前の記録は許された。手紙の内容は本人のものとして残さない。"], "snow_repairreply": ["明日の装備", "ガルドの技術を砦へ伝えた。"], "snow_end": ["待つ人の明日", "帰還を待つ人にも自分の仕事と暮らしがある。"]});
peopleRecords.push({id:'alvin',name:'アルヴィン',facts:[['snow_guard','北の砦の元守護騎士。旅人の帰還を記録する。'],['snow_repairreply','旧友ガルドの技術を砦の装備に生かす。']]});

const transfer = el('save-transfer');
if (transfer) {
 el('save-transfer-open').onclick=()=>{
   stop();
   el('save-transfer-text').value=JSON.stringify(state);
   transfer.showModal();
 };
 el('save-transfer-load').onclick=()=>{
   try {
     const candidate=restoreNovel(el('save-transfer-text').value);
     applyNovelSave(candidate);
     transfer.close();
   } catch {el('save-transfer-status').textContent='有効なノベル版の記録を貼り付けてください。';}
 };
 el('save-transfer-close').onclick=()=>transfer.close();
}

// New side stories are derived from visited scenes and do not change the save format.
Object.assign(journalEntries, {
  square: ['朝の光', '守護晶の表面に雨筋と曇り。光を見るなら、時刻と向きも記しておく。'],
  valley_garden: ['小さなひしゃく', 'ノエルはたんかしーにも水やりを任せた。水桶は二人の手が届くところに置かれた。'],
  lake_end: ['次の村へ渡すもの', '水路の図と、歌を誰に向けて奏でるのかをノエルに伝えたい。'],
  mine_craft: ['覆いの点検', '曇りと表面の傷みを見分ける。ガルドの手順を北の砦へ持っていく。']
});
peopleRecords.find(p => p.id === 'beetle').facts.push(
  ['valley_garden', '谷ではノエルから小さなひしゃくを渡され、水やりを任された。']
);
peopleRecords.find(p => p.id === 'emil').facts.push(
  ['lake_emil', '粉屋の仕事を妨げない昼休みに水車を測る。']
);
peopleRecords.find(p => p.id === 'fiona').facts.push(
  ['marsh_trade', '交易帳に、荷の重さと届け先で待っている人を記録する。']
);

const fieldNotes = [
  {after:'square', title:'守護晶の観察', text:'明るさを比べる際は、日が差す向き・時刻・表面の汚れを分けて記録する。'},
  {after:'lake_reply', title:'水を分ける浅い溝', text:'根元へ少しずつ届ける溝。水を使う人同士で順番も決める。'},
  {after:'mine_craft', title:'旅晶の覆い', text:'汚れによる曇りと表面の傷みを区別し、その結果から修理を判断する。'}
];
const revisits = [
  {after:'lake_techreply', title:'風の谷・百年後の花畑', text:'種子を預かるラウネは、ミナの試験用の溝の脇に小さな札を立てた。芽が出た日だけでなく、出なかった場所も記す。ミオは、次に来る人が同じ土を掘り返さずに済むよう、札の位置をエミルの図に描き込んだ。'},
  {after:'snow_guard', title:'雪の砦・鐘守イリス', text:'鐘守イリスは同じ時刻の光を比べ、曇りの日には欄外に雲の形を描く。ガルドに渡した写しには、布で汚れを落とした日も添えた。明るくなった面と曇りが残った面を区別して記したところ、離れた工房でも次に調べる場所を話し合えた。'},
  {after:'lake_end', title:'風の谷・水番のミナ（新規）', text:'再訪の折、ミナはエミルの図を受け取り、苗床の端で溝を一本だけ試した。下流の家の桶が満ちる時刻を測り、時間が遅れる日は溝を閉じることにした。ミオは、谷で加えた決まりも図の裏に書き、水鏡の里へ返した。'},
  {after:'snow_repairreply', title:'赤土坑道・砦からの返事', text:'ガルドの工房に、砦で使われた覆いが届いた。留め具に編み紐が足されている。手袋を外さずに開けられるよう、砦の修繕係が変えたのだ。ガルドは弟子と一緒に同じ長さで結んでみた。'}
];
function openFieldBook(entries, heading) {
  stop();
  finishText();
  const book = el('field-book');
  const content = el('field-content');
  el('field-heading').textContent = heading;
  content.replaceChildren();
  const visited = new Set([...state.history, state.id]);
  const unlocked = entries.filter(entry => visited.has(entry.after));
  for (const entry of unlocked) {
    const title = document.createElement('h3');
    title.textContent = entry.title;
    const text = document.createElement('p');
    text.textContent = entry.text;
    content.append(title);
    content.append(text);
  }
  if (!unlocked.length) content.textContent = '旅を進めると記録が増えます。';
  if (!book.open) book.showModal();
}
if (el('field-book')?.showModal) {
  el('knowledge').onclick = () => openFieldBook(fieldNotes, '知識図鑑');
  el('revisit').onclick = () => openFieldBook(revisits, '各地の再訪記録');
  el('field-close').onclick = () => el('field-book').close();
}


const titleScreen = document.getElementById('novel-title');
if (typeof HTMLDialogElement !== 'undefined' && titleScreen instanceof HTMLDialogElement) {
  const continueButton = el('novel-continue');
  try {
    restoreNovel(localStorage.getItem(key));
  } catch {
    continueButton.hidden = true;
  }
  el('novel-start').onclick = () => {
    titleScreen.close();
    el('next').focus();
  };
  continueButton.onclick = () => {
    try {
      applyNovelSave(restoreNovel(localStorage.getItem(key)));
      titleScreen.close();
      el('next').focus();
    } catch {
      el('novel-title-status').textContent = '保存データを読めません。はじめから進めます。';
      continueButton.hidden = true;
    }
  };
  titleScreen.addEventListener('cancel', event => event.preventDefault());
  titleScreen.showModal();
}
