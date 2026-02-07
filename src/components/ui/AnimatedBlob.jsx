/*
  ANIMATED BLOB - Forme décorative statique

  Blob de fond purement décoratif, sans animation
  pour éviter le lag sur mobile.

  Props:
  - color: 'blue' | 'purple' | 'cyan' (couleur du gradient)
  - size: taille en pixels (ex: 288 pour w-72)
  - position: { top, right, bottom, left } (position CSS)
*/

function AnimatedBlob({
  color = 'blue',
  size = 288,
  position = {},
}) {
  const colorClasses = {
    blue: 'blob-blue',
    purple: 'blob-purple',
    cyan: 'blob-cyan'
  }

  const actualSize = size * 0.96

  return (
    <div
      className={`gradient-blob ${colorClasses[color]}`}
      style={{
        width: actualSize,
        height: actualSize,
        ...position,
        zIndex: -10,
        opacity: 0.5,
        filter: 'blur(70px)',
      }}
    />
  )
}

export default AnimatedBlob
