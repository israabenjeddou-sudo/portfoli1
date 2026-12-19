import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { getProfile, sendContact } from "./api";
import type { Profile } from "./types";

const navItems = [
  ["À propos", "a-propos"],
  ["Compétences", "competences"],
  ["Expériences", "experiences"],
  ["Projet", "projet"],
  ["Formations", "formations"],
  ["Contact", "contact"],
];

function App() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loadError, setLoadError] = useState("");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch(() => setLoadError("Le portfolio ne peut pas charger son contenu. Vérifiez que l’API est démarrée."));
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setFeedback(null);
    try {
      const result = await sendContact({
        name: String(data.get("name") ?? "").trim(),
        email: String(data.get("email") ?? "").trim(),
        message: String(data.get("message") ?? "").trim(),
      });
      setFeedback({ type: "success", text: result.message });
      form.reset();
    } catch (error) {
      setFeedback({
        type: "error",
        text: error instanceof Error ? error.message : "Envoi impossible. Veuillez réessayer.",
      });
    } finally {
      setSending(false);
    }
  }

  if (loadError) {
    return (
      <main className="load-error">
        <span className="eyebrow">Portfolio · Benjeddou Israa</span>
        <h1>Un instant, s’il vous plaît.</h1>
        <p role="alert">{loadError}</p>
        <button className="button button-dark" onClick={() => window.location.reload()}>Réessayer</button>
      </main>
    );
  }
  if (!profile) {
    return <main className="loading" role="status"><span className="loader" /> Chargement du portfolio…</main>;
  }

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#accueil" aria-label="Benjeddou Israa, accueil">BI<span>.</span></a>
        <nav aria-label="Navigation principale">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a className="header-contact" href="#contact">Me contacter <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section className="hero section-wrap" id="accueil">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Disponible dès maintenant <span className="eyebrow-divider">/</span> Tunisie</p>
            <h1>Benjeddou<br /><span>Israa</span><sup>01</sup></h1>
            <p className="hero-intro">Business Intelligence · Data Analytics · IA</p>
            <p className="hero-target">Ouverte à un stage, une alternance ou un poste dans ces domaines.</p>
            <div className="hero-actions">
              <a className="button button-dark" href={`mailto:${profile.email}?subject=${encodeURIComponent("Opportunité professionnelle")}`}>Échanger sur une opportunité <span aria-hidden="true">↗</span></a>
              <a className="hero-project-link" href="#projet">Voir mon projet PFE <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-contact-details" aria-label="Coordonnées directes">
              <a href={`mailto:${profile.email}`}>
                <span>E-mail</span>
                <strong>{profile.email}</strong>
              </a>
              <a href={`tel:${profile.phone}`}>
                <span>Téléphone</span>
                <strong>{profile.phone}</strong>
              </a>
            </div>
          </div>
          <div className="hero-aside" aria-label="Profil">
            <div className="portrait-card">
              <span className="portrait-index">BI — Portfolio</span>
              <div className="portrait-monogram" aria-hidden="true">I<span>.</span></div>
              <span className="portrait-note">Données · Analyse<br />Intelligence artificielle</span>
              <span className="portrait-orbit orbit-one" />
              <span className="portrait-orbit orbit-two" />
            </div>
            <div className="hero-aside-caption"><span>01 — 06</span><span>Explorer le portfolio</span></div>
          </div>
          <a className="scroll-cue" href="#a-propos" aria-label="Défiler vers À propos">↓</a>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">{Array.from({ length: 4 }, (_, i) =>
            <span key={i}>Données <b>✳</b> Analyse <b>✳</b> BI / IA <b>✳</b> Curiosité <b>✳</b>&nbsp;</span>,
          )}</div>
        </div>

        <section className="section-wrap about section-pad" id="a-propos">
          <SectionHeading number="01" title="À propos" kicker="Quelques mots" />
          <div className="about-content">
            <p className="statement">Des données brutes<br /><em>à la décision.</em></p>
            <div className="about-detail">
              <p>{profile.about}</p>
              <div className="location-line"><span className="pin" aria-hidden="true">⌖</span>{profile.location}</div>
            </div>
          </div>
          <div className="about-highlights">
            <article>
              <span>01 / INTÉGRATION</span>
              <h3>Structurer les données</h3>
              <p>Nettoyage, transformation et intégration avec Python, SQL, MySQL et Talend.</p>
            </article>
            <article>
              <span>02 / BUSINESS INTELLIGENCE</span>
              <h3>Éclairer les décisions</h3>
              <p>Modélisation de données et tableaux de bord Power BI pour suivre les indicateurs clés.</p>
            </article>
            <article>
              <span>03 / INTELLIGENCE ARTIFICIELLE</span>
              <h3>Explorer des cas d’usage IA</h3>
              <p>Expériences en détection d’anomalies, Machine Learning et traitement du langage (NLP).</p>
            </article>
          </div>
        </section>

        <section className="skills-band" id="competences">
          <div className="section-wrap skills-inner">
            <SectionHeading number="02" title="Compétences" kicker="Outils & technologies" light />
            <div className="skill-list">
              {profile.skills.map((skill, i) => <span className="skill-chip" key={skill}><small>0{i + 1}</small>{skill}</span>)}
            </div>
          </div>
        </section>

        <section className="section-wrap section-pad experience" id="experiences">
          <SectionHeading number="03" title="Expériences" kicker="Parcours professionnel" />
          <div className="timeline">
            {profile.experiences.map((item, index) => (
              <article className="timeline-item" key={`${item.organization ?? item.location ?? item.title}-${index}`}>
                <span className="timeline-number">0{index + 1}</span>
                <div className="timeline-main">
                  <h3>{item.title ?? item.topic ?? "Expérience"}</h3>
                  {[item.organization, item.location, item.arrangement].filter(Boolean).length > 0 && (
                    <p>{[item.organization, item.location, item.arrangement].filter(Boolean).join(" · ")}</p>
                  )}
                  {item.topic && <p className="timeline-topic">{item.topic}</p>}
                  {item.description && (
                    <ul className="experience-description">
                      {item.description.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  )}
                  {item.technologies && (
                    <div className="experience-tech">
                      {item.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                    </div>
                  )}
                </div>
                <span className="timeline-date">{item.period ?? ""}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="project-section" id="projet">
          <div className="section-wrap project-layout">
            <div className="project-meta"><span className="eyebrow">04 / Projet</span><span className="project-stamp">Projet de fin<br />d’études</span></div>
            <div className="project-content">
              <p className="project-label">{profile.project.label}</p>
              <h2>{profile.project.title}<br /><span>{profile.project.organization}</span></h2>
              <p className="project-topic">{profile.project.topic}</p>
              <ul className="project-description">
                {profile.project.description.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
              <div className="project-tech">
                {profile.project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <p className="project-disclaimer">Projet de fin d’études — GONSER GROUP</p>
            </div>
            <div className="project-decoration" aria-hidden="true"><span>G</span><i>✳</i></div>
          </div>
        </section>

        <section className="section-wrap section-pad education" id="formations">
          <SectionHeading number="05" title="Formations" kicker="Études & certifications" />
          <div className="education-list">
            {profile.education.map((item, index) => (
              <article className="education-item" key={item.title}>
                <span>0{index + 1}</span>
                <div>
                  {item.description && <p className="education-description">{item.description}</p>}
                  <h3>{item.title}</h3>
                  <p className="education-institution">{item.institution}{item.period ? ` · ${item.period}` : ""}</p>
                </div>
                <span className="education-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-layout">
            <div className="contact-copy">
              <SectionHeading number="06" title="Contact" kicker="Entrons en contact" light />
              <h2>Une idée,<br /><em>une question ?</em></h2>
              <p>Écrivez-moi, je serai ravie d’échanger avec vous.</p>
              <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<span aria-hidden="true">↗</span></a>
              <a className="contact-phone" href={`tel:${profile.phone}`}>{profile.phone}</a>
              <p className="contact-location">{profile.location}</p>
              <div className="social-links">
                <a href="https://www.linkedin.com/in/israa-benjeddou-758b11367" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
                <a href="https://github.com/israabenjeddou-sudo" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label htmlFor="name">Votre nom</label>
              <input id="name" name="name" autoComplete="name" required maxLength={120} placeholder="Nom et prénom" />
              <label htmlFor="email">Votre adresse e-mail</label>
              <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="nom@exemple.com" />
              <label htmlFor="message">Votre message</label>
              <textarea id="message" name="message" required minLength={10} maxLength={5000} rows={4} placeholder="Comment puis-je vous aider ?" />
              <button className="button button-light" type="submit" disabled={sending}>
                {sending ? "Envoi en cours…" : "Envoyer le message"} <span aria-hidden="true">↗</span>
              </button>
              {feedback && <p className={`form-feedback ${feedback.type}`} role="status">{feedback.text}</p>}
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="wordmark" href="#accueil">BI<span>.</span></a>
        <span>Benjeddou Israa · Portfolio</span>
        <a href="#accueil">Retour en haut ↑</a>
      </footer>
    </>
  );
}

function SectionHeading({ number, title, kicker, light = false }: { number: string; title: string; kicker: string; light?: boolean }) {
  return <div className={`section-heading${light ? " light" : ""}`}>
    <span className="section-number">{number}</span><div><span className="eyebrow">{kicker}</span><h2>{title}</h2></div>
  </div>;
}

export default App;
