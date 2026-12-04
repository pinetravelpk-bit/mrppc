import Link from 'next/link';
import {projects,industries} from '@/lib/portfolio';

// Compact "recent work" strip for the home page; links through to /portfolio/.
const PICK=['hirecook','txmed','pinetravel','meralawyer'];
export default function PortfolioStrip(){const list=PICK.map(s=>projects.find(p=>p.slug===s)).filter(Boolean);
  return <section className="section pf-strip"><div className="wrap">
    <div className="section-heading reveal"><div><p className="eyebrow">RECENT WORK</p><h2>Websites built for<br/><span>ad traffic.</span></h2></div><Link className="text-link" href="/portfolio/">See all {projects.length} projects</Link></div>
    <div className="pf-strip-grid">{list.map(p=>{const i=industries.find(x=>x.id===p.industry);return <Link key={p.slug} href="/portfolio/#projects" className="pf-strip-card reveal" style={{'--c':i.color}}>
      <div className="pf-browser"><div className="pf-bar"><i/><i/><i/><span>{p.name}</span></div><img src={`/portfolio/${p.slug}.webp`} alt={`${p.name} website homepage`} width="1440" height="900" loading="lazy" decoding="async"/></div>
      <div className="pf-strip-text"><span>{i.label} · {p.location}</span><b>{p.name}</b></div></Link>})}</div>
  </div></section>}
