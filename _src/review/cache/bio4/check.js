const fs=require('fs');let M,Q;
global.REVIEW={map(c,o){M=o},questions(c,a){Q=a}};
for(const f of ['bio4.map.js','bio4.q.js'])eval(fs.readFileSync('review/data/'+f,'utf8'));
const ids=new Set();(function w(n){if(n.id){if(ids.has(n.id))console.log('dup node',n.id);ids.add(n.id)}(n.c||[]).forEach(w)})(M.tree);
const cnt={},qid=new Set();
for(const q of Q){if(qid.has(q.id))console.log('dup q',q.id);qid.add(q.id);if(!ids.has(q.node))console.log('bad node',q.id);cnt[q.node]=(cnt[q.node]||0)+1;
 if(!q.ans||!q.sol||!q.stem)console.log('missing',q.id);if(q.opts&&!q.opts.some((_,i)=>q.ans.includes('ABCDE'[i])))console.log('ans?',q.id)}
for(const i of ids)if(!(cnt[i]>=2))console.log('few',i,cnt[i]);
console.log('nodes',ids.size,'q',Q.length);
