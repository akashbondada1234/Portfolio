import { ArrowUpRight } from 'lucide-react';

function Projects({ projects, projectFilter, setProjectFilter, onSelect }) {
  const groups = [...new Set(projects.map(project => project.group))];
  return (
    <section id="projects" className="section tinted">
      <div className="section-head"><div><p className="kicker">04 / SELECTED WORK</p><h2>Proof through hands-on projects.</h2></div><div className="project-controls"><p>A selection of practical development, API, database and support projects.</p><label htmlFor="project-filter">Filter projects<select id="project-filter" value={projectFilter} onChange={event => setProjectFilter(event.target.value)}><option>All</option>{groups.map(group => <option key={group}>{group}</option>)}</select></label></div></div>
      <div className="project-grid">{projects.filter(project => projectFilter === 'All' || project.group === projectFilter).map((project, index) => <article className={`project-card ${index === 0 ? 'featured' : ''}`} key={project.title} role="button" tabIndex="0" onClick={() => onSelect(project)} onKeyDown={event => (event.key === 'Enter' || event.key === ' ') && onSelect(project)}><div className="project-visual" aria-label={`Conceptual technology flow: ${project.tech.join(' to ')}`}><span>{project.tech[0]}</span><i>→</i><span>{project.tech[Math.min(1, project.tech.length - 1)]}</span><i>→</i><span>{project.tech[project.tech.length - 1]}</span></div><div className="project-number">{String(index + 1).padStart(2, '0')}</div><p className="project-group">{project.group}</p><h3>{project.title}</h3><p>{project.text}</p><div className="tech-list">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div><span className="project-more">View details <ArrowUpRight size={14} /></span></article>)}</div>
    </section>
  );
}

export default Projects;
