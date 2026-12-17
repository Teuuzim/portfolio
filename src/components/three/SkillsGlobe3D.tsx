import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { STACK, logoColor } from '../../data/stack'
import type { Theme } from '../../hooks/useTheme'
import { cssColor } from '../../lib/css'
import { fibonacciSphere, type Point3 } from '../../lib/sphere'
import { logoGeometry } from './logoGeometry'
import { ContextGuard, Pop } from './parts'
import type { SceneProps } from './Scene3D'
import { useDrag, type DragRef } from './useDrag'

const RADIUS = 2.15
const POSITIONS = fibonacciSphere(STACK.length, RADIUS)

interface LogoProps {
  index: number
  position: Point3
  color: string
  /** Tells the globe to hold still, so the logo doesn't slide out from under the pointer. */
  onHover: (hovering: boolean) => void
}

function Logo({ index, position, color, onHover }: LogoProps) {
  const { label, icon } = STACK[index]
  const [hovered, setHovered] = useState(false)
  const group = useRef<THREE.Group>(null)
  const geometry = useMemo(() => logoGeometry(icon.path, 0.62), [icon.path])
  useEffect(() => () => geometry.dispose(), [geometry])
  const parent = useMemo(() => new THREE.Quaternion(), [])

  useFrame((state, delta) => {
    const node = group.current
    if (!node?.parent) return
    // Cancels the globe's turn so every logo keeps facing the camera, with a small wobble to show depth.
    node.parent.getWorldQuaternion(parent)
    node.quaternion.copy(parent.invert()).multiply(state.camera.quaternion)
    node.rotateY(Math.sin(state.clock.elapsedTime * 1.2 + index) * 0.25)
    node.scale.setScalar(THREE.MathUtils.damp(node.scale.x, hovered ? 1.45 : 1, 10, Math.min(delta, 0.05)))
  })

  const over = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    setHovered(true)
    onHover(true)
  }

  const out = () => {
    setHovered(false)
    onHover(false)
  }

  return (
    <group ref={group} position={position}>
      <mesh geometry={geometry}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={hovered ? 0.55 : 0.22} roughness={0.3} metalness={0.15} />
      </mesh>
      {/* Thin logos are hard to hit, so an invisible ball takes the pointer. */}
      <mesh visible={false} onPointerOver={over} onPointerOut={out}>
        <sphereGeometry args={[0.4, 8, 8]} />
      </mesh>
      {hovered && (
        <Html position={[0, -0.55, 0]} center zIndexRange={[10, 0]}>
          <span className="pointer-events-none whitespace-nowrap rounded-full border border-line bg-card px-3 py-1 text-xs font-medium text-fg shadow-lg">
            {label}
          </span>
        </Html>
      )}
    </group>
  )
}

/** The wireframe planet the logos orbit, with two tilted rings. */
function Core({ accent, soft }: { accent: string; soft: string }) {
  const rings = useRef<THREE.Group>(null)
  const shell = useRef<THREE.Mesh>(null)
  const heart = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05)
    if (shell.current) shell.current.rotation.y += step * 0.3
    if (heart.current) {
      heart.current.rotation.x -= step * 0.35
      heart.current.rotation.y -= step * 0.5
    }
    // A ring spun on its own axis looks still, so these tumble across the other two.
    rings.current?.children.forEach((ring, i) => {
      ring.rotation.x += step * (i ? -0.3 : 0.4)
      ring.rotation.y += step * (i ? 0.45 : -0.25)
    })
  })

  return (
    <group>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.25, 2]} />
        <meshBasicMaterial color={soft} wireframe transparent opacity={0.45} />
      </mesh>
      <mesh ref={heart}>
        <icosahedronGeometry args={[0.8, 1]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} flatShading roughness={0.3} />
      </mesh>
      <group ref={rings}>
        {[1.25, -0.9].map((tilt) => (
          <mesh key={tilt} rotation={[tilt, 0.3, 0]}>
            <torusGeometry args={[1.65, 0.012, 8, 96]} />
            <meshBasicMaterial color={soft} transparent opacity={0.55} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function Globe({ drag, held, children }: { drag: DragRef; held: React.RefObject<boolean>; children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05)
    const turn = drag.current
    if (!turn.dragging) {
      turn.angle += turn.velocity + (held.current ? 0 : step * 0.22)
      turn.velocity *= Math.pow(0.04, step)
    }
    if (group.current) group.current.rotation.set(0.25, turn.angle, 0)
  })

  return <group ref={group}>{children}</group>
}

interface SkillsSceneProps extends SceneProps {
  theme: Theme
}

export default function SkillsGlobe3D({ theme, active, onReady, onFail }: SkillsSceneProps) {
  const { state: drag, handlers } = useDrag()
  const dark = theme === 'dark'
  const accent = useMemo(() => cssColor('--color-accent'), [])
  const soft = useMemo(() => cssColor('--color-accent-soft'), [])
  const held = useRef(false)
  const onHover = useCallback((hovering: boolean) => {
    held.current = hovering
  }, [])

  return (
    <div className="h-full w-full cursor-grab touch-pan-y select-none active:cursor-grabbing" {...handlers}>
      <Canvas dpr={[1, 1.5]} frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0, 8], fov: 36 }} onCreated={onReady}>
        <ContextGuard onLost={onFail} />
        <ambientLight intensity={dark ? 0.9 : 0.8} />
        <directionalLight position={[3, 4, 5]} intensity={dark ? 1.6 : 1.4} />
        <directionalLight position={[-4, -2, -3]} color={soft} intensity={3} />
        <Globe drag={drag} held={held}>
          <Pop play>
            <Core accent={accent} soft={soft} />
          </Pop>
          {STACK.map(({ label, icon }, i) => (
            <Logo key={label} index={i} position={POSITIONS[i]} color={logoColor(icon.hex, dark)} onHover={onHover} />
          ))}
        </Globe>
      </Canvas>
    </div>
  )
}
