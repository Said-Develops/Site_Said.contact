/*
  PARCOURS - Section CV (nouveau titre)
*/

import cvPdf from '../../assets/Cv_Said_Kraimbah.pdf'

function Parcours() {
  const experiences = [
    {
      period: 'Septembre 2025 - Aujourd\'hui',
      title: 'Développeur Full Stack',
      company: 'Technology Partner, Luxembourg',
      desc: 'C#, .NET, TypeScript, React. Domain Driven Design.'
    },
    {
      period: 'Fevrier 2025 - Juin 2025',
      title: 'Stage Développeur',
      company: 'Cegid, Boulogne-Billancourt',
      desc: 'C#, .NET. Développement d\'applications métier.'
    },
    {
      period: 'Septembre 2023 - Juillet 2024',
      title: 'Adjoint Manager de Rayon',
      company: 'Grand Frais, Evreux',
      desc: 'Management d\'équipe, gestion des stocks, relation fournisseurs.' 
    },
  ]

  const formations = [
    {
      period: '2025 - 2027',
      title: 'Master Développement Ingénierie Informatique',
      school: 'Metz Numeric School',
      desc: 'Architecture Microservices, Deep Learning, Cloud.'
    },
    {
      period: '2024 - 2025',
      title: 'Bac+3 Concepteur Développeur d\'Applications',
      school: 'Metz Numeric School',
      desc: 'Développement logiciel, bases de données, méthodologies agiles.'
    },
    {
      period: '2019 - 2022',
      title: 'Licence Management et Marketing Digital',
      school: 'Université de Rouen',
      desc: 'Management d\'équipe, pilotage de projets, gestion budgétaire.'
    },
  ]

  return (
    <section id="parcours" className="relative">
      <div className="divider" />

      {/* Blob décoratif */}
      <div className="gradient-blob blob-blue w-72 h-72 top-40 -right-20" />

      <div className="section-container">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 mb-16">
          <div>
            <p className="section-title animate-fade-in-up">Parcours</p>
            <h2 className="section-heading animate-fade-in-up delay-100">
              Mon évolution professionnelle.
            </h2>
          </div>
          <a
            href={cvPdf}
            download
            className="btn-secondary self-start whitespace-nowrap animate-fade-in-up delay-200 btn-animated"
          >
            Télécharger CV
          </a>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Expériences */}
          <div className="animate-slide-left delay-200">
            <h3 className="section-subtitle">
              Expériences
            </h3>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="timeline-item">
                  <span className="timeline-period">{exp.period}</span>
                  <h4 className="timeline-title">{exp.title}</h4>
                  <p className="timeline-subtitle">{exp.company}</p>
                  <p className="timeline-desc">{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Formations */}
          <div className="animate-slide-right delay-200">
            <h3 className="section-subtitle">
              Formations
            </h3>
            <div className="space-y-8">
              {formations.map((form, index) => (
                <div key={index} className="timeline-item">
                  <span className="timeline-period">{form.period}</span>
                  <h4 className="timeline-title">{form.title}</h4>
                  <p className="timeline-subtitle">{form.school}</p>
                  <p className="timeline-desc">{form.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Parcours
