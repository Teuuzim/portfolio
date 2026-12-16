import { useMemo, useRef } from 'react'
import type { MutableRefObject, PointerEvent } from 'react'

export interface DragState {
  dragging: boolean
  lastX: number
  /** Current turn, in radians, and how fast it is still spinning. */
  angle: number
  velocity: number
}

/**
 * Drag-to-orbit on the wrapper element. Only horizontal movement counts, and
 * touch-action: pan-y leaves vertical swipes to the page.
 */
export function useDrag() {
  const state = useRef<DragState>({ dragging: false, lastX: 0, angle: 0, velocity: 0 })
  const handlers = useMemo(
    () => ({
      onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
        state.current.dragging = true
        state.current.lastX = event.clientX
        state.current.velocity = 0
      },
      onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
        const drag = state.current
        if (!drag.dragging) return
        const delta = (event.clientX - drag.lastX) * 0.008
        drag.lastX = event.clientX
        drag.angle += delta
        drag.velocity = delta
      },
      onPointerUp: () => {
        state.current.dragging = false
      },
      onPointerLeave: () => {
        state.current.dragging = false
      },
      onPointerCancel: () => {
        state.current.dragging = false
      },
    }),
    [],
  )
  return { state, handlers }
}

export type DragRef = MutableRefObject<DragState>
