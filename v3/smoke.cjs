const assert=require('node:assert/strict');
const html=require('fs').readFileSync(__dirname+'/index.html','utf8');
const cache={}, noop=()=>{};
const ctx=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop});
function element(id){
 return {value:({a4Input:440,pitchRange:'70,1200',sensitivity:0.15})[id],checked:true,style:{setProperty:noop},classList:{remove:noop},getContext:()=>ctx,getBoundingClientRect:()=>({width:500,height:200}),closest:noop,appendChild:noop,append:noop,replaceChildren:noop,load:noop,pause:noop,add:noop,removeAttribute:noop,addEventListener:noop};
}
const document={getElementById:id=>cache[id]??=element(id),createElement:element};
class AudioContext{
 async decodeAudioData(b){
 const samples=Float32Array.from(new Int16Array(b,44),x=>x/32768);
 return {sampleRate:44100,duration:samples.length/44100,numberOfChannels:1,getChannelData:()=>samples};
 }
 close(){}
}
const script=html.split('<script>')[1].split('</script>')[0].replace('  initUI();','  initUI(); window.test={openFile,example,MAKAMS,el,selectClip,distinct};');
const window={AudioContext,addEventListener:noop};
new Function('document','window','Option',script)(document,window,function(){});
(async()=>{
 const {openFile,example,MAKAMS,el,selectClip,distinct}=window.test;
 assert.equal(distinct([0,1200,702,1902].map(c=>({c}))),2);
 for(const m of MAKAMS){
 await openFile(example(m));
 const name=el('makamName').textContent;
 console.log(m.name,name,el('tonicValue').textContent);
 assert.equal(name.replace('?',''),m.name);
 el('from').value=+el('to').value-.8;selectClip();
 assert.equal(el('makamName').textContent,'—');
 el('all').onclick();assert.equal(el('makamName').textContent,name);
 el('cadence').checked=false;el('cadence').onchange();
 el('cadence').checked=true;el('cadence').onchange();
 assert.equal(el('makamName').textContent,name);
 }
})().catch(e=>{console.error(e);process.exitCode=1});
