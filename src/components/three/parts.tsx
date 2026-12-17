import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/** Reports a lost WebGL context, so the page can go back to the 2D art. */
export function ContextGuard({ onLost }: { onLost: () => void }) {
  const canvas = useThree((state) => state.gl.domElement)
  useEffect(() => {
    canvas.addEventListener('webglcontextlost', onLost)
    return () => canvas.removeEventListener('webglcontextlost', onLost)
  }, [canvas, onLost])
  return null
}

const easeOutBack = (t: number) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2

/** Springs its children in once `play` turns true. */
export function Pop({
  play,
  delay = 0,
  children,
  ...props
}: { play: boolean; delay?: number; children: ReactNode } & JSX.IntrinsicElements['group']) {
  const ref = useRef<THREE.Group>(null)
  const time = useRef(0)

  useFrame((_, delta) => {
    if (!ref.current || !play) return
    time.current += Math.min(delta, 0.05)
    const t = THREE.MathUtils.clamp((time.current - delay) / 0.8, 0, 1)
    ref.current.scale.setScalar(Math.max(easeOutBack(t), 0.001))
  })

  return (
    <group {...props}>
      <group ref={ref} scale={0.001}>
        {children}
      </group>
    </group>
  )
}
