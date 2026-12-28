import { Download, Menu, X } from 'lucide-react';

function Header({ open, setOpen, onView }) {
  const links = [['about', 'About'], ['journey', 'Journey'], ['skills', 'Skills'], ['projects', 'Projects'], ['experience', 'Experience'], ['education', 'Education'], ['contact', 'Contact']];
  return (
    <header className="nav">
      <a className="logo" href="#home">BA<span>.</span></a>
      <button className="menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'open' : ''}>
        {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        <button className="nav-download" onClick={() => { onView(); setOpen(false); }}><Download size={15} /> Resume PDF</button>
      </nav>
    </header>
  );
}

export default Header;
