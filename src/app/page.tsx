import styles from './page.module.css'
import { portfolioData } from './data'
import PortfolioNav from './portfolio-nav'
import {
  Brain,
  GraduationCap,
  Users,
  Mail,
  Linkedin,
  Globe,
  CheckCircle,
  Monitor,
  Rocket,
  ExternalLink
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  const { personalInfo, about, experience, education } = portfolioData

  return (
    <main>
      <PortfolioNav />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={`${styles.heroText} fade-in`}>

            <p className={styles.heroEyebrow}>Formation et accompagnement à l’IA</p>
            <h1 className={styles.heroTitle}>Aidez votre équipe à adopter l’IA</h1>

            <p className={styles.subtitle}>
              J’accompagne les CFA et organismes de formation. Nous commençons par un diagnostic de votre équipe pédagogique, puis je vous propose une formation ou un accompagnement adapté à vos besoins.
            </p>

            <div className={styles.heroButtons}>
              <Link href="/diagnostic-ia" className="btn btn-primary">Demander un diagnostic IA</Link>
              <Link href="/applications-bts-ndrc" className="btn btn-outline">Découvrir les applications BTS NDRC</Link>
            </div>

          </div>

          <div className={`${styles.imageWrapper} fade-in`}>
            <div className={styles.profileImage}>
              <Image
                src="/images/profile.jpg"
                alt="Jacques Giraudeau"
                fill
                style={{ objectFit: "cover" }}
                className={styles.profileImage}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Quick Banner */}
      <section className="text-white py-12" style={{ background: 'var(--dark-surface)', color: 'white' }}>
        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--on-dark-muted)' }}>30+</div>
            <div style={{ opacity: 0.8 }}>Années d’expérience</div>
          </div>
          <div className={styles.statItem}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--on-dark-muted)' }}>100%</div>
            <div style={{ opacity: 0.8 }}>Passion Pédagogique</div>
          </div>
          <div className={styles.statItem}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--on-dark-muted)' }}>Master 2</div>
            <div style={{ opacity: 0.8 }}>Ingénierie Formation</div>
          </div>
        </div>
      </section>

      {/* About & Skills */}
      <section id="about" className="section container">
        <div className={styles.aboutGrid}>
          <div>
            <h2 className="section-title text-left" style={{ textAlign: 'center', marginBottom: '2rem' }}>À propos</h2>
            <p className="text-lg text-muted" style={{ lineHeight: '1.9', marginBottom: '3rem', color: 'var(--text-muted)', fontSize: '1.1rem', padding: '0 5px' }}>
              {about.summary}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {about.certifications.map((cert, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <CheckCircle style={{ color: 'var(--primary)', flexShrink: 0 }} size={24} />
                  <span className="font-medium" style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>{cert}</span>
                </div>
              ))}
            </div>
          </div>

          <div id="skills">
            <h3 className="text-2xl font-bold mb-6" style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>Domaines d’intervention</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div className={styles.skillCard}>
                <div className={styles.skillIcon}><Brain /></div>
                <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>IA & Pédagogie</h4>
                <p className="text-sm text-muted">Intégration de l’IA générative dans les processus d’apprentissage et la création de contenus.</p>
              </div>
              <div className={styles.skillCard}>
                <div className={styles.skillIcon}><Monitor /></div>
                <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Plateformes LMS</h4>
                <p className="text-sm text-muted">Déploiement et administration expert de Moodle, Chamilo et Google Workspace.</p>
              </div>
              <div className={styles.skillCard}>
                <div className={styles.skillIcon}><Users /></div>
                <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Formation de Formateurs</h4>
                <p className="text-sm text-muted">Accompagnement au changement et adoption des outils numériques par les équipes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mes Apps Pédago (Projects) Section */}
      <section id="projects" className="section container">
        <h2 className="section-title text-center">Mes Applications Pédago & Projets</h2>
        <p className="text-center text-muted mb-12 max-w-2xl mx-auto" style={{ padding: '0 10px' }}>
          Des outils concrets développés pour répondre aux besoins du terrain.<br />
          Testez-les dès maintenant !
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {portfolioData.projects.map((project) => (
            <article key={project.title} style={{
              background: 'var(--surface)',
              borderRadius: 'var(--radius)',
              padding: '2.5rem 2rem',
              boxShadow: 'var(--shadow)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              height: '100%',
              position: 'relative',
              overflow: 'hidden'
            }}
              className="hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div style={{
                width: 52,
                height: 52,
                background: 'var(--bg-alt)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: project.title === 'Standard Téléphonique IA' ? 'var(--text-muted)' : 'var(--primary)',
                marginBottom: '1.5rem'
              }}>
                {project.title === 'Standard Téléphonique IA' ? <Rocket size={26} /> : <Monitor size={26} />}
              </div>

              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.75rem', color: 'var(--text-main)' }}>
                {project.title}
              </h3>

              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.6', flexGrow: 1 }}>
                {project.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.5rem' }}>
                {project.tags.map((tag) => (
                  <span key={tag} style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    padding: '4px 10px',
                    borderRadius: '99px',
                    background: 'var(--bg-alt)',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border)'
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              {project.details && (
                <details className={styles.projectDetails}>
                  <summary aria-label={`Fonctionnalités et usages de ${project.title}`}>Fonctionnalités et usages</summary>
                  <dl>
                    <dt>Fonctionnalités</dt>
                    <dd>{project.details.features}</dd>
                    <dt>Intérêt pédagogique</dt>
                    <dd>{project.details.benefit}</dd>
                    <dt>Exemple d’usage didactique</dt>
                    <dd>{project.details.example}</dd>
                  </dl>
                </details>
              )}

              <a href={project.link} target={project.link.startsWith('http') ? "_blank" : "_self"} rel="noreferrer"
                className="btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  fontWeight: 600,
                  background: project.link === "#contact" ? 'transparent' : 'var(--primary)',
                  color: project.link === "#contact" ? 'var(--primary)' : 'white',
                  border: project.link === "#contact" ? '1px solid var(--primary)' : 'none',
                  textDecoration: 'none',
                  gap: '8px',
                  marginTop: 'auto'
                }}
              >
                {project.link === "#contact" ? (
                  <>Discuter d’un projet <Mail size={16} /></>
                ) : (
                  <>Voir le site <ExternalLink size={16} /></>
                )}
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <h2 className="section-title">Parcours Professionnel</h2>
          <p className="section-subtitle">Une carrière dédiée à la transmission et à l’innovation.</p>

          <div className={styles.timeline}>
            {experience.map((exp, idx) => (
              <article key={idx} className={`${styles.timelineItem} fade-in`}>
                <div className={styles.timelineMarker}></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineDate}>{exp.period}</div>
                  <h3>{exp.role}</h3>
                  <h4>{exp.company} • {exp.location}</h4>
                  <p className="text-muted">{exp.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container text-center">
        <h2 className="section-title">Formation Académique</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', marginTop: '2rem' }}>
          {education.map((edu, idx) => (
            <div key={idx} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', width: '300px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', color: 'var(--primary)' }}><GraduationCap size={32} /></div>
              <h3 style={{ fontWeight: 'bold' }}>{edu.degree}</h3>
              <div style={{ color: 'var(--primary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>{edu.school}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>{edu.year}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contact" className={styles.footer}>
        <div className="container">
          <h2 className="section-title">Prêt à digitaliser vos formations ?</h2>
          <p style={{ color: 'var(--on-dark-muted)', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Contactez-moi pour échanger sur vos besoins en ingénierie pédagogique, déploiement LMS ou formation IA.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <a href={`mailto:${personalInfo.email}`} className={`btn btn-primary ${styles.footerEmail}`} style={{ background: 'var(--surface)', color: 'var(--dark-surface)' }}>
              <Mail size={20} aria-hidden="true" />
              <span>{personalInfo.email}</span>
            </a>
            <a href={`tel:${personalInfo.phone.replace(/ /g, '')}`} className="btn btn-outline" style={{ borderColor: 'var(--dark-border)', color: 'var(--on-dark)' }}>
              {personalInfo.phone}
            </a>
          </div>

          <div className={styles.footerLinks}>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className={styles.footerLink}>
              <Linkedin size={20} /> LinkedIn
            </a>
            {personalInfo.websites.map((site, i) => (
              <a key={i} href={`https://${site}`} target="_blank" rel="noreferrer" className={styles.footerLink}>
                <Globe size={20} /> {site}
              </a>
            ))}
          </div>

          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--dark-border)', fontSize: '0.9rem', color: 'var(--on-dark-muted)' }}>
            © {new Date().getFullYear()} Jacques Giraudeau. Tous droits réservés.
          </div>
        </div>
      </footer>
    </main>
  )
}
