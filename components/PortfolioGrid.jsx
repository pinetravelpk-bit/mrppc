'use client';
// Portfolio grid with industry filter and a large-view dialog. Data comes from lib/portfolio.js.
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {platforms} from '@/lib/platforms';
import {services} from '@/lib/services';

const svcName=slug=>services.find(s=>s.slug===slug)?.name||slug;

function Channels({list}){return <ul className="pf-channels" aria-label="Ad platforms that suit this site">{list.map(c=>{const p=platforms[c];return <li key={c}><Link href={`/services/${c}/`} style={{'--a':p?.accent}} title={svcName(c)}><b>{p?.mark}</b>{svcName(c)}</Link></li>})}</ul>}

function Browser({p,eager}){return <div className="pf-browser"><div className="pf-bar"><i/><i/><i/><span>🔒 {p.name}</span></div><img src={`/portfolio/${p.slug}.webp`} alt={`${p.name} website homepage`} width="1440" height="900" loading={eager?'eager':'lazy'} decoding="async"/></div>}

export default function PortfolioGrid({projects,industries}){
  const [filter,setFilter]=useState('all');
  const [open,setOpen]=useState(null);
  const dlg=useRef(null);
  const ind=id=>industries.find(i=>i.id===id);
  const counts=Object.fromEntries(industries.map(i=>[i.id,projects.filter(p=>p.industry===i.id).length]));
  const shown=filter==='all'?projects:projects.filter(p=>p.industry===filter);

  useEffect(()=>{const d=dlg.current;if(!d)return;if(open&&!d.open)d.showModal();if(!open&&d.open)d.close()},[open]);
  const current=projects.find(p=>p.slug===open);

  return <>
    <div className="pf-filter" role="group" aria-label="Filter projects by industry">
      <button type="button" aria-pressed={filter==='all'} onClick={()=>setFilter('all')}>All projects <span>{projects.length}</span></button>
      {industries.map(i=><button type="button" key={i.id} aria-pressed={filter===i.id} style={{'--c':i.color}} onClick={()=>setFilter(i.id)}><i/>{i.label} <span>{counts[i.id]}</span></button>)}
    </div>

    <div className="pf-grid">{shown.map((p,n)=>{const i=ind(p.industry);return <article key={p.slug} className={`pf-card${p.self?' self':''}`} style={{'--c':i.color}}>
      <button type="button" className="pf-shot" onClick={()=>setOpen(p.slug)} aria-label={`View ${p.name} larger`}><Browser p={p} eager={n<3}/><span className="pf-zoom">View larger</span></button>
      <div className="pf-body">
        <div className="pf-meta"><span className="pf-ind">{i.label}</span><span>{p.build}</span></div>
        <h3>{p.name}{p.self&&<em>You are here</em>}</h3>
        <p className="pf-loc">📍 {p.location}</p>
        <p className="pf-sum">{p.summary}</p>
        <p className="pf-goal"><b>Main conversion</b>{p.goal}</p>
        <ul className="pf-ready">{p.ready.map(r=><li key={r}>{r}</li>)}</ul>
        <Channels list={p.channels}/>
      </div>
    </article>})}</div>

    <dialog ref={dlg} className="pf-dialog" onClose={()=>setOpen(null)} onClick={e=>{if(e.target===dlg.current)setOpen(null)}} aria-label={current?`${current.name} preview`:'Project preview'}>
      {current&&<div className="pf-dlg-inner" style={{'--c':ind(current.industry).color}}>
        <button type="button" className="pf-close" onClick={()=>setOpen(null)} aria-label="Close preview">✕</button>
        <Browser p={current} eager/>
        <div className="pf-dlg-text"><span className="pf-ind">{ind(current.industry).label}</span><h3>{current.name}</h3><p className="pf-loc">📍 {current.location} · {current.build}</p><p>{current.summary}</p><Channels list={current.channels}/></div>
      </div>}
    </dialog>
  </>}
