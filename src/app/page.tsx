import Link from "next/link";

const sections = [
  {
    number: "01",
    title: "Une intelligence qui vous accompagne",
    text: "AMYREL est conçu pour comprendre votre contexte, vos ambitions et vos priorités. Une intelligence personnelle qui vous aide à réfléchir, à vous organiser et à avancer.",
  },
  {
    number: "02",
    title: "Une mémoire qui évolue avec vous",
    text: "Avec votre autorisation, AMYREL peut retenir les informations utiles à votre accompagnement. Vos préférences, vos projets et vos objectifs restent sous votre contrôle.",
  },
  {
    number: "03",
    title: "Une aide à la décision",
    text: "Explorez différentes possibilités, comparez les scénarios et identifiez les risques. AMYREL apporte une réflexion complémentaire. Vous gardez toujours le dernier mot.",
  },
];

const pillars = [
  ["01", "Comprendre", "Prendre en compte votre contexte, vos besoins et vos ambitions."],
  ["02", "Conseiller", "Analyser les possibilités et vous aider à prendre du recul."],
  ["03", "Préparer", "Structurer vos idées, vos projets et les prochaines étapes."],
  ["04", "Agir", "À terme, réaliser certaines tâches avec vos autorisations."],
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <Link href="#accueil" className="brand">
          <span className="brand-symbol">Λ</span>
          <span>AMYREL</span>
        </Link>

        <nav className="navigation">
          <a href="#vision">Vision</a>
          <a href="#intelligence">Intelligence</a>
          <a href="#morph">Morph</a>
          <a href="#boitier">Le boîtier</a>
        </nav>

        <a href="#contact" className="header-button">Découvrir AMYREL <span>↗</span></a>
      </header>

      <section className="hero" id="accueil">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="eyebrow"><span className="status-dot" /> UNE NOUVELLE VISION DE L'INTELLIGENCE</div>
          <h1>Votre seconde<br /><span>intelligence.</span></h1>
          <p className="hero-description">
            Une intelligence personnelle conçue pour comprendre vos ambitions,
            accompagner vos décisions et augmenter vos capacités.
          </p>
          <div className="hero-actions">
            <a href="#vision" className="primary-button">Explorer AMYREL <span>↗</span></a>
            <a href="#ecosysteme" className="text-button">Découvrir l'écosystème <span>↓</span></a>
          </div>
        </div>

        <div className="cell-stage" aria-label="Représentation de l'intelligence AMYREL">
          <div className="cell-orbit orbit-one" />
          <div className="cell-orbit orbit-two" />
          <div className="cell-core">
            <div className="cell-inner">
              <span>Λ</span>
            </div>
          </div>
          <div className="cell-caption"><span className="status-dot" /> INTELLIGENCE EN ÉVOLUTION</div>
        </div>
        <div className="hero-bottom">
          <span>UNE INTELLIGENCE COMPLÉMENTAIRE</span>
          <span>01 — 06</span>
        </div>
      </section>

      <section className="intro section" id="vision">
        <div className="section-label">01 / NOTRE VISION</div>
        <div className="intro-content">
          <p className="big-statement">
            L'intelligence artificielle ne devrait pas seulement <span>répondre.</span>
            Elle devrait comprendre.
          </p>
          <p className="muted-copy">
            Nous imaginons une nouvelle relation entre l'être humain et la technologie.
            AMYREL ambitionne de devenir une intelligence complémentaire, capable
            d'accompagner chacun dans les différentes dimensions de sa vie.
          </p>
        </div>
      </section>

      <section className="dark-section section" id="intelligence">
        <div className="section-label">02 / L'INTELLIGENCE</div>
        <div className="section-heading">
          <h2>Plus qu'un assistant.<br /><span>Une présence utile.</span></h2>
          <p>Une expérience pensée autour de votre intelligence, et non l'inverse.</p>
        </div>

        <div className="feature-grid">
          {sections.map((item) => (
            <article className="feature-card" key={item.number}>
              <span className="card-number">{item.number}</span>
              <div className="card-line" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="card-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="morph-section section" id="morph">
        <div className="section-label">03 / AMYREL MORPH</div>
        <div className="morph-layout">
          <div>
            <div className="morph-visual">
              <div className="morph-ring ring-a" />
              <div className="morph-ring ring-b" />
              <div className="morph-symbol">Λ</div>
              <span className="morph-orbit-label">MORPH / 001</span>
            </div>
          </div>
          <div className="morph-copy">
            <span className="mini-label">UNE INTERFACE QUI S'ADAPTE</span>
            <h2>Ne plus seulement<br />expliquer. <span>Montrer.</span></h2>
            <p>
              AMYREL Morph est un concept d'interface adaptative.
              Une explication pourrait devenir une représentation visuelle
              interactive pour rendre les informations plus accessibles.
            </p>
            <p>
              Du cerveau humain aux mécanismes complexes, l'information
              pourrait prendre une forme adaptée à ce que vous cherchez à comprendre.
            </p>
            <span className="concept-tag">CONCEPT EN DÉVELOPPEMENT</span>
          </div>
        </div>
      </section>

      <section className="dark-section section" id="ecosysteme">
        <div className="section-label">04 / L'ÉCOSYSTÈME</div>
        <div className="section-heading">
          <h2>Une seule intelligence.<br /><span>Plusieurs façons d'y accéder.</span></h2>
          <p>Un écosystème imaginé pour accompagner votre quotidien.</p>
        </div>

        <div className="ecosystem-grid">
          <article className="ecosystem-card ecosystem-main">
            <span className="mini-label">01 / INTERFACE NUMÉRIQUE</span>
            <div className="device-icon phone-icon"><span /></div>
            <h3>L'application</h3>
            <p>Communiquer avec AMYREL, consulter ses informations et gérer ses préférences.</p>
            <span className="concept-tag">EN DÉVELOPPEMENT</span>
          </article>
          <article className="ecosystem-card">
            <span className="mini-label">02 / OBJET CONNECTÉ</span>
            <div className="boitier-image-container">
              <img src="/amyrel-website/images/amyrel-boitier.webp" alt="Boîtier officiel AMYREL" className="boitier-image" />
            </div>
            <h3>Le boîtier AMYREL</h3>
            <p>Une intelligence personnelle qui prend forme dans un dispositif compact, élégant et connecté.</p>
            <span className="concept-tag">CONCEPT EN DÉVELOPPEMENT</span>
          </article>
          <article className="ecosystem-card">
            <span className="mini-label">03 / IDENTITÉ VISUELLE</span>
            <div className="device-icon cell-icon"><span>Λ</span></div>
            <h3>La cellule</h3>
            <p>Une représentation graphique de l'intelligence, pensée pour évoluer selon son état.</p>
            <span className="concept-tag">CONCEPT VISUEL</span>
          </article>
        </div>
      </section>

      <section className="pillars-section section" id="boitier">
        <div className="section-label">05 / NOTRE APPROCHE</div>
        <div className="section-heading">
          <h2>De la réflexion<br /><span>à la réalisation.</span></h2>
          <p>Une assistance progressive, encadrée par vos choix et vos autorisations.</p>
        </div>
        <div className="pillars-list">
          {pillars.map(([number, title, text]) => (
            <div className="pillar" key={number}>
              <span className="pillar-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="pillar-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      <section className="privacy-section section">
        <div className="privacy-orb">Λ</div>
        <div className="section-label">06 / NOS PRINCIPES</div>
        <h2>Votre intelligence.<br /><span>Votre liberté.</span></h2>
        <p>
          AMYREL doit renforcer vos capacités, jamais vous remplacer.
          La confidentialité, la transparence et le contrôle de vos données
          font partie des principes fondateurs du projet.
        </p>
        <div className="principles">
          <span>Autonomie humaine</span>
          <span>Confidentialité</span>
          <span>Transparence</span>
          <span>Liberté de décision</span>
        </div>
      </section>

      <section className="founder-section section">
        <div className="section-label">À PROPOS DU PROJET</div>
        <div className="founder-content">
          <span className="mini-label">UNE VISION EN CONSTRUCTION</span>
          <h2>Une ambition.<br /><span>Une nouvelle direction.</span></h2>
          <p>
            AMYREL est un projet technologique fondé et développé par
            Dylan Guisiano. Son ambition : construire un écosystème dans lequel
            l'intelligence artificielle devient un véritable soutien au potentiel humain.
          </p>
          <span className="founder-name">DYLAN GUISIANO — FONDATEUR</span>
        </div>
      </section>

      <section className="contact-section section" id="contact">
        <div className="contact-glow" />
        <span className="mini-label">L'AVENIR SE CONSTRUIT MAINTENANT</span>
        <h2>Allez plus loin<br />avec <span>AMYREL.</span></h2>
        <p>Découvrez une autre manière de penser la relation entre l'humain et l'intelligence artificielle.</p>
        <a className="primary-button" href="mailto:contact@amyrel.com">Nous contacter <span>↗</span></a>
        <span className="contact-note">Projet en cours de développement. Certaines fonctionnalités présentées sont des concepts et des ambitions futures.</span>
      </section>

      <footer className="footer">
        <a href="#accueil" className="brand footer-brand"><span className="brand-symbol">Λ</span><span>AMYREL</span></a>
        <span className="footer-slogan">Votre seconde intelligence.</span>
        <span className="footer-copy">© 2026 AMYREL — Dylan Guisiano</span>
        <a href="#accueil" className="back-top">RETOUR EN HAUT ↑</a>
      </footer>
    </main>
  );
}

