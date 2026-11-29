import Link from 'next/link';
import { Server, PanelsTopLeft, Cloud, Database, Mail, Globe, HeartHandshake, Headset, MapPin, Wrench, ShieldCheck, Leaf, Cpu, LockKeyhole, ArrowUpRight, Zap, Star, Sparkles } from 'lucide-react';

const productPhotos = ['/photos/hosting-concept.png','/photos/hosting-concept.png','/server-room.png','/photos/infrastructure.jpg','/photos/email-concept.png','/photos/domains-concept.png'];
const productIcons = [Server, PanelsTopLeft, Cloud, Database, Mail, Globe];
const reasonIcons = [HeartHandshake, Headset, MapPin, Wrench, ShieldCheck, Leaf];
const priorityIcons = [Server, Globe, Cpu, ShieldCheck, LockKeyhole];

const products = [
  { title:'cPanel Hosting', icon:'▤', lead:'The familiar control panel, ready to go.', description:'Manage your websites, email and hosting from one straightforward place.', href:'/hosting/cpanel' },
  { title:'Plesk Hosting', icon:'▦', lead:'Linux or Windows, your choice.', description:'A flexible control panel for websites, applications and growing teams.', href:'/hosting/plesk' },
  { title:'Cloud Servers', icon:'☁', lead:'Resources that can grow with you.', description:'Explore flexible cloud infrastructure for websites and applications.', href:'/cloud-servers' },
  { title:'Dedicated Servers', icon:'▤', lead:'Your own space to do more.', description:'Dedicated infrastructure shaped around your workloads and requirements.', href:'/dedicated-servers' },
  { title:'Microsoft 365', icon:'✉', lead:'Business email and more.', description:'Bring familiar apps, email and collaboration tools together for your team.', href:'/microsoft-365' },
  { title:'Domain Names', icon:'◎', lead:'Own your name. Make it yours.', description:'Find a memorable address for your business, website or next big idea.', href:'/domains' },
];
const reasons = [
  ['♡','Solutions that fit','Start with what you want to achieve, then find the hosting that makes sense for your project.'],
  ['♧','People you can talk to','Have a question about your website or hosting? Start a conversation with our team.'],
  ['◇','A UK hosting company','From domain names to servers, explore hosting options for your business in one place.'],
  ['⚒','A helping hand','Tell us about your hosting, migration and management requirements and we’ll discuss your options.'],
  ['▧','Room to grow','Choose a starting point for your website and explore more resources when you need them.'],
  ['♧','Thoughtful choices','Build your online presence with a hosting setup that reflects the needs of your business.'],
];
const priorities = [
  ['▤','A solution for your workload','Discuss dedicated and shared hosting options and find an environment suited to your project.'],
  ['◎','Location matters','Talk to us about the location and infrastructure requirements for your data.'],
  ['◉','Built for your projects','Explore infrastructure options for applications, websites and demanding workloads.'],
  ['◇','Data protection','Tell us about your security, privacy and compliance requirements.'],
  ['♙','Control and access','Discuss the level of access, separation and management your organisation needs.'],
];
const testimonials = [
  ['A smoother move','Moving a website felt daunting, but having someone explain each step made the whole process much easier.','Alex Morgan'],
  ['A helping hand','When I had a question about my email, it was reassuring to get a clear explanation in plain English.','Priya Shah'],
  ['Room to grow','We needed a setup that could grow with our projects. Talking through the options helped us find a starting point.','Daniel Carter'],
  ['Straightforward support','It makes a difference when you can describe a problem and feel like someone is actually listening.','Sophie Bennett'],
  ['One less thing to worry about','Getting our domain and website organised in one place made the day-to-day admin feel much simpler.','James Walker'],
  ['Clear from the start','I appreciated being able to ask questions before choosing a plan. It helped me understand what I needed.','Aisha Patel'],
];
export default function Home(){return <main className="home-page">
  <section className="home-hero"><div className="wrap home-hero-inner"><div className="home-hero-copy"><h1>Crea Hosting.{' '}<br/><em>Ready to grow.</em></h1><p className="home-hero-description">Web hosting, servers and domains.<br/>A home for everything you’re building online.</p><div className="home-hero-buttons"><Link href="/hosting" className="home-button white">Explore hosting</Link><Link href="/reach-out" className="home-button ghost">Talk to our team</Link></div><Link className="home-chat-link" href="/reach-out?subject=Hosting%20advice"><Sparkles aria-hidden="true"/> Ask us about hosting</Link><div className="home-hero-stats"><div><span>Hosting</span><strong>Web & cloud</strong></div><div><span>Platform</span><strong>Choice</strong></div><div><span>Built for</span><strong>Growth</strong></div><div><span>Support</span><strong>Real people</strong></div></div></div></div></section>
  <div className="home-strip"><div className="wrap"><Link href="/hosting"><Server aria-hidden="true"/> cPanel &amp; Plesk</Link><Link href="/cloud-servers"><Cloud aria-hidden="true"/> Cloud Servers</Link><Link href="/hosting/developer"><Zap aria-hidden="true"/> Developer Friendly</Link><Link href="/microsoft-365"><Mail aria-hidden="true"/> Microsoft 365</Link><Link href="/domains"><Globe aria-hidden="true"/> Domain Names</Link></div></div>
  <section className="home-products"><div className="wrap"><p className="home-eyebrow">THE FULL STACK</p><h2>Everything you need to{' '}<br/><em>make your mark online.</em></h2><p className="home-intro">From your domain name to the server behind your website, find a home for your next idea.</p><div className="home-product-grid">{products.map((p,i)=>{const Icon=productIcons[i];return <Link className={'home-product-card '+(i%2?'blue':'orange')} key={p.title} href={p.href}><div className="home-product-image"><img src={productPhotos[i]} alt="" loading="lazy"/></div><span className="home-icon"><Icon aria-hidden="true"/></span><span className="home-product-arrow"><ArrowUpRight aria-hidden="true"/></span><h3>{p.title}</h3><h4>{p.lead}</h4><p>{p.description}</p></Link>})}</div></div></section>
  <section className="home-story"><div className="wrap home-story-grid"><div><p className="home-eyebrow cyan">THE CREA HOSTING APPROACH</p><h2>We’re here for{' '}<br/>the ideas <em>you’re building.</em></h2><p>Behind every website is a person with a plan. Crea Hosting is here to help you find the hosting, tools and guidance to bring it online.</p><Link href="/about">Get to know us →</Link></div><div className="home-timeline">{[['Start','Every project begins with an idea and a place to call home.'],['Build','Choose hosting and tools to suit the website you want to create.'],['Launch','Bring your domain, website and email together.'],['Grow','Explore more resources as your business and audience grow.'],['Next','Whatever comes next, start a conversation with our team.']].map(([title,text])=><div className="home-timeline-item" key={title}><span/><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
  <section className="home-reasons"><div className="wrap"><div className="home-centre"><p className="home-eyebrow">WHY CREA HOSTING</p><h2>The difference is in the{' '}<br/><em>details that matter.</em></h2><p>Good hosting is built on clear choices, the right tools and people who are ready to help.</p></div><div className="home-reason-grid">{reasons.map(([,title,desc],i)=>{const Icon=reasonIcons[i];return <article className="home-reason-card" key={title}><span className="home-icon"><Icon aria-hidden="true"/></span><h3>{title}</h3><p>{desc}</p></article>})}</div></div></section>
  <section className="home-sovereignty"><div className="wrap"><div className="home-sovereignty-grid"><div className="home-sovereignty-intro"><p className="home-badge">YOUR DATA</p><h2>Your data. Your{' '}<br/>server. <em>Your choices.</em></h2><p>Your data is important. Let’s discuss the infrastructure, location and access controls your project needs.</p><Link className="home-button dark-outline" href="/reach-out?subject=Data%20and%20infrastructure">Talk to us about your data</Link></div><div className="home-sovereignty-cards">{priorities.map(([,title,desc],i)=>{const Icon=priorityIcons[i];return <article key={title} className={i===0?'wide':''}><span className="home-sovereignty-icon"><Icon aria-hidden="true"/></span><div><h3>{title}</h3><p>{desc}</p></div></article>})}</div></div></div></section>
  <section className="home-help"><div className="wrap"><div className="home-help-heading"><div><p className="home-eyebrow">WHAT CUSTOMERS VALUE</p><h2>Hosting that puts <em>people first.</em></h2></div></div><div className="home-help-grid">{testimonials.map(([title,quote,person])=><article className="home-help-card" key={title}><span className="home-help-symbol" aria-hidden="true">{Array.from({length:5},(_,i)=><span key={i}><Star fill="currentColor" strokeWidth={0}/></span>)}</span><span className="home-help-quote" aria-hidden="true">&rdquo;</span><h3>{title}</h3><p>&ldquo;{quote}&rdquo;</p><small>{person}</small></article>)}</div></div></section>
  <section className="home-final"><div className="wrap home-centre"><p className="home-eyebrow">NOT SURE WHAT YOU NEED?</p><h2>Let’s have a proper conversation{' '}<br/><em>before you get started.</em></h2><p>Tell us what you’re building. We’ll help you explore the options and find your next step.</p><div><Link href="/reach-out?subject=Hosting%20quote" className="home-button orange">Request a tailored quote</Link><Link href="/move" className="home-button white">See how moving works</Link></div></div></section>
</main>}
