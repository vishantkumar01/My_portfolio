import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SceneFallback from '../three/SceneFallback';
import { Arrow } from '../components/ui/Icons';
import { ProjectPreview } from '../components/projects/ProjectPreview';
import { homeWork, marqueeTech, projects, site, stats } from '../data/portfolio';
import { gsap, useGSAP } from '../animations/gsap';

const HeroScene = lazy(() => import('../three/HeroScene'));

function formatIndiaTime() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(new Date());
}

function useIndiaTime() {
  const [time, setTime] = useState(formatIndiaTime);
  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatIndiaTime()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  return time;
}

function TechMarquee() {
  const loop = [...marqueeTech, ...marqueeTech];
  return (
    <div className="marquee" aria-label="Technology stack">
      <div className="marquee-track">
        {loop.map((tech, index) => <span className="m-item" key={`${tech}-${index}`}>{tech}</span>)}
      </div>
    </div>
  );
}

export default function Home() {
  const clock = useIndiaTime();
  const heroRef = useRef(null);
  const [featured, second, third] = homeWork.map((id) => projects.find((p) => p.id === id));

  useGSAP(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const compact = window.matchMedia('(max-width: 820px)').matches;
    if (!fine || reduced || compact) return undefined;

    let current = null;
    let xTo;
    let yTo;
    const move = (event) => {
      const scene = heroRef.current?.querySelector('.scene-shell');
      if (!scene) return;
      if (scene !== current) {
        current = scene;
        xTo = gsap.quickTo(scene, 'x', { duration: 0.7, ease: 'power3.out' });
        yTo = gsap.quickTo(scene, 'y', { duration: 0.7, ease: 'power3.out' });
      }
      xTo((event.clientX / window.innerWidth - 0.5) * 14);
      yTo((event.clientY / window.innerHeight - 0.5) * 10);
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => {
      window.removeEventListener('mousemove', move);
      if (current) {
        gsap.killTweensOf(current);
        gsap.set(current, { clearProps: 'x,y' });
      }
    };
  }, { scope: heroRef });

  return (
    <>
      <section className="hero" ref={heroRef}>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="avail"><i />{site.availability}</span>
              <span className="sep" />
              <span className="mono-label">{site.role}</span>
            </div>
            <h1 className="display-1" data-split="chars">{site.name}<span className="dot-ion">.</span></h1>
            <p className="hero-lede">{site.hero.lede}</p>
            <p className="hero-desc">{site.hero.desc}</p>
            <div className="hero-cta">
              <Link className="btn btn-primary" to="/projects">View Projects <Arrow /></Link>
              <Link className="btn btn-glass" to="/talk">Talk with me</Link>
            </div>
          </div>

          <div className="hero-art">
            <Suspense fallback={<SceneFallback />}>
              <HeroScene />
            </Suspense>
            <div className="art-caption"><i />R3F · live object</div>
          </div>
        </div>

        <div className="container hero-foot">
          <div className="scroll-cue"><span className="vline"><i /></span>SCROLL</div>
          <div className="mono-label">Local time · {clock} IST</div>
          <div className="hero-socials">
            {site.socials.map((social) => (
              <a key={social.label} href={social.url} target="_blank" rel="noreferrer">{social.label}</a>
            ))}
          </div>
        </div>
      </section>

      <TechMarquee />

      <section className="section" id="work">
        <div className="container work-grid">
          <aside className="work-rail" data-reveal>
            <div className="eyebrow"><b>02</b> — Selected work</div>
            <h2 className="h2" data-split="words">Work that earns its place.</h2>
            <p>Selected projects that show what I build: full-stack apps, REST APIs and Django backends.</p>
            <Link className="tlink" to="/projects">All projects <Arrow /></Link>
          </aside>

          <div className="work-cards">
            <Link className="work-card big" to={`/projects?project=${featured.id}`} data-reveal>
              <div className="shot">
                <ProjectPreview type={featured.preview} url={featured.previewUrl} image={featured.screenshots?.[0]?.src} alt={`${featured.title} — ${featured.screenshots?.[0]?.caption || 'preview'}`} />
                <div className="mini-caption"><span className="tag">View case</span></div>
              </div>
              <div className="work-meta">
                <div>
                  <h3 className="h3">{featured.titleLong}</h3>
                  <p>{featured.short}</p>
                </div>
                <div className="tags">
                  {featured.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </div>
            </Link>

            <div className="work-duo">
              <Link className="work-card" to={`/projects?project=${second.id}`} data-reveal>
                <div className="shot">
                  <ProjectPreview type={second.preview} url={second.previewUrl} image={second.screenshots?.[0]?.src} alt={`${second.title} — ${second.screenshots?.[0]?.caption || 'preview'}`} />
                  <div className="mini-caption"><span className="tag">View case</span></div>
                </div>
                <div className="work-meta">
                  <h3 className="h3">{second.title}</h3>
                  <p>{second.short}</p>
                  <div className="tags">{second.tags.slice(0, 3).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                </div>
              </Link>

              <Link className="work-card drop" to={`/projects?project=${third.id}`} data-reveal>
                <div className="shot">
                  <ProjectPreview type={third.preview} url={third.previewUrl} image={third.screenshots?.[0]?.src} alt={`${third.title} — ${third.screenshots?.[0]?.caption || 'preview'}`} />
                  <div className="mini-caption"><span className="tag">View case</span></div>
                </div>
                <div className="work-meta">
                  <h3 className="h3">{third.title}</h3>
                  <p>{third.short}</p>
                  <div className="tags">{third.tags.slice(0, 3).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container about-teaser">
          <div className="portrait" data-reveal>
            <div className="head" /><div className="sil" /><div className="rim" />
            <div className="p-frame" />
            <div className="p-caption"><i />Portrait · 2026</div>
          </div>
          <div className="about-copy" data-reveal>
            <div className="eyebrow"><b>03</b> — About</div>
            <h2 className="h2" data-split="words">Full stack,<br />end to end.</h2>
            <p className="lede">{site.hero.lede}</p>
            <p className="muted">
              {site.hero.desc}
            </p>
            <div className="stats-inline">
              {stats.slice(0, 3).map((stat) => (
                <div key={stat.label}>
                  <b>{stat.value}</b><span>{stat.label}</span>
                </div>
              ))}
            </div>
            <Link className="tlink" to="/about">More about me <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel" data-reveal>
            <div className="glow" /><div className="glow warm" />
            <div className="eyebrow" style={{ position: 'relative' }}><b>04</b> — Next</div>
            <h2 className="display-2" data-split="words">Let's build something<br /><span className="serif grad-text">quiet and loud.</span></h2>
            <div className="cta-actions">
              <a className="email-link" href={`mailto:${site.email}`}>{site.email}</a>
              <Link className="btn btn-primary" to="/contact">Start a project <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
