import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Arrow, ArrowUpRight } from '../components/ui/Icons';
import { ProjectPreview, ShotBar } from '../components/projects/ProjectPreview';
import { archive, projectFilters, projects } from '../data/portfolio';

function ProjectLinks({ project }) {
  return (
    <div className="project-actions">
      {project.live ? (
        <a className="btn btn-glass btn-sm" href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight /></a>
      ) : (
        <span className="btn btn-glass btn-sm link-pending">Live demo</span>
      )}
      {project.github ? (
        <a className="btn btn-glass btn-sm" href={project.github} target="_blank" rel="noreferrer">GitHub</a>
      ) : (
        <span className="btn btn-glass btn-sm link-pending">GitHub</span>
      )}
    </div>
  );
}

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState('all');
  const [activeShot, setActiveShot] = useState(0);
  const detailRef = useRef(null);
  const projectParam = searchParams.get('project');
  const selected = projects.find((project) => project.id === projectParam) || null;
  const featured = projects.find((project) => project.featured);
  const shotIndex = Math.min(activeShot, Math.max((selected?.screenshots?.length || 1) - 1, 0));

  const visible = useMemo(() => {
    // "All" mirrors the approved mockup grid; the featured project is shown above it.
    const gridProjects = projects.filter((project) => !project.featured && (filter !== 'all' || !project.archiveOnly));
    return filter === 'all' ? gridProjects : gridProjects.filter((project) => project.filter === filter);
  }, [filter]);

  useEffect(() => {
    if (!projectParam) return undefined;
    const timer = window.setTimeout(() => {
      if (detailRef.current) {
        if (window.__lenis) window.__lenis.scrollTo(detailRef.current, { offset: -108, duration: 0.9 });
        else detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 140);
    return () => window.clearTimeout(timer);
  }, [projectParam]);

  const openProject = (id) => {
    setActiveShot(0);
    setSearchParams({ project: id }, { replace: true });
  };

  const closeProject = () => {
    setActiveShot(0);
    setSearchParams({}, { replace: true });
  };

  return (
    <>
      <header className="page-head" style={{ paddingBottom: 48 }}>
        <div className="container">
          <div className="eyebrow"><b>04</b> — Selected work</div>
          <div className="head-row">
            <h1 className="h1" data-split="words">Selected work,<br />React &amp; Django.</h1>
            <div className="filters" role="tablist" aria-label="Filter projects">
              {projectFilters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.id}
                  className={`chip${filter === item.id ? ' on' : ''}`}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section style={{ padding: '20px 0 0' }}>
        <div className="container">
          <div className="featured" data-reveal>
            <ProjectPreview type={featured.preview} url={featured.previewUrl} image={featured.screenshots?.[0]?.src} alt={`${featured.title} — ${featured.screenshots?.[0]?.caption || 'preview'}`} />
            <div className="featured-scrim" />
            <div className="featured-copy">
              <div>
                <div className="lbl"><i />Featured · {featured.category}</div>
                <h2>{featured.titleLong}</h2>
                <p>{featured.short}</p>
                <div className="tags">
                  {featured.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </div>
              <div className="featured-actions">
                {featured.github && (
                  <a className="btn btn-glass btn-sm" href={featured.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
                )}
                <button className="circle-btn" type="button" aria-label={`Open ${featured.title} case study`} onClick={() => openProject(featured.id)}>
                  <ArrowUpRight />
                </button>
              </div>
            </div>
          </div>

          {selected && (
            <div className="project-detail" ref={detailRef} id="project-detail">
              <div>
                <button className="icon-btn project-detail-close" type="button" onClick={closeProject} aria-label="Close project details">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                    <path d="m3.5 3.5 9 9M12.5 3.5l-9 9" />
                  </svg>
                </button>
                <div className="detail-meta">{selected.index} — {selected.category.toUpperCase()}{selected.year ? ` · ${selected.year}` : ''}</div>
                <h3>{selected.titleLong}</h3>
                <p>{selected.description}</p>
                <div className="tags" style={{ marginBottom: 20 }}>
                  {selected.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
                <ProjectLinks project={selected} />
              </div>
              <div className="shot-gallery">
                {selected.screenshots?.length ? (
                  <>
                    <div className="shot" style={{ aspectRatio: '16 / 10' }}>
                      <ProjectPreview
                        type={selected.preview}
                        url={selected.previewUrl}
                        image={selected.screenshots[shotIndex]?.src}
                        alt={`${selected.title} — ${selected.screenshots[shotIndex]?.caption}`}
                        bar={false}
                      />
                    </div>
                    <span className="shot-caption">{selected.screenshots[shotIndex]?.caption}</span>
                    {selected.screenshots.length > 1 && (
                      <div className="shot-thumbs" role="group" aria-label={`${selected.title} screenshots`}>
                        {selected.screenshots.map((shot, index) => (
                          <button
                            type="button"
                            className={`shot-thumb${index === shotIndex ? ' on' : ''}`}
                            key={shot.src}
                            aria-label={`Show ${shot.caption}`}
                            aria-pressed={index === shotIndex}
                            onClick={() => setActiveShot(index)}
                          >
                            <img src={shot.src} alt="" loading="lazy" decoding="async" />
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="shot" style={{ aspectRatio: '16 / 10' }}>
                    <ProjectPreview type={selected.preview} url={selected.previewUrl} />
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="proj-grid">
            {visible.map((project, index) => (
              <button
                type="button"
                className={`proj-card${index % 2 === 1 ? ' down' : ''}`}
                key={project.id}
                onClick={() => openProject(project.id)}
                aria-label={`Open ${project.title} project details`}
                data-reveal
              >
                <div className="shot">
                  <ProjectPreview type={project.preview} url={project.previewUrl} image={project.screenshots?.[0]?.src} alt={`${project.title} — ${project.screenshots?.[0]?.caption || 'preview'}`} />
                  <ShotBar url={project.previewUrl} />
                </div>
                <div className="proj-meta">
                  <div>
                    <span className="proj-index">{project.index} — {project.category.toUpperCase()}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="tags">
                    {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </div>
                </div>
              </button>
            ))}
            {visible.length === 0 && <p className="no-projects">No projects in this category yet.</p>}
          </div>

          <div className="archive" data-reveal>
            <div className="archive-top">
              <div className="eyebrow"><b>Archive</b> — Everything else</div>
              <span>05 projects</span>
            </div>
            <div className="arc-head">
              <span>Year</span><span>Project</span><span>Stack</span><span>Links</span><span />
            </div>
            {archive.map((item) => {
              const project = projects.find((entry) => entry.title === item.title);
              return (
                <button
                  type="button"
                  className="arc-row"
                  key={`${item.year}-${item.title}`}
                  onClick={() => project && openProject(project.id)}
                >
                  <span className="yr">{item.year}</span>
                  <span className="t">{item.title}</span>
                  <span className="st">{item.stack}</span>
                  <span className="arc-links">
                    <span className="link-pending">Live</span>
                    <span className="link-pending">GitHub</span>
                  </span>
                  <ArrowUpRight className="arrow" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel" style={{ padding: '76px 72px' }} data-reveal>
            <div className="glow" /><div className="glow warm" />
            <div className="eyebrow" style={{ position: 'relative' }}><b>Next</b> — Your project</div>
            <h2 className="display-2" data-split="words" style={{ fontSize: 62, marginBottom: 34 }}>Have something<br />in <span className="serif grad-text">mind?</span></h2>
            <div className="cta-actions">
              <Link className="btn btn-primary" to="/talk">Talk with me <Arrow /></Link>
              <Link className="btn btn-glass" to="/contact">Send a message</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
