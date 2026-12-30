import ExplainerVideo from '@/components/ExplainerVideo';
import Link from 'next/link';
import {projects,industries} from '@/lib/portfolio';
import {siteUrl} from '@/lib/services';
import PortfolioGrid from '@/components/PortfolioGrid';
import SeoContent from '@/components/SeoContent';
import {JsonLd,breadcrumbSchema,orgId} from '@/lib/schema';

const title='Portfolio: Ad-Ready Websites We Have Built';
const description='17 websites for clinics, staffing agencies, travel companies, legal and education brands in Pakistan and the USA, each built so paid ad traffic turns into enquiries.';
export const metadata={title,description,alternates:{canonical:'/portfolio/'},openGraph:{title:`${title} | MrPPC.pk`,description,url:'/portfolio/',images:['/portfolio/hirecook.webp']}};

const IC='https://inventiveclicks.com/';
const markets=[...new Set(projects.map(p=>p.market))];

export default function Portfolio(){const hero=['pinetravel','txmed','hirecook','kaghannaran'];
  return <main id="main" className="portfolio-page">
    <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage','@id':`${siteUrl}/portfolio/#page`,url:`${siteUrl}/portfolio/`,name:title,description,publisher:{'@id':orgId},mainEntity:{'@type':'ItemList',numberOfItems:projects.length,itemListElement:projects.map((p,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'CreativeWork',name:`${p.name} website`,description:p.summary,image:`${siteUrl}/portfolio/${p.slug}.webp`,locationCreated:p.location,genre:industries.find(x=>x.id===p.industry).label,creator:{'@type':'Organization',name:'Inventive Clicks',url:IC}}}))}}}/>
    <JsonLd data={breadcrumbSchema([['Home','/'],['Portfolio','/portfolio/']])}/>

    <section className="pf-hero"><div className="wrap pf-hero-grid">
      <div><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span>Portfolio</div>
        <p className="eyebrow">PORTFOLIO</p>
        <h1>Websites built for <span>the click after the ad.</span></h1>
        <p className="inner-intro">An ad only buys the visit. What happens next depends on the page. These are websites built for clinics, staffing agencies, travel brands, academies and legal services, each planned around the one action a visitor should take.</p>
        <div className="actions"><a href="#projects" className="button">See the projects</a><Link href="/contact/" className="button outline">Get a free PPC audit</Link></div>
      </div>
      <div className="pf-stack" aria-hidden="true">{hero.map((s,i)=><img key={s} src={`/portfolio/${s}.webp`} alt="" width="1440" height="900" className={`s${i}`}/>)}</div>
    </div></section>

    <section className="pf-stats"><div className="wrap">
      <div><strong>{projects.length}</strong><span>Live websites</span></div>
      <div><strong>{industries.length}</strong><span>Industries</span></div>
      <div><strong>{markets.length}</strong><span>Markets: Pakistan, USA and international</span></div>
      <div><strong>3</strong><span>Build stacks: WordPress, Next.js and custom code</span></div>
    </div></section>

    <ExplainerVideo id="portfolio"/><section className="section light" id="projects"><div className="wrap">
      <div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Built for real businesses.<br/><span>Ready for real ad traffic.</span></h2></div><p>Filter by industry. Tap a screenshot to see it larger.<br/>Each card shows the main conversion and the ad platforms that suit that kind of site.</p></div>
      <PortfolioGrid projects={projects} industries={industries}/>
      <p className="pf-credit">Websites designed and developed by <a href={IC} target="_blank" rel="noopener">Inventive Clicks</a>. Ad platform suggestions are Syed Mudassir Shah's view of what suits each type of business, not a list of campaigns run.</p>
    </div></section>

    <SeoContent blocks={[
      {type:'cards',tone:'dark',cols:4,eyebrow:'WHAT MAKES A WEBSITE AD-READY',h2:'What I look for before sending ad traffic to a page.',paras:['You can pay for the best ad in the world and still lose the customer on the landing page. These are the basics I look for before I put a client\'s budget behind any page.'],items:[['Message match','The page repeats what the ad promised. Someone who clicks "cook in Bahria Town" lands on a page about cooks in Bahria Town, not the homepage.'],['One tap to contact','Call and WhatsApp buttons are visible on mobile without scrolling, because in Pakistan most leads still start with a call or a chat.'],['Tracking on every action','Forms, calls, WhatsApp taps and bookings can each be measured, so ad platforms learn from real leads instead of clicks.'],['Fast on mobile data','Light pages that load quickly on a phone, since a slow page wastes the click you already paid for.']]},
      {type:'cta',eyebrow:'HAVE A WEBSITE ALREADY?',title:'Let\'s make your ads and your website work together.',text:'Call or WhatsApp 0343 5853835. I will review your ad account and your landing pages together and show you where visitors are dropping off.'}
    ]}/>
  </main>}
