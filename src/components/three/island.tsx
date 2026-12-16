import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/** Deterministic noise, so the island has the same shape on every visit. */
const noise = (n: number) => {
  const value = Math.sin(n * 127.1) * 43758.5453
  return value - Math.floor(value)
}

function rockGeometry() {
  const geometry = new THREE.ConeGeometry(2.25, 1.7, 11, 4)
  const position = geometry.attributes.position
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i)
    const y = position.getY(i)
    const z = position.getZ(i)
    // The base stays put so it meets the grass; the rest gets chiselled.
    if (y > 0.8) continue
    const seed = Math.round(x * 100) + Math.round(y * 100) * 7 + Math.round(z * 100) * 13
    const k = 0.78 + noise(seed) * 0.42
    position.setXYZ(i, x * k, y, z * k)
  }
  geometry.computeVertexNormals()
  return geometry
}

const PINES: [x: number, z: number, size: number][] = [
  [-1.95, -0.7, 1],
  [-1.6, -1.3, 0.75],
  [1.9, -0.9, 0.9],
  [2.05, 0.35, 0.6],
  [-2.1, 0.6, 0.55],
]

const STONES: [x: number, y: number, z: number, r: number][] = [
  [-2.5, -1.9, 0.3, 0.2],
  [2.4, -1.6, -0.4, 0.26],
  [0.9, -2.9, 0.8, 0.13],
  [-1.2, -2.6, -0.6, 0.16],
]

export function Island() {
  const rock = useMemo(rockGeometry, [])

  return (
    <group>
      <mesh position={[0, -1.11, 0]} receiveShadow>
        <cylinderGeometry args={[2.45, 2.25, 0.22, 11]} />
        <meshStandardMaterial color="#5e8c4a" flatShading />
      </mesh>
      <mesh position={[0, -2.07, 0]} rotation={[Math.PI, 0, 0]} geometry={rock}>
        <meshStandardMaterial color="#6b4f45" flatShading />
      </mesh>
      {PINES.map(([x, z, size]) => (
        <group key={`${x}${z}`} position={[x, -1, z]} scale={size}>
          <mesh position={[0, 0.1, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.09, 0.22, 6]} />
            <meshStandardMaterial color="#6b4f45" />
          </mesh>
          {[0, 1, 2].map((tier) => (
            <mesh key={tier} position={[0, 0.38 + tier * 0.24, 0]} castShadow>
              <coneGeometry args={[0.34 - tier * 0.07, 0.42, 7]} />
              <meshStandardMaterial color="#2f6b4f" flatShading />
            </mesh>
          ))}
        </group>
      ))}
      {STONES.map(([x, y, z, r], i) => (
        <Float key={i} speed={1.5 + i * 0.4} floatIntensity={1.4} rotationIntensity={2}>
          <mesh position={[x, y, z]}>
            <dodecahedronGeometry args={[r, 0]} />
            <meshStandardMaterial color="#7a5c50" flatShading />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

const COUNT = 140

/** Slow-rising sparks around the island. */
export function Fireflies({ color }: { color: string }) {
  const points = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const array = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      const angle = noise(i) * Math.PI * 2
      const radius = 1.2 + noise(i + 500) * 2.2
      array.set([Math.cos(angle) * radius, -2 + noise(i + 900) * 4.4, Math.sin(angle) * radius], i * 3)
    }
    return array
  }, [])

  useFrame((_, delta) => {
    const geometry = points.current?.geometry
    if (!geometry) return
    const position = geometry.attributes.position
    for (let i = 0; i < COUNT; i++) {
      const y = position.getY(i) + Math.min(delta, 0.05) * (0.08 + noise(i) * 0.22)
      position.setY(i, y > 2.4 ? -2 : y)
    }
    position.needsUpdate = true
    points.current!.rotation.y += delta * 0.05
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COUNT} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.045} transparent opacity={0.85} depthWrite={false} />
    </points>
  )
}
