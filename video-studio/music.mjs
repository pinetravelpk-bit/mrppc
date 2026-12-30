// Original background music, synthesised here, so there is nothing to license.
import fs from 'node:fs';import path from 'node:path';import {wav,WORK} from './voice.mjs';
const SR=32000,N=n=>440*2**((n-69)/12);
const SETS=[{bpm:96,ch:[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]]},{bpm:104,ch:[[50,57,62,66],[47,54,59,62],[43,50,59,62],[45,52,57,61]]},{bpm:112,ch:[[52,59,64,67],[48,55,60,64],[55,59,62,67],[50,57,62,66]]}];
export function music(i){const f=path.join(WORK,`music-${i%3}.wav`);if(fs.existsSync(f))return f;const {bpm,ch}=SETS[i%3];const beat=60/bpm,bars=16,len=Math.round(bars*4*beat*SR);const o=new Float32Array(len);
  const add=(t,d,fn)=>{const a=Math.round(t*SR),n=Math.round(d*SR);for(let k=0;k<n;k++)o[(a+k)%len]+=fn(k/SR,k/n)};
  for(let b=0;b<bars;b++){const c=ch[b%4],t0=b*4*beat;for(const n of c)add(t0,4*beat+.5,(t,p)=>{const e=Math.min(1,t/.6)*Math.min(1,(1-p)*4);const w=N(n);return e*.035*(Math.sin(6.283*w*t)+.5*Math.sin(6.283*w*1.003*t)+.22*Math.sin(6.283*w*2*t))});
    add(t0,2*beat,(t,p)=>.11*(1-p)*Math.sin(6.283*N(c[0]-12)*t));add(t0+2.5*beat,beat,(t,p)=>.08*(1-p)*Math.sin(6.283*N(c[0]-12)*t));
    for(let s=0;s<8;s++){const n=c[[0,2,1,3,2,1,3,2][s]]+12;if((s*7+b)%5)add(t0+s*beat/2,.5,(t,p)=>.05*Math.exp(-t*9)*(Math.sin(6.283*N(n)*t)+.4*Math.sin(6.283*2*N(n)*t)))}
    for(let q=0;q<4;q++){add(t0+q*beat,.18,(t)=>.22*Math.exp(-t*24)*Math.sin(6.283*(48*t+18*(1-Math.exp(-t*30)))));let r=q*97+b;add(t0+(q+.5)*beat,.05,(t)=>{r=(r*16807+11)%2147483647;return .022*Math.exp(-t*90)*(r/1073741823-1)})}}
  let m=0;for(const x of o)m=Math.max(m,Math.abs(x));for(let k=0;k<len;k++)o[k]*=.85/m;fs.writeFileSync(f,wav(o,SR));return f}
