import { createElement, useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Code2, Copy, RotateCcw, Github, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { SiJavascript, SiTypescript, SiExpress, SiReact, SiNextdotjs, SiNodedotjs, SiNestjs, SiMongodb, SiPostgresql, SiFlutter, SiPython } from 'react-icons/si'
import mayfordScreenshot from './assets/mayford-about-desktop.png'
import mayfordTrainingScreenshot from './assets/mayford-training.png'
import mayfordProgramScreenshot from './assets/mayford-training-program.png'
import hexaScreenshot from './assets/hexa-assessment.png'

// Media for the CRM project. Drop files into src/assets and import them here.
// TODO(media): add a CRM dashboard screenshot, e.g. `import crmScreenshot from './assets/crm-dashboard.png'`
const crmScreenshot = null
// TODO(media): add a short (5–10s) muted looping screen recording, e.g. `import crmVideo from './assets/crm-demo.mp4'`
const crmVideo = null
// TODO(media): add a Social Media Platform screenshot, e.g. `import socialScreenshot from './assets/social-feed.png'`
const socialScreenshot = null

const projects = [
  {
    title: 'CRM and Business Management Application', type: 'Business application · Developer', kind: 'crm', status: 'In progress',
    description: 'Customer and lead management with an integrated AI assistant that answers business questions and helps qualify leads.',
    // TODO(stack): confirm the full stack. The linked deployment serves Next.js; backend and database still to confirm (NestJS or Node.js? MongoDB?).
    stack: ['Next.js'],
    screenshot: crmScreenshot,
    // TODO(link): confirm this deployment should be public. The landing page is the client-facing site; the CRM itself is behind /login.
    liveUrl: 'https://dar-crm123.vercel.app/',
    githubUrl: '', // TODO(link): add the GitHub repository URL, or leave empty to hide the button
  },
  { title: 'Dispatch & GPS Platform', type: 'Internal client system · Contributor', description: 'Contributed the Flutter driver app and NestJS backend components to an internal dispatch system with live driver tracking, load and route management, and media sharing.', stack: ['NestJS', 'Flutter', 'WebSockets', 'Cloudinary'], kind: 'dispatch', status: 'Client project · private' },
  { title: 'Social Media Platform', type: 'Full-stack web application', description: 'A social network with real-time messaging, media uploads, and secure account access.', stack: ['React', 'NestJS', 'MongoDB', 'WebSockets'], kind: 'social', status: 'Full-stack project',
    screenshot: socialScreenshot,
    liveUrl: '', // TODO(link): add the live demo URL; the button stays hidden while this is empty
    githubUrl: '', // TODO(link): add the GitHub repository URL; the button stays hidden while this is empty
  },
  { title: 'Hexa AI', type: 'Internship frontend assessment', description: 'A frontend assignment completed during my internship on my own GitHub account, with product, careers, privacy, and contact pages.', stack: ['Next.js', 'TypeScript', 'React'], kind: 'hexa', status: 'Live assessment demo', liveUrl: 'https://hexa-ai-two.vercel.app/' },
  { title: 'Mayford Engineering', type: 'Business website', description: 'Responsive About and Case Studies sections, plus Training pages and their content for an industrial consulting website.', stack: ['Responsive UI', 'Content', 'Frontend'], kind: 'mayford', status: 'Live website', liveUrl: 'https://www.mayfordeng.com/about' },
]
const services = [
  ['Full-Stack Web Development', 'Complete web products, from the interface to APIs and databases.'],
  ['E-commerce Development', 'Clear shopping experiences and integrations that help businesses sell online.'],
  ['Custom Business Applications', 'Dashboards, dispatch tools, and internal systems shaped around how your team works.'],
  ['Flutter Mobile Apps', 'Cross-platform mobile apps connected to the systems behind your business.'],
]
const skills = [
  ['JavaScript', SiJavascript], ['TypeScript', SiTypescript], ['React', SiReact], ['Next.js', SiNextdotjs],
  ['Node.js', SiNodedotjs], ['Express.js', SiExpress], ['NestJS', SiNestjs], ['MongoDB', SiMongodb],
  ['PostgreSQL / SQL', SiPostgresql], ['Flutter', SiFlutter], ['Python', SiPython],
]
const process = [
  ['Discovery', 'Understand your goals, users, and requirements.'],
  ['Planning', 'Shape the solution and agree on the direction.'],
  ['Build & test', 'Develop, review, and refine the product.'],
  ['Launch', 'Deliver a working application and a clear handover.'],
]
const projectDetails = [
  {
    title: 'CRM and Business Management Application',
    // TODO(copy): check the problem statement matches the client's brief.
    problem: 'Customer and lead information needed one home, with a quicker way to answer everyday business questions and decide which leads to pursue.',
    contribution: 'Working as a developer on customer and lead management, and on an integrated AI assistant that answers business questions and helps with lead qualification. Customer data is currently entered manually.',
    outcome: 'In progress. Results will be added once the application is in day-to-day use.', // TODO(copy): replace with a real outcome when there is one
    availability: 'Work in progress. The CRM dashboard requires a login.',
    video: crmVideo,
  },
  { title: 'Dispatch & GPS Platform', problem: 'Dispatchers needed a shared view of driver locations and load status without relying on phone calls.', contribution: 'Contributed to the driver-facing Flutter app and to NestJS backend components, including the real-time location data flow and Cloudinary image and video sharing.', availability: 'Internal client system; no public demo or source repository.' },
  { title: 'Social Media Platform', problem: 'A social product needs immediate conversation updates, media sharing, and secure user access.', contribution: 'Built a full-stack application with real-time messaging, media uploads, and JWT authentication.', availability: 'A public demo and repository link have not been provided yet.' },
  { title: 'Hexa AI', problem: 'The internship assessment called for a polished frontend that explains an AI voice product and supports hiring and enquiries.', contribution: 'Built four feature pages plus Careers, Privacy Policy, and a multi-field Contact page in Next.js and TypeScript using my own GitHub account. This was training and assessment work during my internship.', availability: 'The linked Vercel deployment is my assessment demo, not a claim that I built the company’s production product.' },
  { title: 'Mayford Engineering', problem: 'An industrial consultancy needed structured pages that make its work and training easier to explore.', contribution: 'Built responsive About and Case Studies sections, and the Training section with its content, learning formats, calendar, and individual program pages.', availability: 'Public About and Training pages are linked here.' },
]
const trainingPages = [
  ['Training overview', '/training'], ['Physical classroom', '/training/physical-classroom'],
  ['Live virtual', '/training/live-virtual'], ['Online learning', '/training/online-learning'],
  ['Training calendar', '/training/calendar'],
  ['Process Safety Management', '/training/programs/process-safety-management-psm'],
  ['HAZOP training', '/training/programs/hazop-training'],
  ['Safety Integrity Level', '/training/programs/safety-integrity-level-sil'],
  ['Quantitative Risk Assessment', '/training/programs/quantitative-risk-assessment-qra'],
  ['Human Factors Engineering', '/training/programs/human-factors-engineering'],
]
function MayfordTrainingWork() {
  return <div className="training-work"><h4>Training pages and content</h4><p>I built the Training section and its page content, including learning formats, the calendar, and program pages.</p><div className="training-shots"><img src={mayfordTrainingScreenshot} alt="Mayford Training Program page" loading="lazy"/><img src={mayfordProgramScreenshot} alt="Mayford Process Safety Management course page" loading="lazy"/></div><div className="training-links">{trainingPages.map(([title,path]) => <a key={path} href={`https://www.mayfordeng.com${path}`} target="_blank" rel="noreferrer">{title} <ArrowUpRight size={14}/></a>)}</div></div>
}
const EMAIL = 'abdulmoid648@gmail.com'
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for browsers or contexts without the async Clipboard API.
    const field = Object.assign(document.createElement('textarea'), { value: text })
    field.setAttribute('readonly', '')
    field.style.cssText = 'position:fixed;opacity:0'
    document.body.append(field)
    field.select()
    const ok = document.execCommand('copy')
    field.remove()
    return ok
  }
}
function CopyEmailButton() {
  const [state, setState] = useState('idle')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    setState(await copyText(EMAIL) ? 'copied' : 'failed')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2000)
  }
  return <button type="button" className={`copy-button ${state}`} onClick={copy} aria-label={state === 'idle' ? `Copy email address ${EMAIL}` : undefined}>
    {state === 'copied' ? <Check size={16} aria-hidden="true"/> : <Copy size={16} aria-hidden="true"/>}
    <span aria-live="polite">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : 'Copy email'}</span>
  </button>
}
function InquiryForm() {
  const [fields, setFields] = useState({ name: '', email: '', type: '', budget: '', requirements: '' })
  const set = event => setFields({ ...fields, [event.target.name]: event.target.value })
  const send = event => {
    event.preventDefault()
    const subject = encodeURIComponent(`Project enquiry: ${fields.type || 'New project'}`)
    const body = encodeURIComponent(`Name: ${fields.name}\nEmail: ${fields.email}\nProject type: ${fields.type}\nBudget: ${fields.budget || 'Not specified'}\n\nRequirements:\n${fields.requirements}`)
    window.location.href = `mailto:abdulmoid648@gmail.com?subject=${subject}&body=${body}`
  }
  return <form className="inquiry-form" onSubmit={send}><h3>Tell me about your project</h3><p>This opens your email app with the details filled in.</p><div className="form-row"><label>Your name<input name="name" value={fields.name} onChange={set} required autoComplete="name"/></label><label>Email<input name="email" type="email" value={fields.email} onChange={set} required autoComplete="email"/></label></div><div className="form-row"><label>Project type<select name="type" value={fields.type} onChange={set} required><option value="">Select a type</option><option>Web application</option><option>E-commerce</option><option>Business system / dashboard</option><option>Flutter mobile app</option><option>Other</option></select></label><label>Approximate budget (optional)<select name="budget" value={fields.budget} onChange={set}><option value="">Not sure yet</option><option>Under $1,000</option><option>$1,000–$5,000</option><option>$5,000–$10,000</option><option>Over $10,000</option></select></label></div><label>What are you building?<textarea name="requirements" value={fields.requirements} onChange={set} required rows="4" placeholder="The problem, key features, and any timeline..."/></label><button className="button" type="submit">Prepare Email <ArrowRight size={18}/></button></form>
}
const counter = (index, total) => `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Empty media slot. The TODO hint only shows in development builds, so visitors see a neutral frame.
function MediaPlaceholder({ label, todo }) {
  return <div className="media-placeholder" role="img" aria-label={label}><span>{label}</span>{import.meta.env.DEV && <small>TODO: {todo}</small>}</div>
}
function BrowserFrame({ address, label, illustrative = false, children }) {
  return <div className={illustrative ? "project-preview browser-frame illustrative" : "project-preview browser-frame"}>
    <div className="browser-bar" aria-hidden="true"><span className="browser-dots"><i/><i/><i/></span><span className="browser-address">{address}</span></div>
    <div className="browser-view">{children}</div>
    {label && <span className="preview-label">{label}</span>}
  </div>
}
const hostOf = url => { try { return new URL(url).host } catch { return "" } }
const screenshots = { mayford: [mayfordScreenshot, "Mayford Engineering Consulting About page", "Actual website screenshot"], hexa: [hexaScreenshot, "Hexa AI frontend assessment homepage", "Actual assessment screenshot"] }
function ProjectPreview({ project: { kind, status, screenshot, title, liveUrl } }) {
  const address = hostOf(liveUrl) || (kind === "dispatch" ? "internal · fleet / overview" : kind + " · preview")
  if (screenshots[kind]) { const [src, alt, label] = screenshots[kind]; return <BrowserFrame address={address} label={label}><img src={src} alt={alt} loading="lazy"/></BrowserFrame> }
  if (kind === "dispatch") return <BrowserFrame address={address} label={`${status} · illustrative preview`} illustrative>
    <div className="mock-content" role="img" aria-label="Illustrative fleet overview interface"><div className="mock-sidebar"><b>◈</b><i/><i/><i/><i/></div><div className="mock-body"><small>LIVE OPERATIONS</small><strong>Fleet overview</strong><div className="mock-metrics"><i/><i/><i/></div><div className="mock-chart"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div></div>
  </BrowserFrame>
  return <BrowserFrame address={address} label={status}>{screenshot ? <img src={screenshot} alt={`${title} screenshot`} loading="lazy"/> : <MediaPlaceholder label="Screenshot to be added" todo={`add screenshot (${kind}Screenshot in App.jsx)`}/>}</BrowserFrame>
}
const HERO_PHASES = [
  { step: 'Request', label: 'Request received', agent: 'Listening' },
  { step: 'Architect', label: 'Architecture mapped', agent: 'Mapping' },
  { step: 'Connect', label: 'Systems connected', agent: 'Connecting' },
  { step: 'Deliver', label: 'Product delivered', agent: 'Delivered' },
]
const HERO_STEP_MS = 720 // 4 phases ≈ 3s including the final transition, then it rests
function HeroVisual() {
  const last = HERO_PHASES.length - 1
  const [phase, setPhase] = useState(() => prefersReducedMotion() ? last : 0)
  const [run, setRun] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion()) return // initial state is already the final frame
    const timers = HERO_PHASES.slice(1).map((_, i) => setTimeout(() => setPhase(i + 1), HERO_STEP_MS * (i + 1)))
    return () => timers.forEach(clearTimeout)
  }, [run])
  const current = HERO_PHASES[phase]
  return <div className="agent-visual spatial-scene" data-phase={phase} role="img" aria-label="Illustration: an AI agent maps an application architecture, connects its systems, then assembles a client management dashboard with sample data">
    <div className="scene-head"><span className="scene-title"><i/> AUTONOMOUS BUILD</span><span className="scene-phase" aria-hidden="true"><b key={current.label}>{current.label}</b></span></div>
    <div className="scene-stage" aria-hidden="true">
      <div className="scene-request"><small>CLIENT BRIEF</small><strong>Automate my client pipeline.</strong><span>CRM · qualification · follow-up</span></div>
      <svg className="scene-wiring" viewBox="0 0 600 340" preserveAspectRatio="none"><path className="wire w1" d="M300 170 C220 130 160 92 92 80"/><path className="wire w2" d="M300 170 C380 130 440 92 508 80"/><path className="wire w3" d="M300 170 C215 200 150 245 98 270"/><path className="wire w4" d="M300 170 C385 200 450 245 502 270"/><path className="wire w5" d="M300 170 C300 220 300 260 300 315"/></svg>
      <div className="agent-orbit orbit-one"/><div className="agent-orbit orbit-two"/>
      <div className="central-agent"><div className="agent-halo"/><span className="agent-sigil">A<span>✳</span></span><small>ORCHESTRATOR</small><b className="agent-thinking">{current.agent.toUpperCase()}</b></div>
      <div className="orbit-node orbit-frontend"><b>Frontend</b><small>React interface</small></div>
      <div className="orbit-node orbit-backend"><b>Backend API</b><small>NestJS services</small></div>
      <div className="orbit-node orbit-database"><b>Database</b><small>Client records</small></div>
      <div className="orbit-node orbit-ai"><b>AI + Workflow</b><small>Qualify · follow up</small></div>
      <div className="orbit-node orbit-services"><b>Services</b><small>Email · calendar</small></div>
      <div className="scene-code"><span>BUILD PLAN <i>READY</i></span><code>lead → qualify → save → follow up</code></div>
      <div className="scene-product"><div className="product-top"><b>CLIENTS</b><span className="sample-badge">Sample data</span><span>⌕ &nbsp; ＋</span></div><div className="product-kpis"><span><small>CLIENTS</small><b>248</b></span><span><small>ACTIVE LEADS</small><b>18</b></span></div><div className="product-row"><i/> <span>Northstar Studio<small>Qualified · Follow-up scheduled</small></span><b>↗</b></div><div className="product-row"><i/> <span>Fieldwork Co.<small>New inquiry · AI reviewed</small></span><b>↗</b></div></div>
    </div>
    <div className="scene-footer" aria-hidden="true">{HERO_PHASES.map(({ step }, i) => <span key={step} className={i === phase ? 'is-current' : i < phase ? 'is-done' : undefined}>{i > 0 && <i/>}{step.toUpperCase()}</span>)}</div>
    <button type="button" className="scene-replay" onClick={() => { setPhase(0); setRun(r => r + 1) }} aria-label="Replay the build animation"><RotateCcw size={13} aria-hidden="true"/> Replay</button>
  </div>
}
const REVEAL_SELECTOR = '.section-heading, .project-card, .service-card, .about-grid > *, .process-grid, .process-step, .contact-panel, #project-details h2, .detail-card, .inquiry-form'
// Fade-and-rise each block once as it scrolls into view. Skipped entirely with reduced motion.
function useRevealOnScroll(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion() || !('IntersectionObserver' in window)) return
    const items = [...root.querySelectorAll(REVEAL_SELECTOR)]
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    items.forEach(el => {
      // Already on screen at load: show without animating, so nothing flickers.
      if (el.getBoundingClientRect().top < window.innerHeight) return
      const siblings = [...el.parentElement.children].filter(child => child.matches(REVEAL_SELECTOR))
      el.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(el), 5) * 60}ms`)
      el.classList.add('reveal')
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [rootRef])
}
// "How I work": fill each step's segment of the progress line, in order, as the steps come into view.
function useProcessProgress(listRef) {
  useEffect(() => {
    const steps = [...(listRef.current?.children ?? [])]
    const activate = (from, to, stagger) => { for (let i = from; i <= to; i++) { steps[i].style.setProperty('--fill-delay', `${(i - from) * stagger}ms`); steps[i].classList.add('is-active') } }
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) { activate(0, steps.length - 1, 0); return }
    let reached = -1
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      const index = steps.indexOf(entry.target)
      if (!entry.isIntersecting || index <= reached) return
      activate(reached + 1, index, 220)
      reached = index
      if (reached === steps.length - 1) observer.disconnect()
    }), { threshold: 0.6 })
    steps.forEach(step => observer.observe(step))
    return () => observer.disconnect()
  }, [listRef])
}
function App() {
  const siteRef = useRef(null)
  const processRef = useRef(null)
  useRevealOnScroll(siteRef)
  useProcessProgress(processRef)
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark' } catch { return 'dark' }
  })
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('portfolio-theme', next) } catch { /* Theme still works for this visit. */ }
  }
  return <div className="site" data-theme={theme} ref={siteRef}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="container nav-inner"><a className="brand" href="#home" onClick={() => setMenuOpen(false)}>AM<span>.</span> <small>Abdul Moied</small></a><nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">{['Projects','Services','About','Contact'].map(item => <a href={`#${item.toLowerCase()}`} key={item} onClick={() => setMenuOpen(false)}>{item}</a>)}</nav><div className="nav-actions"><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>{theme === 'dark' ? <Moon size={18}/> : <Sun size={18}/>}</button><a className="button header-cta" href="#contact">Hire Me <ArrowUpRight size={16}/></a><button className="menu-button" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X/> : <Menu/>}</button></div></div></header>
    <main id="main">
      <section className="hero section" id="home"><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow"><i/> AVAILABLE FOR PROJECTS · REMOTE</div><h1>I build CRMs, dashboards and <span>AI&#8209;powered tools for growing businesses.</span></h1><p>I'm a Full-Stack Developer building modern web applications, custom business systems with AI integration, e-commerce platforms, and mobile apps. From first idea to a product people can use.</p><div className="hero-actions"><a className="button" href="#projects">View My Work <ArrowRight size={18}/></a><a className="button button-outline" href="#contact">Let's Work Together <ArrowUpRight size={18}/></a></div><div className="hero-footnote">REACT · NEXT.JS · NESTJS · FLUTTER <span>BASED IN LAHORE · WORKING REMOTELY</span></div></div><HeroVisual/></div></section>
      <section className="section section-alt" id="projects"><div className="container"><div className="section-heading"><div><div className="kicker">SELECTED WORK</div><h2>Proof is in the <span>projects.</span></h2></div><p>A selection of products and websites I've built or contributed to.</p></div><div className="project-grid">{projects.map((p, index) => <article className={index === 0 ? 'project-card featured' : 'project-card'} key={p.title}><ProjectPreview project={p}/><div className="project-details"><div className="project-meta"><span>{p.type}</span><span>{counter(index, projects.length)}</span></div><h3>{p.title}</h3><p>{p.description}</p><div className="project-bottom"><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-links"><a href={`#project-${index+1}`} aria-label={`Read details about ${p.title}`}>Details <ArrowRight size={16}/></a>{p.liveUrl && <a className="live-link" href={p.liveUrl} target="_blank" rel="noreferrer" aria-label={`View ${p.title} live (opens in a new tab)`}>Live <ArrowUpRight size={16}/></a>}{p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" aria-label={`View ${p.title} source on GitHub (opens in a new tab)`}><Github size={15}/> GitHub</a>}</div></div></div></article>)}</div><p className="project-note">Mayford and Hexa AI use actual site screenshots. The Dispatch preview is illustrative.</p></div></section>
      <section className="section" id="services"><div className="container"><div className="section-heading"><div><div className="kicker">WHAT I DO</div><h2>Solutions built around <span>your business.</span></h2></div><p>Practical development services, from a single feature to an entire product.</p></div><div className="service-grid">{services.map(([title,body])=><article className="service-card" key={title}><div className="service-icon"><Code2 size={24}/></div><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
      <section className="section section-alt" id="about"><div className="container about-grid"><div><div className="kicker">ABOUT ME</div><h2>One developer.<br/><span>The whole picture.</span></h2><p>I'm Abdul Moied, a Full-Stack Developer who enjoys turning complicated requirements into clear, reliable applications. I work across frontend, backend, and mobile development, with a particular interest in real-time systems.</p><p>I've contributed to live tracking and dispatch features for a trucking business and shipped production frontend work for client websites and products. I like working closely with founders and small teams, understanding the problem, and seeing the solution through to delivery.</p><a className="text-link" href="mailto:abdulmoid648@gmail.com">Tell me about your project <ArrowRight size={18}/></a></div><div className="expertise"><div className="expertise-heading">TECHNOLOGIES & EXPERTISE <span>◈</span></div><div className="skills-grid">{skills.map(([name,Icon])=><div className="skill" key={name}>{createElement(Icon, { size: 22 })}<span>{name}</span></div>)}</div><div className="education">✓ &nbsp; BS Computer Science · Riphah International University</div></div></div></section>
      <section className="section"><div className="container"><div className="kicker">HOW I WORK</div><h2>A clear path from <span>idea to launch.</span></h2><ol className="process-grid" ref={processRef}>{process.map(([title,body])=><li className="process-step" key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol></div></section>
      <section className="section contact-section" id="contact"><div className="container contact-panel"><div><div className="kicker">LET'S CONNECT</div><h2>Have a Project in Mind?<br/><span>Let's Build It.</span></h2><p>Tell me what you're working on. I'm open to remote projects and conversations with teams building something useful.</p><a className="button" href="mailto:abdulmoid648@gmail.com?subject=Project%20inquiry">Start a Conversation <ArrowRight size={18}/></a></div><div className="contact-links"><div className="contact-email"><a href={`mailto:${EMAIL}`}><Mail size={20}/><span><small>EMAIL</small>{EMAIL}</span></a><CopyEmailButton/></div><a href="https://www.linkedin.com/in/abdul-moied-farooq-0639b8304/" target="_blank" rel="noreferrer"><ArrowUpRight size={20}/><span><small>CONNECT</small>LinkedIn</span><ArrowUpRight size={18}/></a><a href="https://github.com/abdulmoid648" target="_blank" rel="noreferrer"><Github size={20}/><span><small>SEE MY CODE</small>GitHub</span><ArrowUpRight size={18}/></a></div></div></section>
      <section className="section section-alt" id="project-details"><div className="container"><div className="kicker">PROJECT CONTEXT</div><h2>What I worked on and <span>why it matters.</span></h2><div className="detail-grid">{projectDetails.map((item, index) => <article className="detail-card" key={item.title} id={`project-${index + 1}`}><span className="kicker">{counter(index, projectDetails.length)}</span><h3>{item.title}</h3>{'video' in item && (item.video ? <video className="detail-video" src={item.video} muted loop playsInline autoPlay={!prefersReducedMotion()} controls preload="metadata" aria-label={`${item.title} screen recording`}/> : import.meta.env.DEV && <MediaPlaceholder label="Screen recording to be added" todo="add a short looping video (crmVideo in App.jsx)"/>)}<h4>The problem</h4><p>{item.problem}</p><h4>My contribution</h4><p>{item.contribution}</p>{item.outcome && <><h4>Outcome</h4><p>{item.outcome}</p></>}<small>{item.availability}</small>{item.title === 'Mayford Engineering' && <MayfordTrainingWork/>}</article>)}</div></div></section>
      <section className="section inquiry-section"><div className="container"><InquiryForm/></div></section>
    </main><footer><div className="container footer-inner"><span className="brand">AM<span>.</span></span><span>© {new Date().getFullYear()} Abdul Moied. Built with purpose.</span><a href="#home">Back to top ↑</a></div></footer>
  </div>
}
export default App
