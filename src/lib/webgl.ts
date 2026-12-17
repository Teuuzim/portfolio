/** The 2D illustration stays for anyone who asked for less motion or can't run WebGL. */
export function shouldUse3D({ reducedMotion, webgl }: { reducedMotion: boolean; webgl: boolean }) {
  return webgl && !reducedMotion
}

let cached: boolean | undefined

export function canUseWebGL() {
  if (cached === undefined) {
    try {
      const context = document.createElement('canvas').getContext('webgl2')
      cached = context !== null
      // Browsers cap live contexts, so the probe gives its slot back.
      context?.getExtension('WEBGL_lose_context')?.loseContext()
    } catch {
      cached = false
    }
  }
  return cached
}
