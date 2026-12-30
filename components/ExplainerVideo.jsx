import videos from '@/lib/videos.json';
import {siteUrl} from '@/lib/services';
import {JsonLd,orgId} from '@/lib/schema';

const clock=s=>`${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,'0')}`;

// Explainer video for a page. Files live on the server in /videos/, outside the repo (see video-studio/README.md).
export default function ExplainerVideo({id,inPost=false}){
  const v=videos[id];if(!v)return null;
  const src=ext=>`/videos/${id}.${ext}?v=${v.v}`;
  const schema={'@context':'https://schema.org','@type':'VideoObject',name:v.title,description:v.description,thumbnailUrl:[`${siteUrl}${src('webp')}`],uploadDate:v.date,duration:`PT${Math.round(v.seconds)}S`,contentUrl:`${siteUrl}${src('mp4')}`,transcript:v.transcript,inLanguage:'en',publisher:{'@id':orgId}};
  const player=<div className="explainer-frame"><video controls playsInline preload="none" poster={src('webp')} width="1920" height="1080" aria-label={`Video: ${v.title}`}><source src={src('mp4')} type="video/mp4"/><track kind="captions" srcLang="en" label="English" src={src('vtt')}/></video></div>;
  const script=<details className="explainer-transcript"><summary>Read the transcript</summary><p>{v.transcript}</p></details>;
  if(inPost)return <div className="explainer-post"><JsonLd data={schema}/><p className="explainer-label">Watch the {Math.round(v.seconds)} second version</p>{player}{script}</div>;
  return <section className="explainer" aria-label="Explainer video"><JsonLd data={schema}/><div className="wrap explainer-grid"><div><p className="eyebrow">WATCH · {clock(v.seconds)}</p><h2>{v.title}</h2><p>{v.description}</p>{script}</div>{player}</div></section>;
}
