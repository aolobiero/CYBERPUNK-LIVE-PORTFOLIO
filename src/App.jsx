import React from "react";
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Clock, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Check, ChevronDown, ChevronRight, Code2, Download, ExternalLink, Github, Globe2, GraduationCap, Layers3, Linkedin, Mail, MapPin, Menu, MessageCircle, Monitor, Phone, Rocket, ShieldCheck, Sparkles, Terminal, UserRound } from 'lucide-react';

const PROFILE = {
  name: 'Vincent Aol', title: 'Full-Stack Software Developer', email: 'aolvincent83@gmail.com', phone: '0725097544',
  whatsapp: 'https://wa.me/254725097544', github: 'https://github.com/aolobiero',
  linkedin: 'https://www.linkedin.com/in/vincent-aol-0374b6272/',
};
const NAV = [ ['About', UserRound], ['Skills', Code2], ['Projects', Layers3], ['Experience', BriefcaseBusiness], ['Education', GraduationCap], ['Contact', Mail] ];
const skills = [
  {name:'Backend Engineering', icon:Code2, items:['Java','Spring Boot','Python','PHP','REST APIs','Authentication']},
  {name:'Frontend & UI/UX', icon:Monitor, items:['React','JavaScript','HTML5','CSS3','Responsive Design','Figma']},
  {name:'Data & Infrastructure', icon:Layers3, items:['PostgreSQL','MySQL','Supabase','Docker','Linux','Nginx']},
  {name:'Tools & Workflow', icon:Terminal, items:['Git & GitHub','VS Code','IntelliJ IDEA','Postman','Maven','Netlify']}
];
const featured = [
  {title:'Mother & Child Health eBook',category:'HealthTech · Full-stack application',description:'Maternal and child healthcare workflows, clinical dashboard, staff and mother interfaces, and ANC records.',stack:['React','Spring Boot','PostgreSQL'],github:'https://github.com/aolobiero/moh-216',image:'/projects/moh.png',status:'In development'},
  {title:'CampusMarket',category:'Marketplace · Web application',description:'A student-focused marketplace with product listings, accounts, and a containerized PHP environment.',stack:['PHP','MySQL','Docker'],github:'https://github.com/aolobiero/campusmarket-vincent-aol',image:'/projects/campusmarket.png',status:'Project'},
  {title:'Deba Ventures',category:'Business website · Web design',description:'A business website with client request management and newsletter integrations.',stack:['JavaScript','Supabase','Netlify'],live:'https://deba-ventures.netlify.app/',image:'/projects/deba.png',status:'Live website'},
  {title:'Lucky Predict',category:'Prototype · Backend development',description:'Sports prediction prototype with a Spring Boot API, PostgreSQL data storage, and a web interface.',stack:['Java','Spring Boot','PostgreSQL'],image:'/projects/lucky.png',status:'Prototype'}
];
const contact = [
  {label:'Email',value:PROFILE.email,href:`mailto:${PROFILE.email}`,icon:Mail},
  {label:'Phone',value:PROFILE.phone,href:'tel:+254725097544',icon:Phone},
  {label:'WhatsApp',value:'Start a conversation',href:PROFILE.whatsapp,icon:MessageCircle},
  {label:'LinkedIn',value:'Vincent Aol',href:PROFILE.linkedin,icon:Linkedin},
  {label:'GitHub',value:'@aolobiero',href:PROFILE.github,icon:Github}
];
const motionProps = {initial:{opacity:0,y:16},animate:{opacity:1,y:0},exit:{opacity:0,y:-12},transition:{duration:.28}};
function IconLink({item,compact=false}) { const Icon=item.icon; return <a className={`contact-link ${compact?'compact':''}`} href={item.href} target={item.href.startsWith('http')?'_blank':undefined} rel="noopener noreferrer" aria-label={`${item.label}: ${item.value}`}><Icon size={17}/><span>{compact?item.value:<><small>{item.label}</small><strong>{item.value}</strong></>}</span><ArrowUpRight className="link-arrow" size={15}/></a> }
const clockFmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Nairobi',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
function useNairobiTime(){const [t,setT]=useState(()=>clockFmt.format(new Date()));useEffect(()=>{const i=setInterval(()=>setT(clockFmt.format(new Date())),1000);return()=>clearInterval(i)},[]);return t}
function useGithub(){const [d,setD]=useState({repos:[],user:null,error:false,loading:true});useEffect(()=>{const c=new AbortController(),o={signal:c.signal};Promise.all([fetch('https://api.github.com/users/aolobiero',o),fetch('https://api.github.com/users/aolobiero/repos?sort=updated&per_page=100',o)]).then(async([u,r])=>{if(!u.ok||!r.ok)throw new Error('GitHub unavailable');const user=await u.json(),all=await r.json();setD({user,repos:all.filter(x=>!x.fork&&!x.archived).sort((a,b)=>new Date(b.pushed_at)-new Date(a.pushed_at)),error:false,loading:false})}).catch(e=>{if(e.name!=='AbortError')setD(v=>({...v,error:true,loading:false}))});return()=>c.abort()},[]);return d}
function CvDownload({className}) {
  return <a className={className} href="/Vincent-Aol-CV.pdf" download><Download size={18} aria-hidden="true"/> Download CV</a>;
}
function TopStatus(){const t=useNairobiTime();return <div className="top-status"><span className="status-dot"/> NAIROBI {t} EAT</div>}
function Telemetry({gh}){const t=useNairobiTime(),counts={};gh.repos.forEach(r=>{if(r.language)counts[r.language]=(counts[r.language]||0)+1});const langs=Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,4),max=langs[0]?langs[0][1]:1,last=gh.repos[0];return <aside className="telemetry" aria-label="Live developer stats"><div className="tele-head"><span><span className="status-dot"/>LIVE FROM GITHUB</span><span>@aolobiero</span></div><div className="tele-row"><small><Clock size={11}/> Local time, Nairobi</small><strong>{t}</strong></div><div className="tele-row"><small>Public repositories</small><strong>{gh.loading?'…':gh.error?'Unavailable':gh.user.public_repos}</strong></div>{last&&<div className="tele-row"><small>Latest push</small><strong>{last.name}</strong><em>{new Date(last.pushed_at).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}</em></div>}{langs.length>0&&<div className="tele-langs"><small>Most used languages</small>{langs.map(([l,n])=><div key={l}><span>{l}</span><i style={{width:`${n/max*100}%`}}/><b>{n}</b></div>)}</div>}</aside>}
function Tag({children}){return <span className="tag">{children}</span>}
function SectionTitle({eyebrow,title,desc}){return <div className="section-head"><span className="eyebrow">// {eyebrow}</span><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>}
function Home({navigate,gh}){return <motion.div {...motionProps} className="home-grid"><div className="hero-copy"><span className="eyebrow">// AVAILABLE FOR COLLABORATION</span><h1>Building Digital Solutions for <em>Real-World Impact.</em></h1><p>I'm <b>Vincent Aol</b>, a full-stack software developer focused on secure backend systems, thoughtful interfaces, and web applications that solve practical problems.</p><p>From healthcare platforms to marketplaces, I turn ideas into functional digital experiences.</p><div className="hero-pills"><Tag>Full-Stack Development</Tag><Tag>UI/UX Design</Tag><Tag>Backend Systems</Tag></div><div className="hero-actions"><button className="btn primary" onClick={()=>navigate('Projects')}><Rocket size={18}/> Explore Projects <ArrowRight size={18}/></button><CvDownload className="btn secondary"/></div></div><Telemetry gh={gh}/><div className="hero-bottom"><div>DESIGN • DEVELOP • DEPLOY</div><div>BASED IN KENYA</div></div></motion.div>}
function About(){return <motion.div {...motionProps}><SectionTitle eyebrow="ABOUT ME" title={<>Technology with <em>purpose.</em></>} desc="A little about the person behind the code."/><div className="about-layout"><div className="panel"><h3>Hi, I'm Vincent.</h3><p>I'm a software developer who enjoys building reliable, secure, and user-centered digital solutions. My work combines backend engineering, frontend development, and practical UI/UX thinking.</p><p>I work with Java and Spring Boot, React, relational databases, and deployment tools. I'm particularly interested in building applications that make everyday workflows easier in healthcare, education, and business.</p><div className="tag-row"><Tag>Clean architecture</Tag><Tag>Usability</Tag><Tag>Problem solving</Tag></div></div><div className="panel fact-panel"><h3>Quick facts</h3><div className="fact"><MapPin/> <span><small>Location</small>Kenya</span></div><div className="fact"><GraduationCap/><span><small>Education</small>BSc Computer Science — Multimedia University of Kenya</span></div><div className="fact"><BookOpen/><span><small>Additional training</small>Diploma in Software Engineering — Zetech University</span></div><div className="fact"><ShieldCheck/><span><small>Networking</small>CCNA</span></div></div></div></motion.div>}
function Skills(){return <motion.div {...motionProps}><SectionTitle eyebrow="MY TOOLBOX" title={<>Skills & <em>technologies.</em></>} desc="Tools I use to design, build, test, and deliver web applications."/><div className="skill-grid">{skills.map(({name,icon:Icon,items})=><div className="panel skill-card" key={name}><div className="skill-icon"><Icon size={26}/></div><h3>{name}</h3><div className="tag-row">{items.map(i=><Tag key={i}>{i}</Tag>)}</div></div>)}</div></motion.div>}
function ProjectCard({project}){const [broken,setBroken]=useState(false);return <article className="project-card"><div className="project-image">{!broken?<img src={project.image} alt={`${project.title} screenshot`} onError={()=>setBroken(true)}/>:<div className="project-placeholder"><Code2 size={42}/><span>{project.stack.join('  +  ')}</span></div>}<span className="project-status">{project.status}</span></div><div className="project-info"><span className="eyebrow">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.stack.map(s=><Tag key={s}>{s}</Tag>)}</div><div className="project-links">{project.github&&<a href={project.github} target="_blank" rel="noopener noreferrer"><Github size={17}/> Source code <ArrowUpRight size={15}/></a>}{project.live&&<a href={project.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={17}/> Live website <ArrowUpRight size={15}/></a>}</div></div></article>}
function Projects({gh}){const repos=gh.repos.slice(0,12);return <motion.div {...motionProps}><SectionTitle eyebrow="SELECTED WORK" title={<>Projects & <em>case studies.</em></>} desc="Featured builds, with source code and live links where available."/><div className="project-grid">{featured.map(p=><ProjectCard key={p.title} project={p}/>)}</div><div className="repo-head"><div><h3>More from GitHub</h3><p>Public repositories, newest push first.</p></div><a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-link">GitHub profile <ArrowUpRight size={17}/></a></div>{gh.loading&&<p className="muted">Loading repositories…</p>}{gh.error&&<p className="muted">GitHub repositories are temporarily unavailable. Visit my GitHub profile instead.</p>}<div className="repo-grid">{repos.map(r=><a className="repo-card" href={r.html_url} key={r.id} target="_blank" rel="noopener noreferrer"><Github size={20}/><strong>{r.name}</strong><p>{r.description||'View this project on GitHub.'}</p><span>{r.language||'Repository'} <ArrowUpRight size={15}/></span></a>)}</div></motion.div>}
function Experience(){return <motion.div {...motionProps}><SectionTitle eyebrow="EXPERIENCE" title={<>What I <em>build.</em></>} desc="Capabilities demonstrated through hands-on software projects."/><div className="skill-grid"><div className="panel"><BriefcaseBusiness className="green-icon"/><h3>Full-stack applications</h3><p>Building frontend interfaces connected to Java Spring Boot, PHP, and database-backed services.</p></div><div className="panel"><Monitor className="green-icon"/><h3>UI/UX implementation</h3><p>Responsive interfaces, dashboards, accessible navigation, and practical user workflows.</p></div><div className="panel"><ShieldCheck className="green-icon"/><h3>Backend & security</h3><p>Authentication, API design, relational data modeling, and access-control-focused development.</p></div><div className="panel"><Globe2 className="green-icon"/><h3>Deployment workflow</h3><p>Version control, containerized local development, Linux servers, and static site deployment.</p></div></div></motion.div>}
function Education(){return <motion.div {...motionProps}><SectionTitle eyebrow="BACKGROUND" title={<>Education & <em>learning.</em></>} desc="The academic and technical foundations behind my work."/><div className="timeline"><div className="panel timeline-item"><GraduationCap/><div><h3>BSc Computer Science</h3><p>Multimedia University of Kenya</p><small>Undergraduate studies</small></div></div><div className="panel timeline-item"><BookOpen/><div><h3>Diploma in Software Engineering</h3><p>Zetech University</p></div></div><div className="panel timeline-item"><ShieldCheck/><div><h3>CCNA</h3><p>Networking certification</p></div></div></div></motion.div>}
function Contact(){return <motion.div {...motionProps}><SectionTitle eyebrow="LET'S CONNECT" title={<>Have a project? <em>Let's talk.</em></>} desc="Open to discussing web applications, backend development, and UI/UX collaborations."/><div className="contact-layout"><div className="panel"><h3>Start a conversation</h3><p>Tell me about your idea, the problem you're solving, or the website you need.</p><a href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn primary"><MessageCircle size={19}/> Message on WhatsApp <ArrowUpRight size={17}/></a><a href={`mailto:${PROFILE.email}?subject=Project%20inquiry`} className="btn secondary"><Mail size={18}/> Send an email</a></div><div className="panel contact-list">{contact.map(item=><IconLink item={item} key={item.label}/>)}</div></div></motion.div>}
export default function App() {
  const gh = useGithub();
  const [selection, setSelection] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = selection?.name ?? 'Home';
  const menuToggle = useRef(null);
  const sectionPanel = useRef(null);

  useEffect(() => {
    if (!selection) return;

    if (selection.name !== 'Home' && window.matchMedia('(max-width: 850px)').matches) {
      sectionPanel.current?.focus({ preventScroll: true });
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      sectionPanel.current?.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'instant' : 'smooth' });
    } else {
      if (selection.fromMenu) menuToggle.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [selection]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuToggle.current?.focus();
  };
  const navigate = (name, fromMenu = false) => {
    setSelection({ name, fromMenu });
    setMenuOpen(false);
  };
  const views = {
    Home: <Home navigate={navigate} gh={gh}/>,
    About: <About/>,
    Skills: <Skills/>,
    Projects: <Projects gh={gh}/>,
    Experience: <Experience/>,
    Education: <Education/>,
    Contact: <Contact/>,
  };

  return (
    <div className="app-shell">
      <div className="ambient ambient-a"/>
      <div className="ambient ambient-b"/>
      <header className="topbar" onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen) closeMenu();
      }}>
        <div className="topbar-actions">
          <button className="menu-toggle" ref={menuToggle} aria-controls="section-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
            <Menu size={19} aria-hidden="true"/>
            Menu
            <ChevronDown className="menu-arrow" size={16} aria-hidden="true"/>
          </button>
          <CvDownload className="topbar-cv"/>
        </div>
        <TopStatus/>
        <nav className="navigation" id="section-navigation" aria-label="Main navigation" hidden={!menuOpen}>
          {[['Home', Terminal], ...NAV].map(([name, Icon]) => (
            <button key={name} onClick={() => navigate(name, true)} aria-current={active === name ? 'page' : undefined}>
              <Icon size={16} aria-hidden="true"/> <span>{name}</span>
            </button>
          ))}
        </nav>
      </header>
      <div className="workspace">
        <aside className="sidebar">
          <div className="portrait-frame"><span className="ring ring-a"/><span className="ring ring-b"/><img src="/vincent-aol.jpg" alt="Vincent Aol portrait" width="214" height="214"/></div>
          <h2>VINCENT <em>AOL</em></h2>
          <p className="sidebar-title">Full-Stack Software Developer</p>
          <p className="sidebar-sub">Backend / Frontend / UI/UX</p>
          <div className="sidebar-contacts">{contact.map(item => <IconLink key={item.label} item={item} compact/>)}</div>
          <div className="sidebar-bottom"><span className="status-dot"/> OPEN TO OPPORTUNITIES</div>
        </aside>
        <main className="main-panel" ref={sectionPanel} tabIndex={-1}>
          <div className="panel-edge panel-edge-tl"/>
          <div className="panel-edge panel-edge-tr"/>
          <AnimatePresence mode="wait"><div key={active}>{views[active]}</div></AnimatePresence>
        </main>
      </div>
      <footer className="footer">
        <span><Activity size={17}/> TECH STACK:</span>
        <div className="footer-tech">{['Java','Python','JavaScript','React','Spring Boot','PostgreSQL','Docker'].map(tech => <span key={tech}>{tech}</span>)}</div>
        <span className="footer-right"><Sparkles size={15}/> BUILT BY VINCENT AOL</span>
      </footer>
    </div>
  );
}
