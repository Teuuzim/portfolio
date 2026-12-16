import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { profile } from '../../data/profile'

// ─── Monitor screen: real code, typed on a 2D canvas (no font downloads). ───

type Token = [text: string, color: string]

const K = '#c792ea'
const S = '#c3e88d'
const F = '#82aaff'
const P = '#89ddff'
const T = '#eeffff'
const C = '#697098'

const CODE: Token[][] = [
  [['// ola, mundo 👋', C]],
  [['const ', K], ['dev', T], [' = {', P]],
  [['  nome', T], [': ', P], [`'${profile.firstName}'`, S], [',', P]],
  [['  stack', T], [': [', P], ["'react'", S], [', ', P], ["'node'", S], ['],', P]],
  [['  cafe', T], [': ', P], ['Infinity', K], [',', P]],
  [['}', P]],
  [['', T]],
  [['async function ', K], ['deploy', F], ['() {', P]],
  [['  await ', K], ['dev', T], ['.', P], ['build', F], ['()', P]],
  [['  return ', K], ["'no ar 🚀'", S]],
  [['}', P]],
]

const LENGTHS = CODE.map((line) => line.reduce((sum, [text]) => sum + [...text].length, 0))
const TOTAL = LENGTHS.reduce((sum, n) => sum + n + 1, 0)

function drawCode(context: CanvasRenderingContext2D, typed: number, cursorOn: boolean) {
  const { width, height } = context.canvas
  context.fillStyle = '#1b1e2b'
  context.fillRect(0, 0, width, height)
  context.font = '22px ui-monospace, Consolas, monospace'
  context.textBaseline = 'top'

  let left = typed
  for (let row = 0; row < CODE.length; row++) {
    const y = 14 + row * 27
    context.fillStyle = '#4b5272'
    context.fillText(String(row + 1).padStart(2, ' '), 10, y)
    let x = 52
    for (const [text, color] of CODE[row]) {
      const chars = [...text]
      const part = chars.slice(0, left).join('')
      context.fillStyle = color
      context.fillText(part, x, y)
      x += context.measureText(part).width
      left -= Math.min(left, chars.length)
    }
    // The cursor sits on the line being typed.
    if (left <= 0) {
      if (cursorOn) {
        context.fillStyle = T
        context.fillRect(x + 2, y, 11, 22)
      }
      return
    }
    left -= 1
  }
}

function Screen() {
  const { context, texture } = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 320
    const context = canvas.getContext('2d')!
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 4
    return { context, texture }
  }, [])
  useEffect(() => () => texture.dispose(), [texture])
  const clock = useRef(0)
  const drawn = useRef('')

  useFrame((_, delta) => {
    clock.current += Math.min(delta, 0.05)
    // Type at ~18 chars/s, then hold the finished file for a moment.
    const typed = Math.min(Math.floor(clock.current * 18), TOTAL)
    if (clock.current * 18 > TOTAL + 70) clock.current = 0
    const cursorOn = Math.floor(clock.current * 2.5) % 2 === 0
    const key = `${typed}-${cursorOn}`
    if (key === drawn.current) return
    drawn.current = key
    drawCode(context, typed, cursorOn)
    texture.needsUpdate = true
  })

  return (
    <mesh position={[0, 0, 0.047]}>
      <planeGeometry args={[1.7, 1.06]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  )
}

export function Monitor({ accent }: { accent: string }) {
  return (
    <group position={[0, 0.9, -0.3]} scale={1.15}>
      <RoundedBox args={[1.86, 1.22, 0.08]} radius={0.035} castShadow>
        <meshStandardMaterial color="#232636" roughness={0.5} />
      </RoundedBox>
      <Screen />
      <mesh position={[0, -0.72, -0.05]} castShadow>
        <boxGeometry args={[0.14, 0.26, 0.06]} />
        <meshStandardMaterial color="#9aa0b4" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.85, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.34, 0.05, 20]} />
        <meshStandardMaterial color="#9aa0b4" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* The glow the screen throws on the desk. */}
      <pointLight position={[0, -0.2, 0.6]} color={accent} intensity={2.4} distance={2.6} />
    </group>
  )
}

// ─── Keyboard: keys sink as if someone were typing. ───

const COLUMNS = 12
const ROWS = 4

