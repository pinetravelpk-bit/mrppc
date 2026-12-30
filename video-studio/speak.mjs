// Pre-generate and cache the voice for every script, so rendering is quick afterwards.
import {ALL} from './topics.mjs';const TOPICS=await ALL();import {sentence,splitSent} from './voice.mjs';
const only=process.argv[2]?.split(',');let n=0,s=0;for(const v of ['web','tiktok'])for(const T of TOPICS){if(only&&!only.includes(T.id))continue;for(const c of v==='web'?T.web:T.tt)for(const q of splitSent(c.say)){s+=(await sentence(q,v)).length/24000;n++}}console.log(n,'sentences',(s/60).toFixed(1),'min')
