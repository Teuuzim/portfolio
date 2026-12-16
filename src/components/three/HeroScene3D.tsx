import { Suspense, useEffect, useMemo, useRef } from 'react'
import type { MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Theme } from '../../hooks/useTheme'
import { cssColor } from '../../lib/css'
import { Keyboard, Lamp, Monitor, Mug, Plant, Table } from './desk'
import { Fireflies, Island } from './island'
import { ContextGuard, Pop } from './parts'
import { PhotoFrame } from './PhotoFrame'
import type { SceneProps } from './Scene3D'
import { Symbols } from './symbols'
import { useDrag, type DragRef } from './useDrag'

interface HeroSceneProps extends SceneProps {
  theme: Theme
  /** False holds the entrance while the intro screen is up. */
  play: boolean
}

type Pointer = MutableRefObject<{ x: number; y: number }>

/** Turns the island (drag + idle sway + page scroll) and leans the camera to the mouse. */
function Rig({ drag, pointer, children }: { drag: DragRef; pointer: Pointer; children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const step = Math.min(delta, 0.05)
    const turn = drag.current
    if (!turn.dragging) {
      turn.angle += turn.velocity
      turn.velocity *= Math.pow(0.04, step)
      // Drifts back to the front, where the screen is readable.
      turn.angle = THREE.MathUtils.damp(turn.angle, 0, 0.6, step)
    }
    const scroll = THREE.MathUtils.clamp(window.scrollY / window.innerHeight, 0, 1)
    if (group.current) {
      const idle = Math.sin(state.clock.elapsedTime * 0.3) * 0.12
      group.current.rotation.y = -0.35 + idle + turn.angle + scroll * 1.6
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.07 + scroll * 0.5
    }
    const { camera } = state
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.current.x * 1.3, 4, step)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 2.4 - pointer.current.y * 0.9, 4, step)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 7.9 + scroll * 3, 4, step)
    camera.lookAt(0, -0.45, 0)
  })

  return <group ref={group}>{children}</group>
}

export default function HeroScene3D({ theme, play, active, onReady, onFail }: HeroSceneProps) {
  const { state: drag, handlers } = useDrag()
  const pointer = useRef({ x: 0, y: 0 })
  const dark = theme === 'dark'
  const accent = useMemo(() => cssColor('--color-accent-soft'), [])
  const rim = useMemo(() => cssColor('--color-accent'), [])

  // Window-wide, so the scene reacts even while the mouse is over the headline.
  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointer.current.x = event.clientX / window.innerWidth - 0.5
      pointer.current.y = event.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <div className="h-full w-full cursor-grab touch-pan-y select-none active:cursor-grabbing" {...handlers}>
      <Canvas
        shadows
        dpr={[1, 1.5]}
        frameloop={active ? 'always' : 'never'}
        camera={{ position: [0, 2.4, 7.9], fov: 34 }}
        onCreated={onReady}
      >
        <ContextGuard onLost={onFail} />
        <hemisphereLight args={['#ffffff', '#4a3b66', dark ? 0.75 : 1.5]} />
        <directionalLight
          position={[3.5, 5, 4]}
          intensity={dark ? 1.3 : 2.1}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-3.5}
          shadow-camera-right={3.5}
          shadow-camera-top={3.5}
          shadow-camera-bottom={-3.5}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-4, 2, -3]} color={rim} intensity={dark ? 4 : 2} />
        <Rig drag={drag} pointer={pointer}>
          <Pop play={play}>
            <Island />
          </Pop>
          <Pop play={play} delay={0.25}>
            <Table />
          </Pop>
          <Pop play={play} delay={0.45}>
            <Monitor accent={accent} />
          </Pop>
          <Pop play={play} delay={0.6}>
            <Keyboard accent={accent} />
          </Pop>
          <Pop play={play} delay={0.7}>
            <Mug accent={rim} />
          </Pop>
          <Suspense fallback={null}>
            <Pop play={play} delay={0.75}>
              <PhotoFrame theme={theme} accent={accent} />
            </Pop>
          </Suspense>
          <Pop play={play} delay={0.8}>
            <Plant />
          </Pop>
          <Pop play={play} delay={0.9}>
            <Lamp />
          </Pop>
          <Pop play={play} delay={1.05}>
            <Symbols accent={accent} />
          </Pop>
        </Rig>
        <Fireflies color={dark ? '#ffd97a' : accent} />
      </Canvas>
    </div>
  )
}
