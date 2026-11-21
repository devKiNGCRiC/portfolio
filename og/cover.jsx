import { createRoot } from 'react-dom/client'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { useRef } from 'react'
import '@fontsource-variable/unbounded'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource/kalam/700.css'
import '../src/styles/tokens.css'
import { World } from '../src/three/HeroScene'
import './cover.css'

/*
  The link-preview cover: the hero's clay map of India, close up, with the
  name big enough to read in a feed. The bottom band is only scenery, because
  X lays the page title over the bottom-left of the card.
*/

const theme = new URLSearchParams(location.search).get('theme') === 'night' ? 'night' : 'sunrise'
document.documentElement.dataset.theme = theme

// tell the screenshot script when a few frames have been drawn
function Ready() {
  const n = useRef(0)
  useFrame(() => {
    n.current += 1
    if (n.current === 30) document.body.dataset.ready = 'true'
  })
  return null
}

function Scene() {
  return (
    <Canvas
      shadows
      dpr={1}
      camera={{ position: [0.4, 6.2, 6.6], fov: 34 }}
      onCreated={({ camera }) => {
        camera.lookAt(0.3, 0.1, 0.4)
        // slide the picture right, so the island sits beside the words without being seen at an angle
        camera.setViewOffset(1200, 630, -295, -14, 1200, 630)
      }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
    >
      <hemisphereLight args={[theme === 'night' ? '#b9c4ff' : '#e8f6ff', '#ffd9a8', theme === 'night' ? 1.1 : 1.4]} />
      <directionalLight position={[4, 9, 6]} intensity={2.1} color="#fff2dd" castShadow shadow-mapSize={[2048, 2048]}>
        <orthographicCamera attach="shadow-camera" args={[-7, 7, 7, -7, 0.5, 30]} />
      </directionalLight>
      <World reducedMotion sea={false} />
      <ContactShadows position={[0, -0.05, 0]} opacity={0.35} scale={11} blur={2.6} far={3} frames={1} />
      <Ready />
    </Canvas>
  )
}

function Cover() {
  return (
    <main className={`cover cover--${theme}`}>
      <div className="cover__sky" />
      {theme === 'night' ? (
        <div className="cover__stars" />
      ) : (
        <>
          <div className="cover__sun" />
          <span className="cover__cloud cover__cloud--1" />
          <span className="cover__cloud cover__cloud--2" />
        </>
      )}
      {[
        [548, 112, 22, 'var(--yellow)'],
        [1010, 440, 26, 'var(--cyan)'],
        [470, 470, 18, '#fff'],
      ].map(([x, y, s, c]) => (
        <svg key={x} className="cover__spark" viewBox="0 0 48 48" style={{ left: x, top: y, width: s, height: s }} aria-hidden="true">
          <path d="M24 2 C 26 18, 30 22, 46 24 C 30 26, 26 30, 24 46 C 22 30, 18 26, 2 24 C 18 22, 22 18, 24 2 Z" fill={c} />
        </svg>
      ))}
      {theme === 'night' && <div className="cover__moon" />}

      <svg className="cover__hills" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
        <path className="h1" d="M0 120 L90 70 L170 110 L270 40 L360 100 L450 60 L560 120 L660 50 L760 105 L860 35 L960 95 L1060 55 L1200 110 L1200 220 L0 220 Z" />
        <path className="h2" d="M0 160 L120 110 L230 150 L340 100 L470 155 L600 115 L720 160 L850 105 L980 150 L1100 120 L1200 150 L1200 220 L0 220 Z" />
        <path className="h3" d="M0 190 C 200 165, 400 200, 600 182 S 1000 168, 1200 188 L1200 220 L0 220 Z" />
      </svg>

      <div className="cover__scene">
        <Scene />
      </div>

      <section className="cover__copy">
        <p className="cover__tag">
          <span className="dots">
            <i />
            <i />
            <i />
          </span>
          KiNG
        </p>
        <h1 className="cover__name">Raj Roy</h1>
        <p className="cover__line">
          Building{' '}
          <span className="pill pill--code">
            <span className="lt">&lt;</span>apps<span className="lt">/&gt;</span>
          </span>
        </p>
        <p className="cover__line">
          between <span className="pill pill--trip">trips</span>
        </p>
        <ul className="cover__chips">
          <li>Full-stack</li>
          <li>Mobile</li>
          <li>ML</li>
          <li className="chip--hike">4,632 m solo</li>
        </ul>
      </section>

    </main>
  )
}

createRoot(document.getElementById('root')).render(<Cover />)
