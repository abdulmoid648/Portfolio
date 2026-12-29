import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Center, Html, useDetectGPU, useGLTF } from '@react-three/drei'
import { LAB_3D } from '../../config/features.js'

const ROTATE_SPEED = 0.35 // radians per second while hovered

// Hover-only turntable. The loop is on demand: frames render only while rotating (or when something changes).
function Model({ hovered }) {
  const { scene } = useGLTF(LAB_3D.modelUrl)
  const group = useRef(null)
  const invalidate = useThree(state => state.invalidate)
  useEffect(() => { if (hovered) invalidate() }, [hovered, invalidate])
  useFrame((_, delta) => {
    if (!hovered || !group.current) return
    group.current.rotation.y += delta * ROTATE_SPEED
    invalidate()
  })
  return <group ref={group}>
    <Center><primitive object={scene}/></Center>
    {LAB_3D.demoUrl && <Html position={LAB_3D.hotspotPosition} center zIndexRange={[10, 0]}>
      <a className="lab3d-hotspot" href={LAB_3D.demoUrl} target="_blank" rel="noopener noreferrer">
        <span className="lab3d-hotspot-dot" aria-hidden="true"/>Open the standalone DAR 3D demo ↗
      </a>
    </Html>}
  </group>
}

// Decides canvas vs poster by GPU tier (suspends while detect-gpu runs), then renders the scene.
export default function Lab3DScene({ inView, fallback }) {
  const gpu = useDetectGPU()
  const [hovered, setHovered] = useState(false)
  if (gpu.tier < 2) return fallback
  return <div className="lab3d-canvas" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)}>
    {/* No OrbitControls: nothing listens to wheel or touch, so page scrolling is never captured. */}
    <Canvas dpr={[1, 1.5]} frameloop={inView ? 'demand' : 'never'} camera={{ position: LAB_3D.camera, fov: 35 }} gl={{ antialias: true, powerPreference: 'low-power' }}>
      <color attach="background" args={['#0a0a0a']}/>
      <ambientLight intensity={0.6}/>
      <directionalLight position={[5, 8, 5]} intensity={1.4}/>
      <directionalLight position={[-6, 3, -4]} intensity={0.4} color="#4f86ff"/>
      <Model hovered={hovered && inView}/>
    </Canvas>
  </div>
}