export function Keyboard({ accent }: { accent: string }) {
  const keys = useRef<THREE.InstancedMesh>(null)
  const depth = useRef(new Float32Array(COLUMNS * ROWS))
  const next = useRef(0)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((_, delta) => {
    const mesh = keys.current
    if (!mesh) return
    next.current -= delta
    if (next.current <= 0) {
      depth.current[Math.floor(Math.random() * depth.current.length)] = 1
      next.current = 0.04 + Math.random() * 0.12
    }
    for (let i = 0; i < COLUMNS * ROWS; i++) {
      depth.current[i] = Math.max(0, depth.current[i] - delta * 7)
      const column = i % COLUMNS
      const row = Math.floor(i / COLUMNS)
      dummy.position.set((column - (COLUMNS - 1) / 2) * 0.09, 0.05 - depth.current[i] * 0.025, (row - (ROWS - 1) / 2) * 0.09)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <group position={[-0.05, -0.08, 0.36]}>
      <RoundedBox args={[1.16, 0.06, 0.44]} radius={0.02} castShadow receiveShadow>
        <meshStandardMaterial color="#2b2f42" roughness={0.6} />
      </RoundedBox>
      <instancedMesh ref={keys} args={[undefined, undefined, COLUMNS * ROWS]}>
        <boxGeometry args={[0.072, 0.04, 0.072]} />
        <meshStandardMaterial color="#e8e9f3" emissive={accent} emissiveIntensity={0.25} />
      </instancedMesh>
    </group>
  )
}

// ─── Desk dressing ───

const STEAM = 7

export function Mug({ accent }: { accent: string }) {
  const steam = useRef<THREE.Group>(null)

  useFrame((state) => {
    steam.current?.children.forEach((puff, i) => {
      const t = (state.clock.elapsedTime * 0.35 + i / STEAM) % 1
      puff.position.set(Math.sin(t * 7 + i) * 0.05, 0.18 + t * 0.55, Math.cos(t * 5 + i) * 0.04)
      puff.scale.setScalar(0.5 + t)
      const material = (puff as THREE.Mesh).material as THREE.MeshBasicMaterial
      material.opacity = Math.sin(t * Math.PI) * 0.35
    })
  })

  return (
    <group position={[1.02, -0.01, 0.2]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.13, 0.11, 0.24, 18]} />
        <meshStandardMaterial color={accent} roughness={0.35} />
      </mesh>
      <mesh position={[0.13, 0, 0]} castShadow>
        <torusGeometry args={[0.07, 0.022, 8, 18]} />
        <meshStandardMaterial color={accent} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.122, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.11, 18]} />
        <meshStandardMaterial color="#4a2c17" />
      </mesh>
      <group ref={steam}>
        {Array.from({ length: STEAM }, (_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent depthWrite={false} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export function Plant() {
  return (
    <group position={[-1.14, 0.03, -0.05]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.16, 0.11, 0.26, 8]} />
        <meshStandardMaterial color="#d9774f" flatShading />
      </mesh>
      {[
        [0, 0.34, 0, 0.21],
        [-0.13, 0.25, 0.05, 0.14],
        [0.13, 0.27, -0.03, 0.15],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <icosahedronGeometry args={[r, 0]} />
          <meshStandardMaterial color="#4f9d69" flatShading />
        </mesh>
      ))}
    </group>
  )
}

export function Lamp() {
  return (
    <group position={[1.14, -0.11, -0.4]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.14, 0.16, 0.04, 16]} />
        <meshStandardMaterial color="#2b2f42" />
      </mesh>
      <mesh position={[0, 0.34, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.68, 8]} />
        <meshStandardMaterial color="#2b2f42" />
      </mesh>
      <group position={[-0.1, 0.68, 0.06]} rotation={[0, 0, -0.6]}>
        <mesh castShadow>
          <coneGeometry args={[0.18, 0.2, 14, 1, true]} />
          <meshStandardMaterial color="#ffb703" side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.06, 0]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshBasicMaterial color="#fff1c1" toneMapped={false} />
        </mesh>
        <pointLight position={[0, -0.16, 0]} color="#ffcf6b" intensity={2.2} distance={2.4} />
      </group>
    </group>
  )
}

export function Table() {
  return (
    <group>
      <RoundedBox args={[2.8, 0.1, 1.3]} radius={0.04} position={[0, -0.18, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#b9824f" roughness={0.65} />
      </RoundedBox>
      {[
        [-1.28, -0.55],
        [1.28, -0.55],
        [-1.28, 0.55],
        [1.28, 0.55],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, -0.6, z]} castShadow>
          <boxGeometry args={[0.09, 0.78, 0.09]} />
          <meshStandardMaterial color="#3a3f55" />
        </mesh>
      ))}
    </group>
  )
}
