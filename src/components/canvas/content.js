/*
  Contenus 3D disponibles pour les vues (lib/views.js), et création de leur caméra.
*/
import * as THREE from 'three'
import Blob from './Blob'
import Ring from './Ring'

export const CONTENT = { blob: Blob, ring: Ring }

export function makeCamera(cfg) {
  const camera = new THREE.PerspectiveCamera(cfg.fov, 1, 0.1, 100)
  camera.position.set(...cfg.position)
  camera.lookAt(...cfg.target)
  return camera
}
