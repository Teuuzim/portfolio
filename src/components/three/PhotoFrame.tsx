import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import portraitDark from '../../assets/scenes/portrait-dark.webp'
import portraitLight from '../../assets/scenes/portrait-light.webp'
import type { Theme } from '../../hooks/useTheme'

const WIDTH = 0.6
const HEIGHT = WIDTH * (320 / 264)

/** A picture frame on the desk: black hoodie on the light theme, white on the dark one. */
export function PhotoFrame({ theme, accent }: { theme: Theme; accent: string }) {
  // Both load up front, so switching themes never blanks the frame.
  const [light, dark] = useTexture([portraitLight, portraitDark], (textures) => {
    for (const texture of textures as THREE.Texture[]) texture.colorSpace = THREE.SRGBColorSpace
  })

  return (
    <group position={[-0.98, -0.13 + HEIGHT / 2 + 0.03, 0.3]} rotation={[-0.1, 0.34, 0]}>
      <mesh castShadow>
        <boxGeometry args={[WIDTH + 0.08, HEIGHT + 0.08, 0.05]} />
        <meshStandardMaterial color="#232636" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.027]}>
        <planeGeometry args={[WIDTH, HEIGHT]} />
        <meshBasicMaterial color={accent} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.029]}>
        <planeGeometry args={[WIDTH, HEIGHT]} />
        <meshBasicMaterial map={theme === 'dark' ? dark : light} transparent toneMapped={false} />
      </mesh>
    </group>
  )
}
