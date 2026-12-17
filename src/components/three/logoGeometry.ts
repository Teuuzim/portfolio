import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'

/** Extrudes a simple-icons path (24×24 box, y pointing down) into a solid logo. */
export function logoGeometry(path: string, size: number) {
  const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${path}"/></svg>`)
  const shapes = data.paths.flatMap((shapePath) => SVGLoader.createShapes(shapePath))
  const geometry = new THREE.ExtrudeGeometry(shapes, {
    depth: 1.2,
    bevelEnabled: true,
    bevelThickness: 0.25,
    bevelSize: 0.12,
    bevelSegments: 2,
    curveSegments: 8,
  })
  // A half turn flips y without mirroring, which would turn the faces inside out.
  geometry.rotateX(Math.PI)
  geometry.center()
  geometry.scale(size / 24, size / 24, size / 24)
  return geometry
}
