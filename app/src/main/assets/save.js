const SIZE=10812,CHARS=1164;
const pop=b=>{let n=0;for(;b;b>>=1)n+=b&1;return n};
function calc(d){const out=[];let p=0;for(let i=0;i<10;i++){let c=0;for(let j=0;j<8;j++){let s=0;for(let k=0;k<128;k++)s+=pop(d[p++]);c=(c<<1)+s%2}out.push(c&255)}return out}
function checksum(d){d[280]=0;const a=calc(d);d[39]=a[0]^255;d.set(a,280);const b=calc(d);if(a[0]!==b[0]&&pop(a[0])===pop(b[0]))d[280]=b[0]}
function valid(d){if(d.length!==SIZE||d[0]!==83||d[1]!==67)return false;for(let i=0;i<28;i++){const v=d[CHARS+1+i*256];if(v!==i&&v!==255)return false}return true}
function getName(d,o){let s='';for(let i=0;i<15&&d[o+220+i]!==254;i++)s+=DATA.map[d[o+220+i]];return s}
function setName(d,o,s){const c=[...s].map(x=>DATA.map.indexOf(x));if(!c.length||c.length>14||c.includes(-1))return false;d.fill(254,o+220,o+235);d.set(c,o+220);return true}
const get16=(d,o)=>d[o]|d[o+1]<<8;
const set16=(d,o,v)=>{d[o]=v&255;d[o+1]=v>>8};
