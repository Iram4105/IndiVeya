import { Compass, Menu, Search } from "lucide-react";
import { Link, Outlet } from "react-router-dom";
export default function AppLayout() {
 return <div className="min-h-screen">
  <header className="site-header"><div className="page-shell flex h-20 items-center justify-between gap-5">
   <Link to="/" className="brand-mark" aria-label="IndiVeya home"><span className="brand-symbol"><Compass size={21} /></span><span>Indi<span className="brand-accent">Veya</span></span></Link>
   <nav className="hidden items-center gap-8 text-sm font-medium text-ink/75 md:flex" aria-label="Main navigation"><a href="#discover">Discover</a><a href="#categories">Categories</a><a href="#about">Our story</a></nav>
   <div className="flex items-center gap-2"><button className="icon-button" type="button" aria-label="Search coming soon" title="Search will be added in a later phase"><Search size={19} /></button><button className="icon-button md:hidden" type="button" aria-label="Open menu"><Menu size={20} /></button><span className="hidden rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink/60 sm:inline-flex">A new way to explore India</span></div>
  </div></header>
  <main><Outlet /></main>
  <footer className="border-t border-line bg-paper"><div className="page-shell flex flex-col gap-3 py-8 text-sm text-ink/60 sm:flex-row sm:items-center sm:justify-between"><span className="font-semibold text-ink">IndiVeya <span className="font-normal">· Discover. Explore. Belong.</span></span><span>Made for curious minds and meaningful journeys across India.</span></div></footer>
 </div>;
}