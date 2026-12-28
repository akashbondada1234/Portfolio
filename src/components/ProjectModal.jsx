import { X } from 'lucide-react';

function ProjectModal({ project, onClose }) {
  if (!project) return null;
  return (
    <div className="project-modal-backdrop" role="presentation" onClick={onClose}>
      <article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={event => event.stopPropagation()}>
        <button className="modal-close" aria-label="Close project details" onClick={onClose}><X size={18} /></button>
        <p className="project-group">{project.group}</p><h2 id="project-modal-title">{project.title}</h2><p>{project.text}</p><h3>Technologies</h3>
        <div className="tech-list">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
        {project.details && <ul className="project-details">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}
        <p className="modal-note">This project is presented as hands-on training and practical work.</p>
      </article>
    </div>
  );
}

export default ProjectModal;
