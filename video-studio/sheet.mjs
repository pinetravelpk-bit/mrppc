// Contact sheet of stills: node sheet.mjs <web|tiktok> <out.jpg> id,id
import {execFileSync} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';import ffmpeg from 'ffmpeg-static';
const [,,v,out,ids]=process.argv;const D=path.join(process.env.STUDIO_WORK,'tmp');const fsx=ids.split(',').flatMap(id=>fs.readdirSync(D).filter(f=>f.startsWith(id+'-'+v+'-')&&f.endsWith('.jpg')).sort().map(f=>path.join(D,f)));
const cols=v==='web'?3:5,w=v==='web'?640:360,h=v==='web'?360:640,n=fsx.length;const a=[];for(const f of fsx)a.push('-i',f);
const l=fsx.map((_,i)=>`${(i%cols)*w}_${Math.floor(i/cols)*h}`).join('|');
execFileSync(ffmpeg,['-y','-loglevel','error',...a,'-filter_complex',fsx.map((_,i)=>`[${i}:v]scale=${w}:${h}[s${i}]`).join(';')+';'+fsx.map((_,i)=>`[s${i}]`).join('')+`xstack=inputs=${n}:layout=${l}:fill=gray`,'-frames:v','1','-q:v','3',path.join(D,out)]);console.log(n,'stills');
