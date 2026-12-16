import { Component, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { canUseWebGL, shouldUse3D } from '../../lib/webgl'

export interface SceneProps {
  /** False parks the render loop (the scene is off screen). */
  active: boolean
  /** The first frame can be shown: the 2D stand-in may leave. */
  onReady: () => void
  /** The scene can't go on (lost WebGL context): back to 2D. */
  onFail: () => void
}

interface Scene3DProps {
  /** The 2D illustration. It also sets the box size, so swapping never shifts layout. */
  fallback: ReactNode
  /** Width / height of the fallback, to hold the box once it's gone. */
  aspect: number
  children: (props: SceneProps) => ReactNode
  className?: string
}

const CROSSFADE_MS = 600

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export function Scene3D({ fallback, aspect, children, className = '' }: Scene3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion() ?? false
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const [faded, setFaded] = useState(false)
  // Mounted a bit before it scrolls in, so the three.js chunk is already there.
  const near = useInView(ref, { once: true, margin: '400px' })
  const active = useInView(ref)
  const enabled = !failed && shouldUse3D({ reducedMotion, webgl: canUseWebGL() })
  const onReady = useCallback(() => setReady(true), [])
  const onFail = useCallback(() => setFailed(true), [])
  const shown = enabled && ready

  useEffect(() => {
    if (!shown) {
      setFaded(false)
      return
    }
    const timer = window.setTimeout(() => setFaded(true), CROSSFADE_MS)
    return () => window.clearTimeout(timer)
  }, [shown])

  return (
    <div ref={ref} className={`relative ${className}`}>
      {shown && faded ? (
        <div style={{ aspectRatio: aspect }} />
      ) : (
        <div className="transition-opacity duration-500" style={{ opacity: shown ? 0 : 1 }}>
          {fallback}
        </div>
      )}
      {enabled && near && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{ opacity: ready ? 1 : 0 }}
          aria-hidden="true"
        >
          <SceneBoundary onError={onFail}>
            <Suspense fallback={null}>{children({ active, onReady, onFail })}</Suspense>
          </SceneBoundary>
        </div>
      )}
    </div>
  )
}
