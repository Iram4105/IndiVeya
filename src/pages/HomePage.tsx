import { ArrowRight, BookOpen, Coffee, Compass, MapPin, Sparkles } from "lucide-react";
const categories = [
 {title:"Food & Cafes",detail:"Local flavours, hidden cafes and food trails",icon:Coffee},
 {title:"Places to Visit",detail:"Heritage, nature and unforgettable escapes",icon:Compass},
 {title:"Locations",detail:"Neighbourhoods, markets and local favourites",icon:MapPin},
 {title:"Blogs & Stories",detail:"Experiences and guides from curious explorers",icon:BookOpen}
];
export default function HomePage() {
 return <>
  <section className="hero-section" id="discover"><div className="page-shell grid min-h-[620px] items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr]">
   <div className="max-w-2xl"><div className="eyebrow"><Sparkles size={14} /> INDIA, THROUGH A DIFFERENT LENS</div>
    <h1 className="mt-7 font-display text-5xl leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl">Find your next <span className="text-terracotta">story</span> in India.</h1>
    <p className="mt-7 max-w-xl text-lg leading-8 text-ink/65">From a tiny neighbourhood cafe to a centuries-old wonder, discover the places, flavours and people that make every corner of India worth exploring.</p>
    <a className="primary-button mt-9" href="#categories">Start exploring <ArrowRight size={17} /></a>
    <p className="mt-5 text-xs font-medium tracking-wide text-ink/45">FOOD · PLACES · FASHION · LIFESTYLE · STORIES</p>
   </div>
   <div className="hero-art" aria-label="Decorative illustration representing travel across India"><div className="hero-art-sun" /><div className="hero-art-arch"><div className="hero-art-inner"><span className="hero-art-label">A land of a million stories</span><span className="hero-art-number">IN / 01</span></div></div><div className="hero-art-stamp">DISCOVER<br />SOMETHING<br />UNEXPECTED</div><div className="hero-art-caption">THE JOURNEY STARTS HERE <span>✳</span></div></div>
  </div></section>
  <section className="page-shell py-24" id="categories"><div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow">EXPLORE YOUR WAY</p><h2 className="section-title mt-3">What are you curious about?</h2></div><span className="text-sm text-ink/50">Six worlds. Endless discoveries.</span></div>
   <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{categories.map(({title,detail,icon:Icon},index)=><article className="category-card" key={title}><div className="mb-8 flex items-center justify-between"><span className="category-icon"><Icon size={21} /></span><span className="text-xs font-semibold text-ink/35">0{index+1}</span></div><h3 className="font-display text-2xl text-ink">{title}</h3><p className="mt-3 text-sm leading-6 text-ink/60">{detail}</p><span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-terracotta">Explore <ArrowRight size={15} /></span></article>)}</div>
  </section>
  <section className="border-y border-line bg-sand/55" id="about"><div className="page-shell grid gap-6 py-16 md:grid-cols-[1fr_auto] md:items-center"><div><p className="eyebrow">MORE THAN A DESTINATION GUIDE</p><h2 className="section-title mt-3 max-w-2xl">Every place has a story. Every story can lead somewhere.</h2><p className="mt-4 max-w-2xl leading-7 text-ink/60">IndiVeya brings blogs, real-world locations and an interactive map together, so inspiration can become your next discovery.</p></div><span className="rounded-full border border-terracotta/25 bg-white/70 px-5 py-3 text-sm font-semibold text-terracotta">Discover · Explore · Belong</span></div></section>
 </>;
}