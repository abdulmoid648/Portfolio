import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { LAB_3D } from '../../config/features.js'

// three.js / R3F live in this chunk: fetched only once the section nears the viewport on a capable device.
const Lab3DScene = lazy(() => import('./Lab3DScene.jsx'))
const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' }

// Phones and reduced motion get the static poster without ever downloading three.js.
const wantsPoster = () => typeof window === 'undefined'
  || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  || window.matchMedia('(max-width: 767px)').matches

// Any failure (WebGL unavailable, model or GPU benchmark fetch failing) falls back to the poster.
class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

export function Lab3DPoster() {
  const [loaded, setLoaded] = useState(true)
  return <div className="lab3d-poster">
    {loaded && <img src={LAB_3D.posterUrl} alt={LAB_3D.posterAlt} width="1600" height="900" loading="lazy" decoding="async" onError={() => setLoaded(false)}/>}
    {LAB_3D.demoUrl && <a className="lab3d-poster-link" href={LAB_3D.demoUrl} {...EXTERNAL}>Open the 3D demo <ArrowUpRight size={14} aria-hidden="true"/></a>}
  </div>
}

export default function Lab3DSection() {
  const frameRef = useRef(null)
  const [posterOnly] = useState(wantsPoster)
  const [started, setStarted] = useState(false) // mounted the canvas once it first came near the viewport
  const [inView, setInView] = useState(false) // drives pausing the render loop off-screen
  useEffect(() => {
    const frame = frameRef.current
    if (!frame || posterOnly) return
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
      if (entry.isIntersecting) setStarted(true)
    }, { rootMargin: '200px 0px' })
    observer.observe(frame)
    return () => observer.disconnect()
  }, [posterOnly])
  const poster = <Lab3DPoster/>
  return <section className="section lab3d-section" id="lab" aria-labelledby="lab-title"><div className="container">
    <div className="section-heading"><div><h2 className="kicker lab3d-title" id="lab-title">INTERACTIVE 3D LAB</h2></div><p>A quick WebGL experiment — React Three Fiber + Three.js.</p></div>
    <div className="lab3d-frame" ref={frameRef}>
      {posterOnly ? poster : started && <SceneBoundary fallback={poster}><Suspense fallback={<div className="lab3d-loading" aria-hidden="true"/>}><Lab3DScene inView={inView} fallback={poster}/></Suspense></SceneBoundary>}
    </div>
    <p className="lab3d-caption">Interactive concept — Three.js / React Three Fiber / WebGL{LAB_3D.demoUrl && <> · <a href={LAB_3D.demoUrl} {...EXTERNAL}>Full 3D showcase ↗</a></>}</p>
  </div></section>
}
