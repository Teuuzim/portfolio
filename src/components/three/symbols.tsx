import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

type Vec = [number, number]

/** A rounded stroke through the given points, for glyphs like { } and </>. */
function Stroke({ points, color, smooth = false }: { points: Vec[]; color: string; smooth?: boolean }) {
  const curve = useMemo(() => {
    const vectors = points.map(([x, y]) => new THREE.Vector3(x, y, 0))
    if (smooth) return new THREE.CatmullRomCurve3(vectors)
    const path = new THREE.CurvePath<THREE.Vector3>()
    for (let i = 1; i < vectors.length; i++) path.add(new THREE.LineCurve3(vectors[i - 1], vectors[i]))
    return path
  }, [points, smooth])

  return (
    <group>
      <mesh castShadow>
        <tubeGeometry args={[curve, 48, 0.055, 10]} />
        <meshStandardMaterial color={color} roughness={0.25} emissive={color} emissiveIntensity={0.35} />
      </mesh>
      {[points[0], points[points.length - 1]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0]}>
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshStandardMaterial color={color} roughness={0.25} emissive={color} emissiveIntensity={0.35} />
        </mesh>
      ))}
    </group>
  )
}

const BRACE: Vec[] = [
  [0.14, 0.3],
  [0.02, 0.24],
  [0.01, 0.08],
  [-0.1, 0],
  [0.01, -0.08],
  [0.02, -0.24],
  [0.14, -0.3],
]
const BRACE_MIRRORED: Vec[] = BRACE.map(([x, y]) => [-x, y])
const LESS: Vec[] = [
  [0, 0.2],
  [-0.22, 0],
  [0, -0.2],
]
const SLASH: Vec[] = [
  [0.07, 0.27],
  [-0.07, -0.27],
]
const GREATER: Vec[] = LESS.map(([x, y]) => [-x, y])

function gearShape() {
  const shape = new THREE.Shape()
  const teeth = 9
  for (let i = 0; i < teeth * 4; i++) {
    const angle = (i / (teeth * 4)) * Math.PI * 2
    const radius = i % 4 < 2 ? 0.32 : 0.24
    const [x, y] = [Math.cos(angle) * radius, Math.sin(angle) * radius]
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  const hole = new THREE.Path()
  hole.absarc(0, 0, 0.09, 0, Math.PI * 2, true)
  shape.holes.push(hole)
  return shape
}

function boltShape() {
  const shape = new THREE.Shape()
  const outline: Vec[] = [
    [0.08, 0.38],
    [-0.2, -0.04],
    [-0.02, -0.04],
    [-0.08, -0.38],
    [0.2, 0.06],
    [0.02, 0.06],
  ]
  outline.forEach(([x, y], i) => (i === 0 ? shape.moveTo(x, y) : shape.lineTo(x, y)))
  return shape
}

const EXTRUDE = { depth: 0.1, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }

function Extruded({ shape, color, spin = 0 }: { shape: THREE.Shape; color: string; spin?: number }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * spin
  })

  return (
    <mesh ref={ref} castShadow>
      <extrudeGeometry args={[shape, EXTRUDE]} />
      <meshStandardMaterial color={color} roughness={0.3} emissive={color} emissiveIntensity={0.3} />
    </mesh>
  )
}

/** The loose pieces orbiting the desk: the 3D take on the old floating stickers. */
export function Symbols({ accent }: { accent: string }) {
  const gear = useMemo(gearShape, [])
  const bolt = useMemo(boltShape, [])
  const orbit = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (orbit.current) orbit.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.25
  })

  return (
    <group ref={orbit}>
      <Float speed={2} floatIntensity={1.2} rotationIntensity={0.8}>
        <group position={[-1.75, 1.35, 0.3]}>
          <group position={[-0.17, 0, 0]}>
            <Stroke points={BRACE} color={accent} smooth />
          </group>
          <group position={[0.17, 0, 0]}>
            <Stroke points={BRACE_MIRRORED} color={accent} smooth />
          </group>
        </group>
      </Float>
      <Float speed={1.6} floatIntensity={1} rotationIntensity={1}>
        <group position={[1.7, 1.5, -0.2]}>
          <group position={[-0.19, 0, 0]}>
            <Stroke points={LESS} color="#6c63ff" />
          </group>
          <Stroke points={SLASH} color="#6c63ff" />
          <group position={[0.19, 0, 0]}>
            <Stroke points={GREATER} color="#6c63ff" />
          </group>
        </group>
      </Float>
      <Float speed={2.4} floatIntensity={1.4} rotationIntensity={1.2}>
        <group position={[2.05, 0.35, 0.8]}>
          <Extruded shape={bolt} color="#ffb703" />
        </group>
      </Float>
      <Float speed={1.4} floatIntensity={1} rotationIntensity={0.6}>
        <group position={[-2.15, 0.2, 0.7]}>
          <Extruded shape={gear} color="#4cc9f0" spin={0.7} />
        </group>
      </Float>
    </group>
  )
}
