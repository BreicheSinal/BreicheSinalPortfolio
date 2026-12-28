import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X } from "lucide-react";

const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
const stack = ["NestJS API", "Angular", "Capacitor", "Supabase", "PostgreSQL", "Oracle Cloud", "Vercel"];
const otherWork = [
  { number: "02", type: "UNITY / GAME DEVELOPMENT", title: "Chomp", description: "Collect power-ups and dodge ghosts in a 3D maze I built in Unity.", link: "https://www.behance.net/gallery/226599393/Chomp-Unity3d", label: "Watch Chomp gameplay" },
  { number: "03", type: "3D / MOTION", title: "The Enchanted Chamber", description: "A medieval fantasy interior I modeled in 3ds Max and rendered with V-Ray.", link: "https://www.behance.net/gallery/219051683/The-Enchanted-Chamber", label: "View The Enchanted Chamber" },
];
const archive = [
  { heading: "Unity games", items: [
    { name: "Chomp", href: "https://www.behance.net/gallery/226599393/Chomp-Unity3d" },
    { name: "Saving Christmas", href: "https://www.behance.net/gallery/226601483/SavingChristmas" },
    { name: "Cannon Blast", href: "https://www.behance.net/gallery/226598465/Cannon-Blast-Unity3d" },
    { name: "Ball Coins", href: "https://www.behance.net/gallery/226601705/Ball-Coins" },
    { name: "Zombie War", href: "https://www.behance.net/gallery/226600085/ZombieWar" },
    { name: "Match the Colors", href: "https://www.behance.net/gallery/226600341/MatchTheColors-Unity2d" },
  ] },
  { heading: "3D & motion", items: [
    { name: "The Enchanted Chamber", href: "https://www.behance.net/gallery/219051683/The-Enchanted-Chamber" },
    { name: "Silent Echoes", href: "https://www.behance.net/gallery/220645935/Silent-Echoes" },
    { name: "Snowhaven", href: "https://www.behance.net/gallery/219055199/Snowhaven" },
    { name: "Chrome X", href: "https://www.behance.net/gallery/219054273/Chrome-X" },
    { name: "Red Thunder", href: "https://www.behance.net/gallery/219055907/Red-Thunder" },
    { name: "El Campeon", href: "https://www.behance.net/gallery/220647467/El-Campeon" },
  ] },
];

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();
  const transition = { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const };
  const enter = (delay: number) => reduced ? {} : {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { ...transition, delay },
  };
  const reveal = reduced ? {} : {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition,
  };
  const links = (
    <>
      {nav.map(item => (
        <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
      ))}
      <a className="nav-resume" href="/downloads/BreicheSinal.pdf" download onClick={() => setMenuOpen(false)}>
        Résumé <ArrowUpRight size={14} />
      </a>
    </>
  );
  return <div className="site-shell">
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Sinal Breiche, back to top">SINAL<span className="wordmark-dot">.</span>BREICHE</a>
      <nav className="nav-links" aria-label="Main navigation">
        {links}
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="nav-links mobile-nav"
            aria-label="Mobile navigation"
            initial={reduced ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
          >
            {links}
          </motion.nav>
        )}
      </AnimatePresence>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
    </header>

    <main id="top">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-topline"><span className="availability"><span className="status-dot" /> AVAILABLE FOR WORK</span><span>BASED IN BEIRUT, LEBANON</span></div>
          <div className="hero-main">
            <div className="hero-copy">
              <motion.p {...enter(0)} className="eyebrow">SOFTWARE DEVELOPER</motion.p>
              <motion.h1 {...enter(0.06)} id="hero-title">Sinal<br /><em>Breiche</em><span className="title-period">.</span></motion.h1>
              <motion.p {...enter(0.13)} className="hero-description">
                I’m building <a href="#athlinkk" className="underline underline-offset-4">athlinkk</a>,
                a sports network for players, clubs, and coaches.
                I also make Unity games and 3D environments.
              </motion.p>
              <motion.div {...enter(0.2)} className="hero-actions"><a className="button button-dark" href="#work">View projects <ArrowUpRight size={18} /></a><a className="text-link" href="#contact">Contact me <ArrowRight size={17} /></a></motion.div>
            </div>
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.9, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ ...transition, duration: 0.8 }}
              className="hero-art" aria-hidden="true"><div className="art-grid" /><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-core"><span>SB</span></div><span className="art-node node-one" /><span className="art-node node-two" /><span className="art-node node-three" /></motion.div>
          </div>
          <a className="scroll-cue" href="#work"><ArrowDown size={16} /> SELECTED WORK</a>
        </div>
      </section>

      <section className="work section-wrap" id="work" aria-labelledby="work-title">
        <SectionLabel number="01">PROJECTS</SectionLabel>
        <div className="section-heading-row"><motion.h2 {...reveal} id="work-title">Selected <em>work.</em></motion.h2></div>
        <motion.article {...reveal} id="athlinkk" className="featured-project">
          <div className="featured-visual"><div className="pitch-lines"><span className="pitch-midline" /><span className="pitch-circle" /></div><span className="pitch-label pitch-label-one">PLAYERS</span><span className="pitch-label pitch-label-two">COACHES</span><span className="pitch-label pitch-label-three">CLUBS</span><span className="pitch-point pitch-point-one" /><span className="pitch-point pitch-point-two" /><span className="pitch-point pitch-point-three" /><img className="project-logo" src="/athlinkk.svg" alt="athlinkk" width="144" height="144" /><span className="visual-index">01 — FEATURED PROJECT</span></div>
          <div className="featured-content"><div className="project-meta"><span>WEB & MOBILE</span><span>01 / 03</span></div><h3>athlinkk<span className="accent-period">.</span></h3><p className="featured-intro">athlinkk connects players with clubs and coaches.</p><div className="feature-divider" /><p className="feature-detail">The Angular web app and Capacitor mobile app share a NestJS API. Supabase handles sign-in, file storage, and the PostgreSQL database.</p><div className="stack-list">{stack.map(item => <span key={item}>{item}</span>)}</div><a className="project-link" href="https://www.athlinkk.com/" target="_blank" rel="noopener noreferrer">Visit athlinkk <ArrowUpRight size={19} /></a></div>
        </motion.article>
        <div className="other-work">{otherWork.map(project => <motion.article {...reveal} className="work-row" key={project.number}><span className="work-number">{project.number}</span><div><p className="work-type">{project.type}</p><h3>{project.title}</h3><p className="work-description">{project.description}</p></div><a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={project.label}><ArrowUpRight size={26} /></a></motion.article>)}</div>
        <div className="project-archive"><p className="archive-label">PROJECT ARCHIVE</p><div className="archive-columns">{archive.map(group => <div key={group.heading}><h4>{group.heading}</h4>{group.items.map(item => <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer">{item.name}<ArrowUpRight size={15} /></a>)}</div>)}</div></div>
        <a className="inline-link" href="https://www.behance.net/sinalbreiche" target="_blank" rel="noopener noreferrer">More creative work on Behance <ArrowUpRight size={17} /></a>
      </section>

      <motion.section {...reveal} className="about-band" id="about" aria-labelledby="about-title"><div className="section-wrap about-layout"><div><SectionLabel number="02">BACKGROUND</SectionLabel><h2 id="about-title">About <em>me.</em></h2></div><div className="about-content"><p className="about-lead">I studied computer science with a focus on graphics and animation.</p><p>At ITXI, I work on an AI voice and chat assistant for websites. In my own projects, I spend a lot of time on lighting in 3D scenes and how movement feels in a game.</p><div className="about-facts"><div><span>LOCATION</span><strong>Beirut, Lebanon</strong></div><div><span>FOCUS</span><strong>Web · Mobile · Games</strong></div></div></div></div></motion.section>

      <motion.section {...reveal} className="expertise section-wrap" aria-labelledby="expertise-title"><SectionLabel number="03">WHAT I DO</SectionLabel><h2 id="expertise-title">Technical <em>skills.</em></h2><div className="expertise-grid"><div><span>WEB & MOBILE</span><h3>Interfaces</h3><p>I use React and Angular for web apps and Capacitor for mobile apps.</p></div><div><span>BACKEND</span><h3>APIs and data</h3><p>I build APIs with Node.js and NestJS and use PostgreSQL to store application data.</p></div><div><span>GAMES & GRAPHICS</span><h3>Games and 3D art</h3><p>I write gameplay code in C#, render scenes in V-Ray, and animate in After Effects.</p></div></div><div className="skill-line"><span>TOOLS & TECHNOLOGIES</span><p>React <b>·</b> Angular <b>·</b> TypeScript <b>·</b> Next.js <b>·</b> Node.js <b>·</b> Supabase <b>·</b> Unity <b>·</b> C#</p></div></motion.section>

      <motion.section {...reveal} className="experience-band" id="experience" aria-labelledby="experience-title"><div className="section-wrap"><SectionLabel number="04">RÉSUMÉ</SectionLabel><h2 id="experience-title">Work and <em>training.</em></h2><div className="timeline-row"><span>2025 — PRESENT</span><div><h3>Software Developer <span>· ITXI</span></h3>
            <p>
              I’m working on an AI assistant that learns from a website’s content and
              answers visitors’ questions in their own language by voice or text.
              The admin dashboard lets site owners choose which pages it uses,
              review conversations, adjust its tone, and control who can use it.
            </p></div><span>BEIRUT, LEBANON</span></div><div className="timeline-row"><span>2024 — 2025</span><div><h3>Full Stack Web Development <span>· SE Factory</span></h3><p>I spent eight weeks on workshops and coding projects, then four weeks building my final project.</p></div><span>BEIRUT, LEBANON</span></div><a className="inline-link" href="/downloads/BreicheSinal.pdf" download>Download full résumé <ArrowUpRight size={17} /></a></div></motion.section>

      <motion.section {...reveal} className="contact section-wrap" id="contact" aria-labelledby="contact-title"><SectionLabel number="05">CONTACT</SectionLabel><h2 id="contact-title">Get in <em>touch.</em></h2><a className="contact-email" href="mailto:sinalbreiche@gmail.com">sinalbreiche@gmail.com <ArrowUpRight size={30} /></a><div className="contact-socials"><a href="https://github.com/BreicheSinal" target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub</a><a href="https://linkedin.com/in/sinalbreiche" target="_blank" rel="noopener noreferrer"><Linkedin size={17} /> LinkedIn</a><a href="mailto:sinalbreiche@gmail.com"><Mail size={17} /> Email</a></div></motion.section>
    </main>
    <footer className="footer"><span>© {new Date().getFullYear()} SINAL BREICHE</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>;
}
