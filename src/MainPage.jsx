import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import PortfolioAssistant from './components/PortfolioAssistant';
import { getAssistantReply, downloadResume, viewResume, profile, projects, skills } from './portfolioData';

function Main() {
  const [open, setOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Hi! Ask me about Akash’s skills, projects, education or training.' }]);

  useEffect(() => {
    const items = document.querySelectorAll('.section, .proof-strip');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    }), { threshold: 0.12 });
    items.forEach(item => { item.classList.add('motion-ready'); observer.observe(item); });
    return () => observer.disconnect();
  }, []);

  const askAssistant = event => {
    event.preventDefault();
    const clean = question.trim();
    if (!clean) return;
    setMessages(items => [...items, { from: 'user', text: clean }, { from: 'bot', text: getAssistantReply(clean) }]);
    setQuestion('');
  };
  const quickAsk = prompt => setMessages(items => [...items, { from: 'user', text: prompt }, { from: 'bot', text: getAssistantReply(prompt) }]);

  return (
    <>
      <Header open={open} setOpen={setOpen} onView={viewResume} />
      <main>
        <Hero profile={profile} onDownload={downloadResume} />
        <section className="proof-strip"><div><b>B.Sc + MCA</b><span>Computer Science → Applications · 2019–2024</span></div><div><b>Java + Python</b><span>Development direction</span></div><div><b>Production Support</b><span>Training exposure</span></div><div><b>Apigee</b><span>API management exposure</span></div><div><b>Hyderabad</b><span>Open to opportunities</span></div></section>
        <About />
        <Skills skills={skills} />
        <Projects projects={projects} projectFilter={projectFilter} setProjectFilter={setProjectFilter} onSelect={setSelectedProject} />
        <Experience />
        <Education />
        <Contact profile={profile} />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <PortfolioAssistant open={assistantOpen} setOpen={setAssistantOpen} messages={messages} question={question} setQuestion={setQuestion} onAsk={askAssistant} onQuickAsk={quickAsk} />
    </>
  );
}

export default Main;
