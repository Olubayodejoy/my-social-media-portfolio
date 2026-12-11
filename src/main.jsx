import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { gallery, profile, projects, services } from './content';
import './style.css';

const pages = { home: 'Home', about: 'About', portfolio: 'Portfolio', gallery: 'Content Gallery', services: 'Services', contact: 'Contact' };
const routes = Object.keys(pages);
const serviceIds = ['marketing', 'management', 'content', 'videography', 'editing'];
const currentRoute = () => {
  const route = window.location.hash.slice(1).split('/')[0];
  return routes.includes(route) ? route : 'home';
};

function Heading({ label, title, children }) {
  return <div className="page-heading"><div className="eyebrow">{label}</div><h1>{title}</h1>{children && <p>{children}</p>}</div>;
}

function ProjectCards() {
  return <div className="project-grid">
    {projects.map((project, index) => <article className="project" key={project.id}>
      <div className={'tile tile-' + index} aria-hidden="true"><span>{['▶', '✂', '◉'][index]}</span></div>
      <div className="project-copy"><p className="eyebrow">{project.label}</p><h3>{project.title}</h3><p>{project.summary}</p>
      <a className="text-link" href={'#portfolio/' + project.id}>View case study</a></div>
    </article>)}
  </div>;
}

function ServicesGrid() {
  return <div className="services-grid">{services.map(([title, copy], index) => <article className="service-card" id={serviceIds[index]} key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>;
}

function Home({ play }) {
  return <>
    <div className="hero-band"><section className="hero wrap">
      <div>
        <div className="eyebrow">SOCIAL MEDIA MARKETING & MANAGEMENT</div>
        <h1>Social strategy.<br /><em>Creative content.</em></h1>
        <p>I’m Olubayode Joy. I plan social campaigns, manage accounts, and create, film and edit content for brands, creators and events.</p>
        <div className="actions"><a className="button" href="#portfolio">Explore my work</a><a className="button outline" href="#gallery">See my video work</a></div>
      </div>
      <figure className="hero-visual">
        <img src={profile.portrait || './media/creative-studio.webp'} alt={profile.portrait ? 'Olubayode Joy' : 'Video camera on a lavender studio set'} />
      </figure>
    </section></div>
    <nav className="work-nav wrap" aria-label="Explore my services">
      {services.map(([title], index) => <a href={'#services/' + serviceIds[index]} key={title}>{title}</a>)}
    </nav>
    <section className="wrap section"><div className="section-title"><h2>Selected work</h2></div><ProjectCards /></section>
    <section className="wrap section lens">
      <div><p className="eyebrow">VIDEOGRAPHY & EDITING</p><h2>Behind the lens</h2><p>From filming an event to shaping footage a creator sends me, I work across brand videos, vlogs and short-form content.</p><a className="button" href="#gallery">Explore the gallery</a></div>
      {profile.showreel && (
      <div className="reel" style={profile.showreelCover ? { backgroundImage: 'url("' + profile.showreelCover + '")' } : undefined}>
        <button className="play" onClick={() => play({ title: 'Triple Joy Showreel', src: profile.showreel, format: 'landscape' })}>▶ Watch showreel</button>
      </div>)}
      {!profile.showreel && <ul className="lens-list">
        <li><a href="#portfolio/jowis">Brand videos <span>Jowis Studio</span></a></li>
        <li><a href="#portfolio/creator-edits">Video editing <span>Creator-supplied footage</span></a></li>
        <li><a href="#portfolio/events">Event films <span>Filmed and edited</span></a></li>
      </ul>}
    </section>
    <section className="wrap section"><div className="section-title"><h2>What I do</h2></div><ServicesGrid /></section>
    <section className="cta"><h2>Let’s talk about your next project.</h2><a className="button light" href="#contact">Let’s talk</a></section>
  </>;
}

function About() {
  return <div className="wrap inner">
    <Heading label="ABOUT ME" title="Hi, I’m Joy.">I work in social media marketing and management, content creation, videography and video editing.</Heading>
    <div className="split">
      {profile.portrait ? <img className="portrait" src={profile.portrait} alt="Olubayode Joy" /> : <div className="about-art" aria-hidden="true">TJ.</div>}
      <div><h2>From the first idea to the final edit</h2><p>I enjoy finding the angles that make a moment worth replaying. Sometimes I’m behind the camera. Other times a creator sends me clips, and I find the story in the footage and edit it to fit their audience.</p><p>My data background makes me curious about how people respond to content and what we can try next.</p>
      {profile.cv && <a className="button" href={profile.cv} download>Download my CV</a>}</div>
    </div>
    <section className="section"><div className="section-title"><h2>My skills</h2></div><ServicesGrid /></section>
    <section className="section"><div className="section-title"><h2>Experience & training</h2></div>
      <ul className="experience-list">
        <li><strong>Jowis Studio</strong> · Filming, editing and TikTok management during my internship.</li>
        <li><strong>Independent editing</strong> · TikTok and YouTube vlog edits from creator-supplied footage.</li>
        <li><strong>AI4Africa</strong> · Contributed research spotlight posts and supported community coordination.</li>
        <li><strong>Tools & training</strong> · CapCut, iPhone videography and social media management training.</li>
      </ul>
    </section>
  </div>;
}

function Portfolio({ hash }) {
  const project = projects.find(item => hash === '#portfolio/' + item.id);
  return <div className="wrap inner">{project ? <>
    <a className="text-link" href="#portfolio">Back to all projects</a>
    <Heading label={project.label} title={project.title}>{project.summary}</Heading>
    <div className="services-grid"><article><h3>My role</h3><p>{project.role}</p></article><article><h3>The work</h3><p>{project.work}</p></article></div>
    <div className="actions"><a className="button" href="#gallery">Browse the gallery</a>
    {project.external && <a href={project.external} target="_blank" rel="noreferrer">{project.externalLabel}</a>}</div>
  </> : <><Heading label="PORTFOLIO" title="Selected projects">Brand content, creator edits and event films.</Heading><ProjectCards /></>}</div>;
}

function Gallery({ play }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(gallery.map(item => item.category))];
  return <div className="wrap inner">
    <Heading label="CONTENT GALLERY" title="Behind the lens & in the edit">Browse the videos by category and see my role on each project.</Heading>
    <div className="filters" aria-label="Filter videos">{categories.map(category => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div>
    <div className="project-grid">
      {gallery.filter(item => filter === 'All' || filter === item.category).map((item, index) =>
        <article className="project" key={item.title}>
          <div className={'tile gallery-tile tile-' + index % 3}>
            {item.thumbnail && <img src={item.thumbnail} alt="" loading="lazy" />}
            {item.src ? <button className="play" aria-label={'Play ' + item.title} onClick={() => play(item)}>▶ Watch</button> : <span className="media-status">Preview coming soon</span>}
          </div>
          <div className="project-copy"><p className="eyebrow">{item.category}</p><h3>{item.title}</h3><p>{item.role}</p></div>
        </article>)}
    </div>
    {profile.videoSamples && <a className="text-link" href={profile.videoSamples} target="_blank" rel="noreferrer">Browse more video samples</a>}
  </div>;
}

function Contact() {
  const links = [['LinkedIn', profile.linkedin], ['Instagram', profile.instagram], ['TikTok', profile.tiktok]].filter(([, url]) => url);
  return <div className="wrap inner"><Heading label="CONTACT" title="Let’s work together.">Planning a social campaign, need help running your accounts, or looking for someone to create, film or edit content?</Heading>
    <div className="contact-card"><h2>Get in touch</h2>
      {profile.email ? <a className="button" href={'mailto:' + profile.email}>Email Joy</a> : <p>Contact details coming soon.</p>}
      {links.length > 0 && <div className="actions">{links.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>)}</div>}
    </div>
  </div>;
}

function videoEmbed(src) {
  try {
    const url = new URL(src);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtube.com' || host === 'youtu.be' || host === 'm.youtube.com') {
      const id = url.searchParams.get('v') || url.pathname.split('/').filter(Boolean).at(-1);
      return /^[\w-]{11}$/.test(id || '') ? 'https://www.youtube-nocookie.com/embed/' + id : '';
    }
    if (host === 'tiktok.com') {
      const id = url.pathname.match(/\/video\/(\d+)/)?.[1];
      if (id) return 'https://www.tiktok.com/player/v1/' + id;
    }
  } catch {
    return '';
  }
  return '';
}

function Player({ video, close }) {
  const dialog = useRef(null);
  useEffect(() => { dialog.current.showModal(); }, []);
  const embed = videoEmbed(video.src);
  const direct = /\.mp4(?:[?#]|$)/i.test(video.src);
  return <dialog ref={dialog} className="player" onClose={close} aria-labelledby="video-title">
    <div className="player-header"><h2 id="video-title">{video.title}</h2><button onClick={() => dialog.current.close()} autoFocus aria-label="Close player">×</button></div>
    {embed ? <iframe className={video.format} src={embed} title={video.title} allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen /> :
      direct ? <video className={video.format} src={video.src} controls playsInline preload="metadata" poster={video.thumbnail || undefined} /> : null}
    <a className="text-link" href={video.src} target="_blank" rel="noreferrer">Open video source</a>
  </dialog>;
}

function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [menu, setMenu] = useState(false);
  const [video, setVideo] = useState(null);
  const route = currentRoute();
  useEffect(() => {
    function navigate() {
      setHash(window.location.hash);
      setMenu(false);
      setVideo(null);
      window.scrollTo(0, 0);
      document.getElementById('main').focus({ preventScroll: true });
    }
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  useEffect(() => { document.title = pages[route] + ' | Triple Joy'; }, [route]);
  useEffect(() => {
    if (!hash.startsWith('#services/')) return;
    document.getElementById(hash.split('/')[1])?.scrollIntoView({ block: 'center' });
  }, [hash]);
  return <>
    <button className="skip" onClick={() => document.getElementById('main').focus()}>Skip to content</button>
    <header className="header"><div className="wrap header-inner">
      <a className="wordmark" href="#home">TRIPLE JOY.</a>
      <button className="menu-button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="navigation">{menu ? 'Close' : 'Menu'}</button>
      <nav id="navigation" className={menu ? 'open' : ''} aria-label="Main navigation">{routes.map(key => <a key={key} href={'#' + key} aria-current={route === key ? 'page' : undefined}>{pages[key]}</a>)}</nav>
      <a className="button light header-cta" href="#contact">Let’s talk</a>
    </div></header>
    <main id="main" tabIndex={-1}>
      {route === 'home' && <Home play={setVideo} />}
      {route === 'about' && <About />}
      {route === 'portfolio' && <Portfolio hash={hash} />}
      {route === 'gallery' && <Gallery play={setVideo} />}
      {route === 'services' && <div className="wrap inner"><Heading label="SERVICES" title="How I can help">From managing social accounts to filming and editing video.</Heading><ServicesGrid /><a className="button section-link" href="#contact">Discuss your project</a></div>}
      {route === 'contact' && <Contact />}
    </main>
    <footer><div className="wrap footer-inner"><a className="wordmark" href="#home">TRIPLE JOY.</a><span>Olubayode Joy</span><a href="#gallery">Content Gallery</a><a href="#contact">Contact</a></div></footer>
    {video && <Player video={video} close={() => setVideo(null)} />}
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
