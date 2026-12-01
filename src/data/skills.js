/*
  Compétences : soft skills, technologies et mots-clés de la bande typographique.
*/
import { TECH_ICONS } from './techIcons'

export const SOFT_SKILLS = [
  { name: 'Pédagogie', desc: 'Expliquer simplement les concepts complexes' },
  { name: "Travail d'équipe", desc: 'Collaboration et communication efficace' },
  { name: 'Autonomie', desc: 'Initiative et gestion de projet indépendante' },
  { name: 'Organisation', desc: 'Rigueur dans la gestion des priorités' },
  { name: 'Curiosité', desc: 'Veille technologique et apprentissage continu' },
]

// Ordre d'affichage des technologies (icône, nom et couleur dans techIcons.js)
export const TECHNOLOGIES = ['csharp', 'dotnet', 'javascript', 'typescript', 'react', 'reactnative', 'expo', 'sql'].map(
  (id) => ({ id, ...TECH_ICONS[id] })
)

// Mots-clés déjà présents sur le site (accueil, À propos, Parcours)
export const KEYWORDS = ['Clean code', 'Performance', 'Architecture robuste', 'Domain Driven Design', 'Code maintenable']
