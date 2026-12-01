/*
  SOFTSKILLS — liste typographique ; au survol, une vague pastel traverse la ligne.
*/
import { SOFT_SKILLS } from '../../../data/skills'

export default function SoftSkills() {
  return (
    <dl className="border-t border-line">
      {SOFT_SKILLS.map((skill) => (
        <div key={skill.name} className="soft-row">
          <dt data-reveal="lines" className="soft-name">
            {skill.name}
          </dt>
          <dd data-reveal="fade" className="soft-desc">
            {skill.desc}
          </dd>
        </div>
      ))}
    </dl>
  )
}
