import { Bot, X } from 'lucide-react';

function PortfolioAssistant({ open, setOpen, messages, question, setQuestion, onAsk, onQuickAsk }) {
  const prompts = ['What are his skills?', 'Show his projects', 'Explain his education', 'What is his Apigee exposure?', 'What is his career goal?'];
  return (
    <>
      <button className="assistant-launch" aria-label="Open portfolio assistant" onClick={() => setOpen(!open)}><Bot size={20} /><span>Ask about Akash</span></button>
      {open && <aside className="assistant-panel" aria-label="Portfolio assistant"><div className="assistant-head"><div><span className="bot-orb"><Bot size={18} /></span><span><strong>Akash AI guide</strong><small>Verified portfolio assistant</small></span></div><button aria-label="Close assistant" onClick={() => setOpen(false)}><X size={17} /></button></div><div className="assistant-quick">{prompts.map(prompt => <button key={prompt} onClick={() => onQuickAsk(prompt)}>{prompt}</button>)}</div><div className="assistant-messages">{messages.map((message, index) => <p className={message.from} key={`${message.from}-${index}`}>{message.text}</p>)}</div><form className="assistant-form" onSubmit={onAsk}><input value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask about Akash..." aria-label="Ask about Akash" /><button aria-label="Send question">➤</button></form></aside>}
    </>
  );
}

export default PortfolioAssistant;
