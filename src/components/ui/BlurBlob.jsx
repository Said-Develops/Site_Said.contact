/*
  BLURBLOB — forme pastel floue en arrière-plan (CSS, pas de 3D).
  Le conteneur porte la parallaxe (data-parallax, voir useReveal), l'enfant le flottement (CSS).
*/
export default function BlurBlob({ color = 'blue', size = 300, style, parallax = 20 }) {
  return (
    <div aria-hidden="true" data-parallax={parallax} className="absolute pointer-events-none" style={style}>
      <div className={`blob blob-${color}`} style={{ position: 'relative', width: size, height: size }} />
    </div>
  )
}
