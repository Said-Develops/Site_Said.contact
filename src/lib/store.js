/*
  Petit état partagé "hors React" entre le DOM et la scène 3D.
  On le lit à chaque frame dans useFrame : pas de re-render React, donc fluide.
*/
export const store = {
  // Position de la souris normalisée (-1 → 1)
  mouse: { x: 0, y: 0 },
  // Position de la souris en pixels
  pointer: { x: -9999, y: -9999 },
  // Index du projet survolé dans la liste (-1 = aucun)
  projectIndex: -1,
}

export function setProjectHover(index) {
  store.projectIndex = index
}
