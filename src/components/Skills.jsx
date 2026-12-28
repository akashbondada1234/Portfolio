import { Code2, Database, Server, ShieldCheck, Terminal } from 'lucide-react';

const icons = [Code2, Server, Code2, Database, Terminal, ShieldCheck, Code2];

function Skills({ skills }) {
  return (
    <section id="skills" className="section">
      <div className="section-head"><div><p className="kicker">03 / TECHNICAL SKILLS</p><h2>Tools I use to turn ideas into working systems.</h2></div><p>Grouped for clarity, without subjective skill percentages.</p></div>
      <div className="skill-grid">{skills.map(({ title, items }, index) => { const Icon = icons[index]; return <article className="skill-card" key={title}><Icon size={21} /><h3>{title}</h3><div className="chips">{items.map(item => <span key={item}>{item}</span>)}</div></article>; })}</div>
    </section>
  );
}

export default Skills;
