import { createElement, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { AnimatePresence, LazyMotion, m as Motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Copy, FileText, Github, Globe, LayoutDashboard, Lock, Mail, Menu, Moon, Phone, Server, Smartphone, Sun, X } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa'
import { TbBrandReactNative } from 'react-icons/tb'
import { SiJavascript, SiTypescript, SiExpress, SiReact, SiNextdotjs, SiNodedotjs, SiNestjs, SiMongodb, SiPostgresql, SiFlutter, SiPython } from 'react-icons/si'
// Screenshots are 1200×833 WebP (re-encoded from 1440×1000 PNGs); the frame crops them to 16:9.
import mayfordScreenshot from './assets/mayford-about-desktop.webp'
import hexaScreenshot from './assets/hexa-assessment.webp'
// QRMadeEasy: home, features and mobile are public pages of qrmadeasy.com captured with headless Chrome;
// the logged-in screens and the PDF report come from my own records (account email cropped out).
import qrHome from './assets/projects/qrmadeasy/qrmadeasy-home.webp'
import qrFeatures from './assets/projects/qrmadeasy/qrmadeasy-features.webp'
import qrMobile from './assets/projects/qrmadeasy/qrmadeasy-mobile.webp'
import qrDashboard from './assets/projects/qrmadeasy/qrmadeasy-dashboard.webp'
import qrDetail from './assets/projects/qrmadeasy/qrmadeasy-qr-detail.webp'
import qrCreate from './assets/projects/qrmadeasy/qrmadeasy-create-premium.webp'
import qrReport from './assets/projects/qrmadeasy/qrmadeasy-pdf-report.webp'
// Hero "live proof" thumbnails: 560×350 crops of the Mayford and QRMadeEasy screenshots.
import mayfordThumb from './assets/projects/hero/mayford-thumb.webp'
import qrThumb from './assets/projects/hero/qrmadeasy-thumb.webp'
// Social Media App: screenshots from the local build, cropped to the app screen (no status bar or browser bar),
// with the dummy email addresses painted out.
import socialSidebar from './assets/projects/social/social-sidebar.webp'
import socialNewPost from './assets/projects/social/social-new-post.webp'
import socialNotifications from './assets/projects/social/social-notifications.webp'
import socialDiscover from './assets/projects/social/social-discover.webp'
import socialComments from './assets/projects/social/social-comments.webp'
import socialProfile from './assets/projects/social/social-profile.webp'

// Project media. Drop files into src/assets and import them here. A card with no image simply shows no media.
// Dispatch is a private, company-owned product: its screenshots are withheld (see mediaNote).
const dispatchScreenshot = null
const codeJudgeScreenshot = null // TODO(code-judge): add a screenshot

// group: which sub-section the card sits in (see PROJECT_GROUPS). types: filter tags (web, mobile, fullstack), also shown as a badge.
// highlights: a muted summary block on the right of a wide card that has no screenshot.
// Live/GitHub buttons render only when the URL is non-empty.
// `did` may be a list of bullets. draft: true keeps a card off the page until its details are filled in.
// shots: images shown across the card with a lightbox; shotsVisible limits how many show in the card (the lightbox has all).
// mediaNote: a short line shown instead of screenshots (e.g. withheld under NDA).
// gallery: optional screenshots shown in the details panel; { todo } entries are visible placeholder slots.
const projectData = [
  {
    group: 'building', types: ['fullstack', 'mobile'],
    highlights: ['Flutter (Android + Web)', 'NestJS API', 'Neon PostgreSQL', 'AI assistant'],
    kind: 'dispatch', title: 'Dispatch: Freight Operations Platform', label: 'Company product · Private / NDA', tag: 'Built solo',
    description: 'A Flutter app for Android and web, backed by a NestJS API and PostgreSQL, that connects truck drivers and fleet owners for day-to-day freight operations.',
    stack: ['Flutter', 'NestJS', 'PostgreSQL', 'Render', 'Neon'],
    screenshot: dispatchScreenshot, liveUrl: '', githubUrl: '',
    // e.g. shots: [{ src: dispatchPhone, width: 780, height: 1688, alt: 'Dispatch driver app on Android' }, { src: dispatchWeb, width: 1200, height: 750, alt: 'Dispatch fleet-owner dashboard on the web' }]
    mediaNote: 'UI screenshots withheld; live walkthrough on request.',
    shots: [], shotsCaption: 'Driver app + fleet-owner dashboard, live tracking',
    goal: 'Replace phone calls and paperwork between drivers and fleet owners with one app for loads, tracking and documents.',
    did: 'As the sole developer at RedFox Dispatch, built driver and fleet-owner accounts, load posting and bidding, live tracking with shareable links, document uploads, and an AI dispatch assistant, using a Flutter app (Android and web) and a NestJS API.',
    outcome: 'Running on Android and web, with the backend on Render and the database on Neon PostgreSQL. Also includes an industry social feed, recruitment listings, factoring submissions, compliance tracking, corridor messaging and dashboards.',
  },
  {
    group: 'production', types: ['web'],
    kind: 'mayford', title: 'Mayford Engineering', label: 'Professional · Verdant Soft (client site)',
    description: 'Responsive About and Case Studies sections, plus Training pages and their content for an industrial consulting website.',
    stack: ['Responsive UI', 'Content', 'Frontend'],
    screenshot: mayfordScreenshot, screenshotAlt: 'Mayford Engineering Consulting About page', screenshotLabel: 'Actual website screenshot',
    liveUrl: 'https://www.mayfordeng.com/about', githubUrl: '',
    goal: 'An industrial consultancy needed structured pages that make its work and training easier to explore.',
    did: 'Built responsive About and Case Studies sections, and the Training section with its content, learning formats, calendar, and individual program pages.',
    outcome: 'Live on mayfordeng.com.',
    outcomeLink: ['Training overview', 'https://www.mayfordeng.com/training'],
  },
  {
    group: 'production', types: ['web', 'fullstack'],
    kind: 'qrmadeeasy', title: 'QRMadeEasy', label: 'Professional · Verdant Soft (client site)',
    description: 'QR code generator with dynamic codes, scan analytics and Free/Basic/Premium plans.',
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'REST API'],
    screenshot: qrHome, screenshotSize: [1200, 750], screenshotAlt: 'QRMadeEasy homepage with QR code generator form', screenshotLabel: 'Actual website screenshot',
    liveUrl: 'https://www.qrmadeasy.com/', githubUrl: '',
    goal: 'Let businesses see how, when and where their QR codes are scanned, and unlock features by plan.',
    did: [
      'Built scan tracking: each QR code points to a redirect endpoint that checks the code exists, is active and not expired, then redirects the visitor to the original link.',
      'Recorded every scan in PostgreSQL via Prisma: time, device and OS (parsed from the user-agent), IP address and approximate location (country, city, coordinates) from IP geolocation, with 24-hour caching of lookups.',
      'Built the analytics: total, unique and repeat scans; scans by day, device, QR code and country/city; country filtering; and PDF dashboard and QR-listing reports.',
      'Implemented plan-based limits enforced in the backend: QR quotas (Free 10, Basic 50, Premium unlimited) and premium customisation checks for colour, text and logo, plus a reusable plan guard (Free < Basic < Premium).',
    ],
    gallery: [
      { src: qrHome, width: 1200, height: 750, alt: 'QRMadeEasy homepage with QR code generator form', caption: 'Homepage generator' },
      { src: qrFeatures, width: 1200, height: 512, alt: 'QRMadeEasy features page: easy to use, customisable, analytics and tracking, dynamic QR codes', caption: 'Features' },
      { src: qrMobile, width: 780, height: 1688, alt: 'QRMadeEasy QR code generator on a mobile screen', caption: 'Mobile generator' },
      { src: qrDashboard, width: 1200, height: 531, alt: 'QRMadeEasy scan analytics dashboard: scans by day, top-performing QR codes, location-based performance and devices breakdown', caption: 'Scan analytics dashboard' },
      { src: qrDetail, width: 1200, height: 644, alt: 'QRMadeEasy QR code detail page with its settings and per-code scan insights', caption: 'QR code detail with scan insights' },
      { src: qrCreate, width: 1200, height: 510, alt: 'QRMadeEasy Create QR Code form, with premium-only customisation fields marked by crown icons', caption: 'Plan limits / premium customisation' },
      { src: qrReport, width: 1200, height: 716, alt: 'QRMadeEasy PDF dashboard report exported from the analytics dashboard', caption: 'PDF dashboard report' },
    ],
  },
  {
    group: 'internship', types: ['web'],
    kind: 'hexa', title: 'Hexa AI', label: 'Internship assessment · Verdant Soft',
    description: 'A frontend assignment completed during my internship on my own GitHub account, with product, careers, privacy, and contact pages.',
    stack: ['Next.js', 'TypeScript', 'React'],
    screenshot: hexaScreenshot, screenshotAlt: 'Hexa AI frontend assessment homepage', screenshotLabel: 'Actual assessment screenshot',
    liveUrl: 'https://hexa-ai-two.vercel.app/', githubUrl: '',
    goal: 'The internship assessment called for a polished frontend that explains an AI voice product and supports hiring and enquiries.',
    did: 'Built four feature pages plus Careers, Privacy Policy, and a multi-field Contact page in Next.js and TypeScript using my own GitHub account. This was training and assessment work during my internship.',
    outcome: "Internship assessment build. The live link is my demo, not the company's product.",
  },
  {
    group: 'personal', types: ['mobile'],
    kind: 'social', title: 'Social Media App', label: 'Personal practice · React Native',
    description: 'A React Native social app built to practice real-time UI, media uploads, and JWT auth flows. Backend runs locally; UI screenshots shown above.',
    stack: ['React Native', 'Node.js', 'MongoDB', 'WebSockets', 'JWT'],
    liveUrl: '', githubUrl: '',
    shotsVisible: 4,
    shots: [
      { src: socialSidebar, width: 340, height: 588, alt: 'Social Media App side menu open over the home feed', caption: 'Sidebar menu' },
      { src: socialNewPost, width: 340, height: 588, alt: 'Social Media App new post screen with camera, photo and video options', caption: 'New post' },
      { src: socialNotifications, width: 340, height: 588, alt: 'Social Media App notifications with unread likes, comments and follows', caption: 'Notifications' },
      { src: socialDiscover, width: 340, height: 588, alt: 'Social Media App discover people list with follow buttons', caption: 'Discover people' },
      { src: socialComments, width: 340, height: 489, alt: 'Social Media App comments sheet on a post', caption: 'Comments' },
      { src: socialProfile, width: 340, height: 588, alt: 'Social Media App profile with post, follower and following counts', caption: 'Profile' },
    ],
    goal: 'Build a complete social app to practise real-time systems end to end.',
    did: 'Built the full stack: real-time messaging, media uploads and JWT authentication.',
    outcome: 'Working local prototype with 6 core screens (feed, post creation, notifications, comments, discover, profile). Backend not publicly deployed.',
  },
  {
    group: 'personal',
    draft: true, // TODO(code-judge): fill in the fields below, then remove this line to show the card.
    kind: 'codejudge', title: 'Online Code Judge (Violet Nexus)', label: 'University project',
    description: 'TODO(code-judge): add a one-line description.',
    stack: ['TODO(code-judge): stack'],
    screenshot: codeJudgeScreenshot, liveUrl: '', githubUrl: '',
    goal: 'TODO(code-judge): what was the project for?',
    did: 'TODO(code-judge): what did you build?',
    outcome: 'TODO(code-judge): outcome, grade or link.',
  },
]
const projects = projectData.filter(p => !p.draft)
// About card, right page: technologies grouped by area.
const skillGroups = [
  ['Frontend', [['React', SiReact], ['Next.js', SiNextdotjs], ['TypeScript', SiTypescript], ['JavaScript', SiJavascript]]],
  ['Backend & Data', [['NestJS', SiNestjs], ['Node.js', SiNodedotjs], ['Express.js', SiExpress], ['PostgreSQL', SiPostgresql], ['MongoDB', SiMongodb]]],
  ['Mobile & AI', [['Flutter', SiFlutter], ['React Native', TbBrandReactNative], ['Python (basic)', SiPython]]],
]
// How I work: [step, description, deliverable]
const process = [
  ['Discovery', 'Understand your goals, users, and requirements.', 'Feature list & scope'],
  ['Planning', 'Agree scope, fixed price and timeline.', 'Fixed quote + milestones'],
  ['Build & test', 'Ship small updates you can review every week.', 'Weekly live preview'],
  ['Launch', 'Deploy, hand over, and stay available for fixes.', 'Production deploy + handover'],
]
const workingTerms = [
  'Fixed-price quote before build starts',
  'Weekly reviewable updates (live preview link)',
  'Full source code & deployment handover',
  '1-week post-launch fix window',
  'Direct communication — no middlemen',
]
// What I solve: four broad pillars, each backed by real projects on this page.
// proof: [name, detail?, tag?] — tag renders as a small pill (e.g. Live).
const solves = [
  { title: 'Custom web apps, dashboards & internal tools', body: 'Role-based portals, operational dashboards, live tracking, document uploads, and structured workflows that replace spreadsheets and phone calls.', proof: [['Dispatch', 'Flutter + NestJS + PostgreSQL']], Icon: LayoutDashboard },
  { title: 'Backend APIs, databases & real-time systems', body: 'REST and WebSocket APIs, JWT auth, PostgreSQL / Prisma / MongoDB schemas, scan analytics, plan limits, and AI/workflow integrations.', proof: [['QRMadeEasy', 'NestJS + Prisma + PostgreSQL'], ['Dispatch', 'WebSockets + AI assistant']], Icon: Server },
  { title: 'Production websites & structured portals', body: 'Responsive React/Next.js sites with case studies, training pages, calendars, and multi-field forms — shipped on live client domains.', proof: [['Mayford Engineering', '', 'Live'], ['Hexa AI', 'Next.js + TypeScript']], Icon: Globe },
  { title: 'Cross-platform mobile apps', body: 'Flutter and React Native apps wired to real APIs, auth, uploads, and live updates.', proof: [['Social Media App', 'React Native'], ['Dispatch', 'Flutter (Android and web)']], Icon: Smartphone },
]
const EMAIL = 'abdulmoid648@gmail.com'
const GITHUB_URL = 'https://github.com/abdulmoid648'
const RESUME_URL = '/resume/Abdul-Moied-Farooq-Resume.pdf'
// Opens the CV PDF in a new tab (a plain link, so no popup blocker), with one accessible name everywhere.
const RESUME_LINK = { href: RESUME_URL, target: '_blank', rel: 'noopener noreferrer', 'aria-label': "View Abdul Moied Farooq's resume (PDF)" }
const LINKEDIN_URL = 'https://www.linkedin.com/in/abdul-moied-farooq-0639b8304/'
const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' }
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
// Web3Forms public access key: designed for client-side use, so it lives in the code.
const WEB3FORMS_KEY = '84978868-4bee-4e3f-95fe-6e6ee05ce753'
const WEB3FORMS_URL = 'https://api.web3forms.com/submit'
const EMPTY_INQUIRY = { name: '', email: '', project_type: '', budget: '', message: '' }
const inquiryChecks = {
  name: v => (v.trim() ? '' : 'Please enter your name.'),
  email: v => (!v.trim() ? 'Please enter your email.' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.'),
  project_type: v => (v ? '' : 'Please choose a project type.'),
  message: v => (v.trim() ? '' : 'Please tell me a little about the project.'),
}
const validateInquiry = fields => Object.fromEntries(Object.entries(inquiryChecks).map(([key, check]) => [key, check(fields[key])]).filter(([, error]) => error))
function InquiryForm() {
  const [fields, setFields] = useState(EMPTY_INQUIRY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const nameRef = useRef(null)
  const fieldError = (name, value) => inquiryChecks[name]?.(value) ?? ''
  const setError = (name, error) => setErrors(current => { const next = { ...current }; if (error) next[name] = error; else delete next[name]; return next })
  const change = event => {
    const { name, value } = event.target
    setFields(current => ({ ...current, [name]: value }))
    if (errors[name]) setError(name, fieldError(name, value)) // clear the message as soon as it's fixed
  }
  const blur = event => setError(event.target.name, fieldError(event.target.name, event.target.value))
  const submit = async event => {
    event.preventDefault()
    const form = event.currentTarget
    const found = validateInquiry(fields)
    setErrors(found)
    const firstInvalid = Object.keys(inquiryChecks).find(key => found[key])
    if (firstInvalid) { form.elements[firstInvalid]?.focus(); return }
    const data = new FormData(form)
    data.append('access_key', WEB3FORMS_KEY)
    data.append('subject', `Portfolio inquiry from ${fields.name.trim()}`)
    setStatus('sending')
    try {
      const response = await fetch(WEB3FORMS_URL, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
      const result = await response.json()
      setStatus(result.success === true ? 'sent' : 'error')
      if (result.success === true) setFields(EMPTY_INQUIRY)
    } catch {
      setStatus('error') // offline or blocked: keep the visitor's input
    }
  }
  const reset = () => {
    setFields(EMPTY_INQUIRY); setErrors({}); setStatus('idle')
    requestAnimationFrame(() => nameRef.current?.focus())
  }
  // Each field: aria-invalid + aria-describedby point at its inline error text.
  const a11y = name => ({ 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `${name}-error` : undefined, onBlur: blur })
  const errorText = name => errors[name] && <span className="field-error" id={`${name}-error`}>{errors[name]}</span>
  return <div className="inquiry-form">
    <h3>Tell me about your project</h3>
    <div className="form-status" aria-live="polite">
      {status === 'sent' && <p className="form-success">Thanks, I'll reply within one working day.</p>}
      {status === 'error' && <p className="form-error">Something went wrong. Email me directly at <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>}
    </div>
    {status === 'sent'
      ? <button type="button" className="button button-outline form-again" onClick={reset}>Send another message</button>
      : <form onSubmit={submit} noValidate>
        <input type="checkbox" name="botcheck" className="visually-hidden" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
        <div className="form-row">
          <div className="field"><label>Your name<input ref={nameRef} name="name" value={fields.name} onChange={change} required autoComplete="name" {...a11y('name')}/></label>{errorText('name')}</div>
          <div className="field"><label>Email<input name="email" type="email" value={fields.email} onChange={change} required autoComplete="email" {...a11y('email')}/></label>{errorText('email')}</div>
        </div>
        <div className="form-row">
          <div className="field"><label>Project type<select name="project_type" value={fields.project_type} onChange={change} required {...a11y('project_type')}><option value="">Select a type</option><option>Web application</option><option>E-commerce</option><option>Business system / dashboard</option><option>Flutter mobile app</option><option>Other</option></select></label>{errorText('project_type')}</div>
          <div className="field"><label>Approximate budget (optional)<select name="budget" value={fields.budget} onChange={change}><option value="">Not sure yet</option><option>Under $1,000</option><option>$1,000–$5,000</option><option>$5,000–$10,000</option><option>Over $10,000</option></select></label></div>
        </div>
        <div className="field"><label>What are you building?<textarea name="message" value={fields.message} onChange={change} required rows="4" placeholder="The problem, key features, and any timeline..." {...a11y('message')}/></label>{errorText('message')}</div>
        <button className="button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : <>Send message <ArrowRight size={18}/></>}</button>
      </form>}
  </div>
}
const counter = (index, total) => `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Empty media slot with a visible TODO (only used for gallery entries marked { todo }).
function MediaPlaceholder({ todo }) {
  return <div className="media-placeholder" role="img" aria-label={`Placeholder: ${todo}`}><span>TODO</span><small>{todo}</small></div>
}
// Project copy: strings that start with "TODO" render as visible placeholders (draft cards are hidden, so none ship).
const isTodo = text => text.startsWith('TODO')
function CopyText({ text }) {
  return isTodo(text) ? <p className="todo-text">{text}</p> : <p>{text}</p>
}
function BrowserFrame({ address, label, children }) {
  return <div className="project-preview browser-frame">
    <div className="browser-bar" aria-hidden="true"><span className="browser-dots"><i/><i/><i/></span><span className="browser-address">{address}</span></div>
    <div className="browser-view">{children}</div>
    {label && <span className="preview-label">{label}</span>}
  </div>
}
const hostOf = url => { try { return new URL(url).host } catch { return '' } }
function ProjectPreview({ project: { kind, title, screenshot, screenshotSize = [1200, 833], screenshotAlt, screenshotLabel, liveUrl } }) {
  return <BrowserFrame address={hostOf(liveUrl) || `${kind} · preview`} label={screenshotLabel}>
    <img src={screenshot} alt={screenshotAlt ?? `${title} screenshot`} width={screenshotSize[0]} height={screenshotSize[1]} loading="lazy" decoding="async"/>
  </BrowserFrame>
}
// Screenshots across the card: one image full width, a phone + web pair, or a row of phone screens.
// Only the first `visible` show in the card; any of them opens a lightbox that steps through all of them
// (arrow buttons or ←/→ keys). The lightbox is a native <dialog>: Esc closes it and focus returns to the thumbnail.
function ProjectShots({ title, shots, visible = shots.length, caption }) {
  const dialogRef = useRef(null)
  const [active, setActive] = useState(null)
  const show = index => { setActive(index); dialogRef.current?.showModal() }
  const close = () => dialogRef.current?.close()
  const step = delta => setActive(i => (i + delta + shots.length) % shots.length)
  const onKey = e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
  const current = active === null ? null : shots[active]
  const thumbs = shots.slice(0, visible)
  const phones = thumbs.every(shot => shot.height > shot.width)
  const layout = phones && thumbs.length > 2 ? ' is-phones' : thumbs.length > 1 ? ' is-pair' : ''
  return <figure className={`project-shots${layout}`} style={layout === ' is-phones' ? { '--cols': thumbs.length } : undefined}>
    <div className="shots-row">
      {thumbs.map((shot, i) => <button type="button" key={shot.src} className={`shot${shot.height > shot.width ? ' is-phone' : ''}`} onClick={() => show(i)} aria-label={`${shot.alt}: view larger (${i + 1} of ${shots.length})`}>
        <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async"/>
      </button>)}
    </div>
    {caption && <figcaption>{caption}</figcaption>}
    <dialog className="lightbox" ref={dialogRef} aria-label={`${title} screenshots`} onClose={() => setActive(null)} onKeyDown={onKey} onClick={e => { if (e.target === e.currentTarget) close() }}>
      {current && <>
        <img className={current.height > current.width ? 'is-phone' : undefined} src={current.src} alt={current.alt} width={current.width} height={current.height}/>
        {shots.length > 1 && <div className="lightbox-bar">
          <button type="button" className="lightbox-nav" onClick={() => step(-1)} aria-label="Previous screenshot"><ChevronLeft size={20}/></button>
          <span aria-live="polite">{current.caption ? `${current.caption} · ` : ''}{active + 1} / {shots.length}</span>
          <button type="button" className="lightbox-nav" onClick={() => step(1)} aria-label="Next screenshot"><ChevronRight size={20}/></button>
        </div>}
      </>}
      <button type="button" className="lightbox-close" onClick={close} aria-label="Close screenshots"><X size={20}/></button>
    </dialog>
  </figure>
}
function ProjectCard({ project: p, index, total, featured, wide, hidden }) {
  const [open, setOpen] = useState(false)
  const panelId = `project-${p.kind}-details`
  const media = p.shots?.length ? <ProjectShots title={p.title} shots={p.shots} visible={p.shotsVisible} caption={p.shotsCaption}/> : p.screenshot ? <ProjectPreview project={p}/> : null
  return <article className={`project-card${featured ? ' featured' : ''}${wide ? ' wide' : ''}${media ? '' : ' no-media'}`} hidden={hidden}>
    {media}
    <div className="project-details">
      <div className="project-meta"><div className="project-meta-tags"><span className="project-label">{p.label}</span>{p.types?.length > 0 && <span className="type-badge">{p.types.map(t => TYPE_LABELS[t]).join(' · ')}</span>}</div>{total > 1 && <span>{counter(index, total)}</span>}</div>
      <h3>{p.title}</h3>
      {p.tag && <span className="project-tag">{p.tag}</span>}
      <CopyText text={p.description}/>
      {p.mediaNote && <p className="media-note"><Lock size={14} aria-hidden="true"/>{p.mediaNote}</p>}
      <div className="project-bottom">
        <div className="tags">{p.stack.map(s => <span key={s} className={isTodo(s) ? 'todo-chip' : undefined}>{s}</span>)}</div>
        <div className="project-links">
          <button type="button" className="details-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(v => !v)}>{open ? 'Hide details' : 'Details'} <ChevronDown size={16} aria-hidden="true"/></button>
          {p.liveUrl && <a className="live-link" href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${p.title} live (opens in a new tab)`}>Live <ArrowUpRight size={16}/></a>}
          {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${p.title} source on GitHub (opens in a new tab)`}><Github size={15}/> GitHub</a>}
        </div>
      </div>
    </div>
    {wide && !media && p.highlights && <ul className="project-highlights" aria-label={`${p.title} at a glance`}>{p.highlights.map(item => <li key={item}>{item}</li>)}</ul>}
    <div className="project-panel" id={panelId} data-open={open} inert={!open}>
      <div className={`project-panel-inner${Array.isArray(p.did) ? ' is-stacked' : ''}`}>
        <div><h4>Goal</h4><CopyText text={p.goal}/></div>
        <div><h4>What I did</h4>{Array.isArray(p.did) ? <ul className="panel-list">{p.did.map(item => <li key={item}>{item}</li>)}</ul> : <CopyText text={p.did}/>}</div>
        {p.outcome && <div><h4>Outcome</h4><CopyText text={p.outcome}/>{p.outcomeLink && <a className="panel-link" href={p.outcomeLink[1]} target="_blank" rel="noopener noreferrer">{p.outcomeLink[0]} <ArrowUpRight size={14}/></a>}</div>}
        {p.gallery && <ProjectGallery title={p.title} items={p.gallery}/>}
      </div>
    </div>
  </article>
}
// Small screenshot strip inside a details panel: scrolls sideways (snap) on narrow screens.
// Each image opens full size in a new tab.
function ProjectGallery({ title, items }) {
  return <div className="project-gallery"><h4>Screenshots</h4>
    <ul className="gallery-strip" tabIndex={0} aria-label={`${title} screenshots`}>
      {items.map(item => <li key={item.caption}><figure>
        {item.src
          ? <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`${item.caption}: open full size (new tab)`}><img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async"/></a>
          : <MediaPlaceholder todo={item.todo}/>}
        <figcaption>{item.caption}</figcaption>
      </figure></li>)}
    </ul>
  </div>
}
const PROJECT_GROUPS = [
  ['building', 'Currently building', "What I'm working on right now."],
  ['production', 'Production / client work', 'Shipped work on live domains.'],
  ['internship', 'Internship assessment', 'Training build from my internship.'],
  ['personal', 'Personal & university', 'Side projects and coursework.'],
]
const TYPE_LABELS = { web: 'Web', mobile: 'Mobile', fullstack: 'Full-Stack' }
const PROJECT_FILTERS = [['all', 'All'], ['web', 'Web'], ['mobile', 'Mobile'], ['fullstack', 'Full-Stack']]
// Filter pills + four stacked sub-sections. A card matches when it has the selected type; a sub-section
// with no matching cards is hidden. Cards keep their numbers (within a sub-section of more than one).
// A sub-section with a single card spans the full width (side-by-side split when it has one screenshot).
function ProjectsSection() {
  const [filter, setFilter] = useState('all')
  const matches = p => filter === 'all' || (p.types ?? []).includes(filter)
  const shown = projects.filter(matches).length
  return <>
    <div className="project-filters" role="group" aria-label="Filter projects by type">
      {PROJECT_FILTERS.map(([key, label]) => <button key={key} type="button" className="filter-chip" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>)}
    </div>
    <p className="visually-hidden" aria-live="polite">{filter === 'all' ? '' : `Showing ${shown} of ${projects.length} projects`}</p>
    {PROJECT_GROUPS.map(([group, heading, intro]) => {
    const items = projects.filter(p => p.group === group)
    if (!items.length) return null
    const solo = items.length === 1
    return <div className="project-group" key={group} hidden={!items.some(matches)}>
      <div className="project-group-head"><h3 className="project-group-title">{heading}</h3><p className="project-group-intro">{intro}</p></div>
      <div className="project-grid">
        {items.map((p, i) => <ProjectCard key={p.kind} project={p} index={i} total={items.length} wide={solo} featured={solo && Boolean(p.screenshot) && !p.shots?.length} hidden={!matches(p)}/>)}
      </div>
    </div>
    })}
  </>
}
// Hero right side: a static card that links to shipped, live work. No animation, no sample data.
function LiveProof() {
  const items = [
    { name: 'Mayford Engineering', href: 'https://www.mayfordeng.com/', host: 'mayfordeng.com', thumb: mayfordThumb, alt: 'Mayford Engineering website About page' },
    { name: 'QRMadeEasy', href: 'https://www.qrmadeasy.com/', host: 'qrmadeasy.com', thumb: qrThumb, alt: 'QRMadeEasy homepage with QR code generator' },
  ]
  return <aside className="live-proof" aria-label="Shipped work, live">
    <div className="live-proof-label"><i aria-hidden="true"/>Shipped work · Live</div>
    <ul className="live-proof-list">
      {items.map(item => <li key={item.name}><a href={item.href} {...EXTERNAL} aria-label={`${item.name}: ${item.host} (opens in a new tab)`}>
        <img src={item.thumb} alt={item.alt} width="560" height="350" decoding="async"/>
        <span className="live-proof-text"><strong>{item.name}</strong><small>{item.host} <ArrowUpRight size={13} aria-hidden="true"/></small></span>
      </a></li>)}
    </ul>
  </aside>
}
// Eased scroll to an in-page section (ease-in-out, ~0.9s), stopping below the sticky header
// via the section's scroll-margin-top. Jumps straight there with reduced motion.
const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
function scrollToSection(event) {
  const id = event.currentTarget.getAttribute('href').slice(1)
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  history.replaceState(null, '', `#${id}`)
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
  const startY = window.scrollY
  const endY = Math.min(target.getBoundingClientRect().top + startY - margin, document.documentElement.scrollHeight - window.innerHeight)
  if (prefersReducedMotion()) { window.scrollTo({ top: endY, behavior: 'instant' }); return }
  const duration = Math.min(1100, Math.max(600, Math.abs(endY - startY) * 0.45))
  const start = performance.now()
  const frame = now => {
    const t = Math.min(1, (now - start) / duration)
    window.scrollTo({ top: startY + (endY - startY) * easeInOutCubic(t), behavior: 'instant' })
    if (t < 1) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
// Run layout-reading setup after the first frame has painted, so it never delays first paint.
const afterFirstPaint = fn => {
  let timeout
  const frame = requestAnimationFrame(() => { timeout = setTimeout(fn) })
  return () => { cancelAnimationFrame(frame); clearTimeout(timeout) }
}
const REVEAL_SELECTOR = '.section-heading, .project-card, .solve-item, .solve-strip, .about-grid > *, .process-grid, .terms-card, .contact-panel'
// Fade-and-rise each block once as it scrolls into view. Skipped entirely with reduced motion.
function useRevealOnScroll(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion() || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    const cancel = afterFirstPaint(() => {
      const items = [...root.querySelectorAll(REVEAL_SELECTOR)]
      // Read every position first, then write, so the browser lays out once instead of once per item.
      const onScreen = items.map(el => el.getBoundingClientRect().top < window.innerHeight)
      items.forEach((el, i) => {
        // Already on screen: show without animating, so nothing flickers.
        if (onScreen[i]) return
        const siblings = [...el.parentElement.children].filter(child => child.matches(REVEAL_SELECTOR))
        el.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(el), 5) * 60}ms`)
        el.classList.add('reveal')
        observer.observe(el)
      })
    })
    return () => { cancel(); observer.disconnect() }
  }, [rootRef])
}
// "How I work": a vertical line whose accent fill follows the reader's scroll through the steps.
function useProcessProgress(listRef) {
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const steps = [...list.children]
    const render = progress => {
      // Read layout first, then write. The track runs from 8px below the top to the centre of the last dot;
      // a dot lights once the fill reaches it.
      const tops = steps.map(step => step.offsetTop)
      const trackEnd = tops.at(-1) + 12
      const height = list.offsetHeight
      const filled = 8 + progress * (trackEnd - 8)
      list.style.setProperty('--progress', progress.toFixed(3))
      list.style.setProperty('--track-bottom', `${height - trackEnd}px`)
      steps.forEach((step, i) => step.classList.toggle('is-active', filled >= tops[i] + 9))
    }
    if (prefersReducedMotion()) return afterFirstPaint(() => render(1))
    let frame = 0
    const update = () => {
      frame = 0
      const rect = list.getBoundingClientRect()
      render(Math.min(1, Math.max(0, (window.innerHeight * 0.6 - rect.top) / rect.height)))
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const cancel = afterFirstPaint(update)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => { cancel(); cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [listRef])
}
// Opening sequence: system blueprint → "AM." monogram → shutters open on the hero.
// Plays on every page load (never with reduced motion); click, Esc, wheel or touch skips to the end.
const loadMotionFeatures = () => import('./motionFeatures.js').then(mod => mod.default)
const SHUTTER_EASE = [0.76, 0, 0.24, 1]
// INTRO_SPEED controls the whole intro's pace: 1 = original pace, higher = slower, lower = faster (total ≈ (1.6 + SHUTTER_SECONDS) × INTRO_SPEED seconds).
// Every timer, framer-motion transition and the hero's CSS stagger below scale with it.
const INTRO_SPEED = 1.7
const pace = seconds => seconds * INTRO_SPEED
// SHUTTER_SECONDS controls only the shutter split (before INTRO_SPEED scales it): 0.6 = original, higher = slower.
const SHUTTER_SECONDS = 0.8
const INTRO_OPEN_AT = 1100
const shutterMs = SHUTTER_SECONDS * 1000
const INTRO_TIMELINE = Object.fromEntries(Object.entries({ mono: 500, open: INTRO_OPEN_AT, hero: INTRO_OPEN_AT + shutterMs * 0.8, gone: INTRO_OPEN_AT + shutterMs, settled: INTRO_OPEN_AT + shutterMs + 500 }).map(([k, ms]) => [k, pace(ms)]))
const INTRO_NODES = [['UI', 12], ['API', 37], ['DB', 63], ['MOBILE', 88]]
const shouldPlayIntro = () => typeof window !== 'undefined' && !prefersReducedMotion()
// Phases: build → mono → open → hero → done. 'skipped' jumps straight to the finished page.
function useIntro() {
  // Decided once on mount: the timers below must not restart or cancel as the phase advances.
  const [playing] = useState(shouldPlayIntro)
  const [phase, setPhase] = useState(playing ? 'build' : 'done')
  useEffect(() => {
    if (!playing) return
    const timers = [
      setTimeout(() => setPhase('mono'), INTRO_TIMELINE.mono),
      setTimeout(() => setPhase('open'), INTRO_TIMELINE.open),
      setTimeout(() => setPhase('hero'), INTRO_TIMELINE.hero),
      setTimeout(() => setPhase(p => p === 'skipped' ? p : 'settling'), INTRO_TIMELINE.gone),
      setTimeout(() => setPhase(p => p === 'skipped' ? p : 'done'), INTRO_TIMELINE.settled),
    ]
    const skip = event => {
      if (event.type === 'keydown' && event.key !== 'Escape') return
      timers.forEach(clearTimeout)
      setPhase('skipped')
      stop()
    }
    const events = ['pointerdown', 'wheel', 'touchmove', 'keydown']
    const stop = () => events.forEach(type => window.removeEventListener(type, skip))
    events.forEach(type => window.addEventListener(type, skip, { passive: true }))
    return () => { timers.forEach(clearTimeout); stop() }
  }, [playing])
  return phase
}
function IntroOverlay({ phase }) {
  const visible = ['build', 'mono', 'open', 'hero'].includes(phase)
  const converged = phase !== 'build'
  const opening = phase === 'open' || phase === 'hero'
  const shutter = { duration: pace(SHUTTER_SECONDS), ease: SHUTTER_EASE }
  if (phase === 'skipped') return null // Skip removes the overlay at once, with no exit fade.
  return <LazyMotion features={loadMotionFeatures}><AnimatePresence>{visible && <Motion.div key="intro" className={opening ? 'intro is-opening' : 'intro'} aria-hidden="true" exit={{ opacity: 0, transition: { duration: pace(0.1) } }}>
    <Motion.div className="intro-shutter is-top" animate={{ y: opening ? '-100%' : '0%' }} transition={shutter}/>
    <Motion.div className="intro-shutter is-bottom" animate={{ y: opening ? '100%' : '0%' }} transition={shutter}/>
    <Motion.div className="intro-grid" initial={{ opacity: 0 }} animate={opening ? { opacity: 0, y: -14 } : { opacity: 1, y: 0 }} transition={opening ? { opacity: { delay: pace(SHUTTER_SECONDS * 0.4), duration: pace(SHUTTER_SECONDS * 0.5) }, y: { duration: pace(SHUTTER_SECONDS), ease: SHUTTER_EASE } } : { duration: pace(0.4) }}/>
    <Motion.div className="intro-stage" animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: pace(0.18) }}>
      <div className="intro-rail">
        <Motion.span className="intro-line" initial={{ scaleX: 0 }} animate={{ scaleX: converged ? 0 : 1 }} transition={converged ? { duration: pace(0.3), ease: SHUTTER_EASE } : { duration: pace(0.35), ease: [0.4, 0, 0.2, 1] }}/>
        {INTRO_NODES.map(([label, at], i) => <Motion.span className="intro-node" key={label} style={{ x: '-50%', y: '-50%' }} initial={{ left: `${at}%`, opacity: 0, scale: 0.6 }} animate={converged ? { left: '50%', opacity: 0, scale: 0.7 } : { left: `${at}%`, opacity: 1, scale: 1 }} transition={converged ? { duration: pace(0.32), ease: SHUTTER_EASE } : { delay: pace(0.15 + i * 0.07), type: 'spring', duration: pace(0.45), bounce: 0.3 }}>{label}</Motion.span>)}
      </div>
      <div className="intro-brand">
        <Motion.span className="intro-mark" initial={{ opacity: 0, scale: 1.12, filter: 'blur(6px)' }} animate={converged ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : { opacity: 0, scale: 1.12, filter: 'blur(6px)' }} transition={{ delay: converged ? pace(0.18) : 0, duration: pace(0.32), ease: [0.4, 0, 0.2, 1] }}>AM.</Motion.span>
        <Motion.span className="intro-label" initial={{ opacity: 0, y: 6 }} animate={converged ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }} transition={{ delay: converged ? pace(0.32) : 0, duration: pace(0.28) }}>Abdul Moied · Full-Stack Developer</Motion.span>
        <Motion.span className="intro-scan" initial={{ scaleX: 0 }} animate={{ scaleX: converged ? 1 : 0 }} transition={{ delay: converged ? pace(0.34) : 0, duration: pace(0.26), ease: [0.4, 0, 0.2, 1] }}/>
      </div>
    </Motion.div>
  </Motion.div>}</AnimatePresence></LazyMotion>
}
function App() {
  const introPhase = useIntro()
  // Hero + navbar wait hidden under the overlay, then stagger in as the shutters finish.
  const introClass = ['build', 'mono', 'open'].includes(introPhase) ? ' intro-hold' : introPhase === 'hero' || introPhase === 'settling' ? ' intro-reveal' : ''
  const siteRef = useRef(null)
  const processRef = useRef(null)
  useRevealOnScroll(siteRef)
  useProcessProgress(processRef)
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark' } catch { return 'dark' }
  })
  // Existing apply-theme logic (state + persistence), unchanged; switchTheme wraps it with the transition.
  const applyTheme = next => {
    setTheme(next)
    try { localStorage.setItem('portfolio-theme', next) } catch { /* Theme still works for this visit. */ }
  }
  const glowRef = useRef(null)
  const switching = useRef(false)
  const playHorizonGlow = next => {
    const glow = glowRef.current
    if (!glow) return
    glow.className = `horizon-glow ${next === 'light' ? 'is-sun' : 'is-moon'}`
    glow.animate([{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], { duration: 900, easing: 'ease-out' })
  }
  // Sunrise / moonrise: the new theme rises from the bottom centre (the "horizon") as an expanding circle.
  const switchTheme = next => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce) { applyTheme(next); return }
    if (switching.current) return // ignore clicks while a transition is running
    switching.current = true
    const t = document.startViewTransition(() => {
      flushSync(() => applyTheme(next)) // update the DOM inside the callback, before the new snapshot
    })
    t.ready.then(() => {
      const x = window.innerWidth / 2
      const y = window.innerHeight
      const r = Math.hypot(x, y)
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 600, easing: 'cubic-bezier(.2,.7,.2,1)', pseudoElement: '::view-transition-new(root)' },
      )
      playHorizonGlow(next)
    }).catch(() => {})
    t.finished.catch(() => {}).finally(() => { switching.current = false })
  }
  const toggleTheme = () => switchTheme(theme === 'dark' ? 'light' : 'dark')
  return <div className={`site${introClass}`} style={{ '--intro-pace': INTRO_SPEED }} data-theme={theme} ref={siteRef}>
    <IntroOverlay phase={introPhase}/>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="horizon-glow" aria-hidden="true" ref={glowRef}/>
    <header className="site-header"><div className="container nav-inner"><a className="brand" href="#home" onClick={() => setMenuOpen(false)}>AM<span>.</span> <small>Abdul Moied</small></a><nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">{['Projects','About','Contact'].map(item => <a href={`#${item.toLowerCase()}`} key={item} onClick={() => setMenuOpen(false)}>{item}</a>)}</nav><div className="nav-actions"><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>{theme === 'dark' ? <Moon size={18}/> : <Sun size={18}/>}</button><a className="button header-cta" href="#contact">Let's Talk <ArrowRight size={16} aria-hidden="true"/></a><button className="menu-button" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X/> : <Menu/>}</button></div></div></header>
    <main id="main">
      <section className="hero section" id="home"><div className="container hero-grid"><div className="hero-copy"><h1>I build business apps, dashboards and <span className="accent-text">AI&#8209;powered tools</span> for growing businesses.</h1><p>Full-stack developer working across React, Next.js, NestJS and Flutter, from the first brief to a product people use every day.</p><div className="hero-actions"><a className="button" href="#projects">View My Work <ArrowRight size={18}/></a><a className="button button-outline" href="#contact">Let's Work Together <ArrowUpRight size={18}/></a></div><div className="hero-footnote">Lahore, Pakistan · UTC+5</div><ul className="hero-contact" aria-label="Contact links"><li><a href={`mailto:${EMAIL}`}><Mail size={14} aria-hidden="true"/>Email</a></li><li><a href={GITHUB_URL} {...EXTERNAL}><Github size={14} aria-hidden="true"/>GitHub</a></li><li><a href={LINKEDIN_URL} {...EXTERNAL}><FaLinkedin size={14} aria-hidden="true"/>LinkedIn</a></li><li><a {...RESUME_LINK}><FileText size={14} aria-hidden="true"/>Resume <ArrowUpRight size={13} aria-hidden="true"/></a></li></ul></div><LiveProof/></div></section>
      <section className="section section-alt" id="projects"><div className="container"><div className="section-heading"><div><div className="kicker">SELECTED WORK</div><h2>Proof is in the <span>projects.</span></h2></div></div><ProjectsSection/></div></section>
      <section className="section" id="solve" aria-labelledby="solve-title"><div className="container"><div className="section-heading"><div><div className="kicker">WHAT I SOLVE</div><h2 id="solve-title">From manual workflow <span>to working app.</span></h2></div><p>Web apps, backends, mobile apps, and real-time systems — built end-to-end.</p></div><ol className="solve-grid">{solves.map(({ title, body, proof, Icon }, i) => <li className="solve-item" key={title}><div className="solve-head"><span className="solve-num">{String(i + 1).padStart(2, '0')}</span>{createElement(Icon, { size: 16, 'aria-hidden': true, className: 'solve-icon' })}</div><h3>{title}</h3><p>{body}</p><div className="solve-proof"><span className="solve-label">Proof</span><ul>{proof.map(([name, detail, tag]) => <li key={name + detail}><strong>{name}</strong>{tag && <span className="solve-tag">{tag}</span>}{detail && <span className="solve-detail"> · {detail}</span>}</li>)}</ul></div></li>)}</ol><p className="solve-strip">UI, API, database, and mobile owned end-to-end — fixed scope, weekly previews, clean handover.</p></div></section>
      <section className="section section-alt" id="about"><div className="container about-grid"><div><div className="kicker">ABOUT ME</div><h2>One developer.<br/><span>The whole picture.</span></h2><p>I'm Abdul Moied, a Full-Stack Developer who enjoys turning complicated requirements into clear, reliable applications. I work across frontend, backend, and mobile development, with a particular interest in real-time systems.</p><p>I'm currently the sole developer on Dispatch, a company-owned freight platform connecting truck drivers and fleet owners, built with Flutter, NestJS and PostgreSQL. I've also shipped production frontend work for client websites. I prefer short feedback loops — weekly updates and a working preview you can test at every step.</p><div className="about-links"><a className="text-link" href="#contact" onClick={scrollToSection}>Tell me about your project <ArrowRight size={18}/></a><a className="about-resume" {...RESUME_LINK}>View CV <ArrowUpRight size={16} aria-hidden="true"/></a></div></div><div className="dossier-wrap"><div className="dossier">
        <div className="dossier-pad-head" aria-hidden="true"><span>PROFILE SHEET</span></div>
        <div className="dossier-page dossier-id">
          <div><h3 className="dossier-name">Abdul Moied</h3><p className="dossier-sub">Full-Stack Developer · Lahore, PK · UTC+5</p></div>
          <p className="dossier-status"><i aria-hidden="true"/>Available for remote projects</p>
          <figure className="dossier-photo"><img src="/images/abdul-look1.jpg" alt="Abdul Moied — Full-Stack Developer" width="1200" height="670" loading="lazy" decoding="async"/></figure>
          <p className="dossier-edu">BS Computer Science · Riphah International University · expected 2027</p>
        </div>
        <div className="dossier-page dossier-stack">
          {skillGroups.map(([group, items]) => <div className="dossier-group" key={group}><h4>{group}</h4><ul>{items.map(([name, Icon]) => <li key={name}>{createElement(Icon, { size: 14, 'aria-hidden': true })}{name}</li>)}</ul></div>)}
        </div>
      </div></div></div></section>
      <section className="section"><div className="container"><div className="kicker">HOW I WORK</div><h2>A clear path from <span>idea to launch.</span></h2><div className="process-layout"><ol className="process-grid" ref={processRef}>{process.map(([title,body,deliverable])=><li className="process-step" key={title}><h3>{title}</h3><p>{body}</p><span className="process-deliverable">{deliverable}</span></li>)}</ol><aside className="terms-card" aria-labelledby="terms-title"><div className="terms-label" id="terms-title">Working terms</div><ul>{workingTerms.map(term => <li key={term}><span className="terms-check" aria-hidden="true"><Check size={14}/></span>{term}</li>)}</ul></aside></div></div></section>
      <section className="section contact-section" id="contact"><div className="container contact-panel"><div className="contact-intro"><div className="kicker">LET'S CONNECT</div><h2>Have a Project in Mind?<br/><span>Let's Build It.</span></h2><p>Tell me what you're working on. I reply within one working day and quote a fixed price per project.</p><div className="contact-links"><div className="contact-email"><a href={`mailto:${EMAIL}`}><Mail size={20}/><span><small>EMAIL</small>{EMAIL}</span></a><CopyEmailButton/></div><a href="tel:+923704152383"><Phone size={20}/><span><small>PHONE</small>+92 370 4152383</span></a><a href={LINKEDIN_URL} {...EXTERNAL}><ArrowUpRight size={20}/><span><small>CONNECT</small>LinkedIn</span><ArrowUpRight size={18}/></a><a href={GITHUB_URL} {...EXTERNAL}><Github size={20}/><span><small>SEE MY CODE</small>GitHub</span><ArrowUpRight size={18}/></a><a {...RESUME_LINK}><FileText size={20}/><span><small>RESUME</small>View CV (PDF)</span><ArrowUpRight size={18}/></a></div></div><div className="contact-form-col"><p className="contact-direct">Prefer email? <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href={GITHUB_URL} {...EXTERNAL}>GitHub</a> · <a href={LINKEDIN_URL} {...EXTERNAL}>LinkedIn</a> · <a {...RESUME_LINK}>Resume</a></p><InquiryForm/></div></div></section>
      
    </main><footer><div className="container footer-inner"><span className="brand">AM<span>.</span></span><span>© {new Date().getFullYear()} Abdul Moied Farooq. Open to remote projects · Lahore, Pakistan (UTC+5)</span><a href="#home">Back to top ↑</a></div></footer>
  </div>
}
export default App
