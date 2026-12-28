import { ArrowUpRight, Code2, Mail, Phone, UserRound } from 'lucide-react';

function Contact({ profile }) {
  return (
    <section id="contact" className="contact section">
      <div><p className="kicker">07 / CONTACT</p><h2>Let's build the next chapter.</h2><p>I'm open to fresher and junior Full Stack Developer or Software Developer opportunities.</p></div>
      <div className="contact-links"><a href={`mailto:${profile.email}`}><Mail /><span>Email<b>{profile.email}</b></span><ArrowUpRight /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><UserRound /><span>LinkedIn<b>Connect with me</b></span><ArrowUpRight /></a><a href={profile.github} target="_blank" rel="noreferrer"><Code2 /><span>GitHub<b>View my repositories</b></span><ArrowUpRight /></a><a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone /><span>Phone<b>{profile.phone}</b></span><ArrowUpRight /></a></div>
    </section>
  );
}

export default Contact;
