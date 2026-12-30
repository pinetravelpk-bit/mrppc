// Offline voiceover (Kokoro, Apache-2.0). Produces a WAV plus word timings per video. Results are cached by text.
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
import {env,StyleTextToSpeech2Model,AutoTokenizer} from '@huggingface/transformers';
export const WORK=process.env.STUDIO_WORK||path.resolve('work');env.cacheDir=process.env.STUDIO_CACHE||path.join(WORK,'models');
export const VOICES={web:{voice:'af_heart',speed:1.0},tiktok:{voice:'am_michael',speed:1.12}};
// The name is set in phonemes, because no English spelling is read correctly.
const NAME=process.env.NAME||'sˈaɪjɪd mʊdˈʌsɪɹ ʃˈɑː';
const SAY=[[/Syed Mudassir Shah/g,'Sigh-yid Moo-dussir Shah'],[/\bSyed\b/g,'Sigh-yid'],[/MrPPC\.pk/gi,'mister P P C dot P K'],[/0343 5853835/g,'zero three four three. Five eight five. Three eight three five'],[/\bPPC\b/g,'P P C'],[/\bTACoS\b/g,'tackoss'],[/\bACoS\b/g,'A-coss'],[/\bB2B\b/g,'B to B'],[/\bUET\b/g,'U E T'],[/\bGA4\b/g,'G A four'],[/\bF-(\d+)/g,'F $1'],[/\bG-(\d+)/g,'G $1'],[/\bE-(\d+)/g,'E $1'],[/Rs (\d[\d,]*)/g,'$1 rupees'],[/&/g,'and'],[/\bvs\b/g,'versus'],[/\bAI\b/g,'A I']];
export const speakable=s=>SAY.reduce((a,[r,t])=>a.replace(r,t),s.replace(/\*/g,''));
const named=t=>(ph,o)=>t(ph.replace(/sˈaɪjˈɪd/g,NAME.split(' ')[0]).replace(/mˈuːdˈʌsɪɹ/g,NAME.split(' ')[1]),o);
export const SR=24000;let tts;
async function engine(){if(!tts){const {KokoroTTS}=await import('kokoro-js');const id='onnx-community/Kokoro-82M-v1.0-ONNX',n=+(process.env.THREADS||4);tts=new KokoroTTS(await StyleTextToSpeech2Model.from_pretrained(id,{dtype:process.env.DTYPE||'fp32',device:'cpu',session_options:{intraOpNumThreads:n,interOpNumThreads:1}}),named(await AutoTokenizer.from_pretrained(id)))}return tts}
const trim=a=>{const th=.012;let i=0,j=a.length-1;while(i<j&&Math.abs(a[i])<th)i++;while(j>i&&Math.abs(a[j])<th)j--;return a.slice(Math.max(0,i-400),Math.min(a.length,j+1400))};
export async function sentence(text,ver){const v=VOICES[ver];const key=crypto.createHash('md5').update((/Sigh-yid/.test(speakable(text))?NAME:'')+v.voice+v.speed+speakable(text)).digest('hex').slice(0,16);const dir=path.join(WORK,'tts');fs.mkdirSync(dir,{recursive:true});const f=path.join(dir,key+'.f32');
  if(fs.existsSync(f)){const b=fs.readFileSync(f);return new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))}
  if(process.env.DRY)return new Float32Array(Math.round(SR*(.35+speakable(text).length*.062)));
  const r=await (await engine()).generate(speakable(text),{voice:v.voice,speed:v.speed});const a=trim(r.audio);fs.writeFileSync(f,Buffer.from(a.buffer,a.byteOffset,a.byteLength));return a}
export function wav(samples,sr=SR){const b=Buffer.alloc(44+samples.length*2);b.write('RIFF',0);b.writeUInt32LE(36+samples.length*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(sr,24);b.writeUInt32LE(sr*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(samples.length*2,40);for(let i=0;i<samples.length;i++)b.writeInt16LE(Math.max(-1,Math.min(1,samples[i]))*32767|0,44+i*2);return b}
export async function track(scenes,ver){const gap=ver==='web'?.26:.12,pad=ver==='web'?.5:.22,lead=ver==='web'?.35:.05;let t=0;const parts=[],out=[];
  for(const [si,s] of scenes.entries()){const start=t;const words=[];t+=si?lead*.6:lead;
    const sents=splitSent(s.say);
    for(const [i,q] of sents.entries()){const a=await sentence(q,ver);const dur=a.length/SR;parts.push([t,a]);const ws=q.trim().split(/\s+/);const wt=ws.map(w=>speakable(w).replace(/[^\w ]/g,'').length+1.6+(w.match(/\d/g)||[]).length*3.4);const sum=wt.reduce((x,y)=>x+y,0);let c=t+.03;const span=dur-.09;ws.forEach((w,k)=>{const e=c+span*wt[k]/sum;words.push({w,s:c,e});c=e});t+=dur+(i<sents.length-1?gap:0)}
    t+=pad+(si===scenes.length-1?(ver==='web'?1.6:.9):0);out.push({start,dur:t-start,words})}
  const all=new Float32Array(Math.ceil(t*SR));for(const [o,a] of parts){const k=Math.floor(o*SR);for(let i=0;i<a.length&&k+i<all.length;i++)all[k+i]+=a[i]}
  return {samples:all,scenes:out,total:t}}
export function splitSent(s){return s.replace(/([.!?])\s+(?=[A-Z0-9"])/g,'$1\u0001').split('\u0001').filter(Boolean)}
export async function free(){if(tts){await tts.model.dispose();tts=null}}
