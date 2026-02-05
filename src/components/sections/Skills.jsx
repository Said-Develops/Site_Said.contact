/*
  SKILLS - Section Compétences
*/

function Skills() {
  const softSkills = [
    { name: 'Pédagogie', desc: 'Expliquer simplement les concepts complexes' },
    { name: 'Travail d\'équipe', desc: 'Collaboration et communication efficace' },
    { name: 'Autonomie', desc: 'Initiative et gestion de projet indépendante' },
    { name: 'Organisation', desc: 'Rigueur dans la gestion des priorités' },
    { name: 'Curiosité', desc: 'Veille technologique et apprentissage continu' },
  ]

  const technologies = ['C#', '.NET', 'JavaScript', 'TypeScript', 'React', 'SQL']

  return (
    <section id="skills" className="relative">
      <div className="divider" />

      {/* Blob décoratif */}
      <div className="gradient-blob blob-purple w-80 h-80 -top-20 -left-40" />

      <div className="section-container">
        <p className="section-title animate-fade-in-up">Compétences</p>
        <h2 className="section-heading max-w-2xl animate-fade-in-up delay-100">
          Les outils et qualités que j'apporte à chaque projet.
        </h2>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Soft Skills */}
          <div className="animate-slide-left delay-200">
            <h3 className="section-subtitle">
              Soft Skills
            </h3>
            <div className="space-y-4">
              {softSkills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <h4 className="skill-title">{skill.name}</h4>
                  <p className="skill-desc">{skill.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div className="animate-slide-right delay-200">
            <h3 className="section-subtitle">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => (
                <span key={index} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
