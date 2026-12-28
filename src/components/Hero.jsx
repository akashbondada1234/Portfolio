import { ArrowUpRight, Code2, Download, Mail, UserRound } from 'lucide-react';

function Hero({ profile, onDownload }) {
  return (
    <section id="home" className="hero section">
      <div className="hero-copy">
        <p className="kicker">MCA GRADUATE  -  FULL STACK DEVELOPER CANDIDATE</p>
        <h1>Building practical software with a <em>full-stack mindset.</em></h1>
        <p className="hero-text">I'm Akash, a Full Stack Developer candidate focused on Java, Spring Boot, Python, REST APIs and SQL - with additional practical exposure to Apigee/API Management and application support.</p>
        <div className="actions">
          <a className="button primary" href="#projects">View projects <ArrowUpRight size={17} /></a>
          <button className="button outline" onClick={onDownload}><Download size={17} /> Download resume PDF</button>
        </div>
        <div className="quick-links">
          <a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><UserRound size={16} /> LinkedIn</a>
          <a href={`mailto:${profile.email}`}><Mail size={16} /> Email</a>
        </div>
      </div>
      <div className="hero-card">
        <div className="photo-wrap"><img src="/profile.jpg?v=ed352e2" alt="Professional portrait of Bondada Akash" /><span>FULL STACK DEVELOPER</span></div>
        <div className="terminal-top"><span /><span /><span /><small>akash@portfolio:~</small></div>
        <div className="terminal-body"><p><b>$</b> whoami</p><h2>Full Stack Developer</h2><p><b>$</b> focus --now</p><div className="terminal-tags"><span>Java</span><span>Spring Boot</span><span>Python</span><span>REST APIs</span><span>SQL</span></div><p className="cursor"><b>$</b> currently training in Python Full Stack at Innomatics Research Labs<span>_</span></p></div>
      </div>
    </section>
  );
}

export default Hero;
