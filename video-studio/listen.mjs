// Transcribe finished videos offline to check the voice: node listen.mjs web/google-ads tiktok/google-ads
import {pipeline,env} from '@huggingface/transformers';import {execFileSync} from 'node:child_process';import path from 'node:path';import ffmpeg from 'ffmpeg-static';
env.cacheDir=process.env.STUDIO_CACHE;const p=await pipeline('automatic-speech-recognition','onnx-community/whisper-base.en',{dtype:'q8'});
for(const f of process.argv.slice(2)){const b=execFileSync(ffmpeg,['-loglevel','error','-i',path.join(process.env.STUDIO_WORK,'dist',f+'.mp4'),'-ar','16000','-ac','1','-f','f32le','-'],{maxBuffer:1e9});const a=new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length));const r=await p(a,{chunk_length_s:30,stride_length_s:5});console.log(f+':',r.text)}
