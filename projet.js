(() => {
  /* =====================================================
     CONTENU DES PROJETS
     live : lien du site en ligne ("" = pas de lien)
     repo : lien GitHub du projet ("" = pas de bouton)
     status : "live" (en ligne) ou "wip" (en cours)
     ===================================================== */
  const PROJECTS = [
    {
      slug: 'enroll-baby',
      title: 'Enroll Baby',
      tagline: 'Le dossier numérique du nouveau-né à Brazzaville.',
      status: 'live',
      kind: 'Projet collaboratif · Squad 6 – Genesis · Akieni Academy',
      role: 'Lead Developer & Développeuse full-stack',
      image: 'enrollbaby.jpg',
      live: 'https://enroll-baby.onrender.com',
      repo: '',
      context: "Enroll Baby digitalise le suivi du nouveau-né : les parents enregistrent leur enfant, puis retrouvent au même endroit son dossier, ses échéances administratives, son suivi vaccinal et ses rendez-vous.",
      features: [
        "Enregistrement du nouveau-né et de ses parents",
        "Dossier numérique centralisé",
        "Suivi des échéances administratives avec rappels",
        "Suivi vaccinal et gestion des rendez-vous",
        "Authentification JWT et mécanismes de sécurité"
      ],
      roleDetails: [
        "Encadrement technique de l'équipe de développement et répartition des tâches techniques",
        "Coordination avec les profils Produit et Business Analysis",
        "Conception de la base de données et de la structure backend",
        "Mise en place de la sécurité : Helmet, limitation des tentatives et journalisation des requêtes"
      ],
      metrics: [],
      impact: [
        "Un dossier unique et accessible, qui remplace les démarches dispersées",
        "Des rappels pour ne manquer ni une échéance administrative, ni un vaccin",
        "Des données sensibles protégées par une authentification et des protections dédiées"
      ],
      stack: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'Helmet', 'Render']
    },
    {
      slug: 'detect',
      title: 'Detect',
      tagline: "Repérer automatiquement les anomalies cachées dans vos données.",
      status: 'wip',
      kind: 'Projet en cours · Akieni Academy',
      role: 'Développeuse full-stack',
      image: 'detect.jpg',
      live: '',
      repo: '',
      context: "Detect est un outil web de détection d'anomalies dans les données d'une entreprise. Il aide à repérer les erreurs qui faussent l'activité : doublons, incohérences de dates, données mal saisies.",
      features: [
        "Détection des doublons clients",
        "Détection des doublons de commandes",
        "Repérage des dates de paiement incohérentes"
      ],
      roleDetails: [
        "Rédaction du cahier des charges et du BRD avec un Business Analyst",
        "Conception et développement de l'outil (en cours)"
      ],
      metrics: [],
      impact: [
        "Des données plus fiables pour piloter l'activité",
        "Moins de temps perdu à chercher les erreurs à la main"
      ],
      stack: [] /* À COMPLÉTER quand la stack est définie, ex : ['React', 'Node.js'] */
    },
    {
      slug: 'cashpilot',
      title: 'CashPilot',
      tagline: 'Le SaaS de gestion financière pensé pour les PME.',
      status: 'live',
      kind: 'Projet personnel · Réalisation individuelle',
      role: 'Développeuse full-stack',
      image: 'cashpilot.jpg',
      live: 'https://cashpilot-bj.netlify.app',
      repo: '',
      context: "CashPilot aide les PME à garder la main sur leur trésorerie : suivre les clients, les factures et les paiements, anticiper la trésorerie à venir et relancer automatiquement les impayés.",
      features: [
        "Modules clients, factures et paiements",
        "Trésorerie prévisionnelle",
        "Relances automatisées des impayés",
        "Authentification JWT et gestion des rôles",
        "Isolation des données entre entreprises"
      ],
      roleDetails: [
        "Conception de l'architecture MVC : Modèles, Contrôleurs, Services, Repositories",
        "Conception de la base PostgreSQL sécurisée : schémas, types stricts, contraintes",
        "Développement de l'API REST (Node.js, Express) et de l'interface React",
        "Gestion du dépôt GitHub, pipelines CI/CD et déploiement"
      ],
      metrics: [],
      impact: [
        "Moins d'impayés grâce à des relances automatiques",
        "Une vision claire de la trésorerie à venir",
        "Des données de chaque entreprise strictement séparées",
        "Application testée par des pairs de la formation Akieni Academy"
      ],
      stack: ['React', 'Node.js', 'Express.js', 'PostgreSQL (Neon)', 'JWT', 'CI/CD', 'GitHub', 'Netlify', 'Render']
    },
    {
      slug: 'prix-mboka',
      title: 'Prix Mboka',
      tagline: 'Les prix du marché, signalés et consultés au quotidien.',
      status: 'live',
      kind: 'Projet collaboratif · Akieni Academy',
      role: 'Développeuse full-stack & Repo Admin',
      image: 'prixmboka.jpg',
      live: 'https://prix-mboka.vercel.app',
      repo: '',
      context: "Prix Mboka permet de signaler le prix des produits et de consulter les prix pratiqués, marché par marché, pour mieux acheter au quotidien.",
      features: [
        "Authentification des utilisateurs",
        "Signalement des prix des produits",
        "Filtrage des prix par marché",
        "Rendu SSG, SSR et ISR avec Next.js",
        "Expérience optimisée pour le mobile"
      ],
      roleDetails: [
        "Administration du dépôt Git en tant que Repo Admin",
        "Conception de la base de données",
        "Développement de l'authentification et du signalement des prix",
        "Déploiement et mise en production sur Vercel"
      ],
      metrics: [
        { value: '98 %', label: 'Lighthouse · Performance' },
        { value: '100 %', label: 'Lighthouse · Accessibilité' }
      ],
      impact: [
        "Une information sur les prix partagée par la communauté",
        "Un site rapide et accessible, mesuré avec Lighthouse"
      ],
      stack: ['Next.js', 'React', 'SSG · SSR · ISR', 'Vercel', 'Git & GitHub']
    }
  ];

  /* ===================== RENDU ===================== */
  const ic = (id) => `<svg class="ic"><use href="#${id}"/></svg>`;
  const checks = (arr) => arr.map((t) => `<li>${ic('i-check')}${t}</li>`).join('');

  const slug = new URLSearchParams(location.search).get('p');
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  if (i < 0) { location.replace('index.html#projets'); return; }

  const p = PROJECTS[i];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const isWip = p.status === 'wip';

  document.title = `${p.title} — Dorcasse Moussana`;

  const liveBtn = p.live
    ? `<a href="${p.live}" target="_blank" rel="noopener" class="btn btn-primary">Voir le site ${ic('i-external')}</a>`
    : `<span class="btn btn-outline is-disabled">Bientôt disponible</span>`;
  const repoBtn = p.repo
    ? `<a href="${p.repo}" target="_blank" rel="noopener" class="btn btn-outline">${ic('i-github')} Code source</a>`
    : '';

  const asideLive = p.live
    ? `<a href="${p.live}" target="_blank" rel="noopener" class="btn btn-solid btn-block">Voir le site ${ic('i-external')}</a>`
    : `<span class="btn btn-solid btn-block is-disabled">Bientôt disponible</span>`;
  const asideRepo = p.repo
    ? `<a href="${p.repo}" target="_blank" rel="noopener" class="btn btn-ghost btn-block">${ic('i-github')} Code source</a>`
    : '';

  const metricsHtml = p.metrics.length
    ? `<div class="metrics">${p.metrics.map((m) => `<div class="metric"><strong>${m.value}</strong><span>${m.label}</span></div>`).join('')}</div>`
    : '';

  const stackHtml = p.stack.length
    ? `<ul class="stack-chips">${p.stack.map((s) => `<li>${s}</li>`).join('')}</ul>`
    : `<p class="muted-note">La stack sera précisée à la fin du développement.</p>`;

  document.getElementById('project-root').innerHTML = `
    <section class="p-hero">
      <span class="orb orb-1"></span>
      <span class="orb orb-2"></span>
      <div class="container p-hero-inner">
        <div>
          <a href="index.html#projets" class="back-link fade" style="--d:.05s">${ic('i-back')} Retour aux projets</a>
          <div class="p-badges fade" style="--d:.15s">
            <span class="pill ${isWip ? 'wip' : ''}"><i></i>${isWip ? 'En cours de développement' : 'En ligne'}</span>
            <span class="pill">${p.kind}</span>
          </div>
          <h1 class="p-title fade" style="--d:.25s"><span>${p.title}</span></h1>
          <p class="p-tagline fade" style="--d:.4s">${p.tagline}</p>
          <div class="p-actions fade" style="--d:.55s">${liveBtn}${repoBtn}</div>
        </div>
        <div class="p-cover fade" style="--d:.35s">
          <img src="${p.image}" alt="Aperçu du projet ${p.title}" onerror="this.style.display='none'">
        </div>
      </div>
      <svg class="hero-curve" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 80V76C500 76 1000 70 1440 20V80Z"/>
      </svg>
    </section>

    <section class="p-body">
      <div class="container p-grid">
        <div class="p-main">
          <article class="p-card" data-reveal>
            <h2>${ic('i-target')} Le projet</h2>
            <p>${p.context}</p>
          </article>

          <article class="p-card" data-reveal>
            <h2>${ic('i-list')} Fonctionnalités</h2>
            <ul class="check-list">${checks(p.features)}</ul>
          </article>

          <article class="p-card" data-reveal>
            <h2>${ic('i-user')} Mon rôle</h2>
            <ul class="check-list">${checks(p.roleDetails)}</ul>
          </article>

          <article class="p-card" data-reveal>
            <h2>${ic('i-heart')} Impact</h2>
            ${metricsHtml}
            <ul class="check-list">${checks(p.impact)}</ul>
          </article>
        </div>

        <aside class="p-aside">
          <div class="p-card" data-reveal>
            <h2>${ic('i-list')} En bref</h2>
            <dl class="facts">
              <dt>Statut</dt><dd>${isWip ? 'En cours de développement' : 'En ligne'}</dd>
              <dt>Type</dt><dd>${p.kind}</dd>
              <dt>Mon rôle</dt><dd>${p.role}</dd>
            </dl>
          </div>
          <div class="p-card" data-reveal style="--d:.1s">
            <h2>${ic('i-layers')} Stack technique</h2>
            ${stackHtml}
          </div>
          <div class="aside-links" data-reveal style="--d:.2s">${asideLive}${asideRepo}</div>
        </aside>
      </div>
    </section>

    <section class="p-nav">
      <div class="container p-nav-grid">
        <a href="projet.html?p=${prev.slug}" data-reveal>
          <small>${ic('i-back')} Projet précédent</small>
          <strong>${prev.title}</strong>
        </a>
        <a href="projet.html?p=${next.slug}" class="next" data-reveal style="--d:.1s">
          <small>Projet suivant ${ic('i-arrow')}</small>
          <strong>${next.title}</strong>
        </a>
      </div>
    </section>
  `;
})();