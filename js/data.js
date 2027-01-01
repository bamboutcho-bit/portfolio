/* All the content of the site. Every text is a pair: [English, French].
   To add a project, copy one block, give it a new slug, and it appears everywhere. */
const PROJECTS = [
  {
    slug: 'saas-platform', glyph: 'server', c: '#c8321f', c2: '#ffd9a8', kinds: ['ops', 'web', 'ai'], year: '2026',
    name: ['Self-hosted SaaS platform', 'Plateforme SaaS auto-hébergée'], short: ['SaaS platform', 'Plateforme SaaS'],
    status: ['Live', 'En ligne'], role: ['Everything: product, code, server', 'Tout : produit, code, serveur'],
    line: ['A multi-tenant product that runs in production on one old PC, deployed entirely from git.',
      'Un produit multi-utilisateur en production sur un seul vieux PC, entièrement déployé depuis git.'],
    about: ['I wanted to run a real product to professional standards without a cloud bill. The application is Python and Vue, and the server is a second-hand computer running Kubernetes. Git decides what runs on it, so every release can be traced and undone.',
      'Je voulais exploiter un vrai produit avec des méthodes professionnelles, sans facture cloud. L’application est en Python et Vue, et le serveur est un ordinateur d’occasion sous Kubernetes. C’est git qui décide de ce qui tourne : chaque version est traçable et réversible.'],
    nums: [['940', ['automated tests', 'tests automatisés']], ['163', ['merged pull requests', 'pull requests fusionnées']], ['1', ['physical server', 'serveur physique']]],
    built: [
      ['Rolling updates that start the new version before stopping the old one', 'Mises à jour progressives : la nouvelle version démarre avant l’arrêt de l’ancienne'],
      ['A CI pipeline with unit, PostgreSQL and browser tests, secret detection and container vulnerability scans', 'Une CI avec tests unitaires, PostgreSQL et navigateur, détection de secrets et analyse des vulnérabilités des conteneurs'],
      ['Nightly database backups copied off site, with a restore script', 'Des sauvegardes de la base chaque nuit, copiées hors site, avec un script de restauration'],
      ['A front end moved step by step from plain JavaScript to Vue 3 while the product stayed online', 'Une interface migrée pas à pas de JavaScript vers Vue 3, produit en ligne'],
      ['Plans, payments, two-step admin sign-in, encrypted secrets, and data export and deletion for GDPR', 'Abonnements, paiements, double authentification admin, secrets chiffrés, export et suppression des données (RGPD)']],
    flow: [
      ['Pull request', ['Seven checks must pass', 'Sept contrôles obligatoires']],
      ['GitHub Actions', ['Tests, image build, security scan', 'Tests, image, analyse de sécurité']],
      ['Argo CD', ['Keeps the server equal to git', 'Garde le serveur identique à git']],
      ['k3s', ['Starts the new version, then stops the old', 'Démarre la nouvelle version, puis arrête l’ancienne']],
      ['PostgreSQL', ['CloudNativePG, backed up nightly', 'CloudNativePG, sauvegardé chaque nuit']],
      ['Prometheus', ['Watches the server', 'Surveille le serveur']]],
    stack: ['Kubernetes', 'Helm', 'Argo CD', 'Docker', 'GitHub Actions', 'Python', 'FastAPI', 'Vue', 'PostgreSQL', 'Prometheus', 'Playwright', 'Linux'],
    note: ['The product is commercial and its code is private. I can walk you through the infrastructure in a call.', 'Le produit est commercial et son code est privé. Je peux vous présenter l’infrastructure lors d’un appel.']
  },
  {
    slug: 'hr-crm', glyph: 'people', c: '#0f6f8c', c2: '#bdeaf2', kinds: ['web', 'ops'], year: '2026',
    name: ['HR CRM for a Paris recruitment firm', 'CRM RH pour un cabinet de recrutement parisien'], short: ['HR CRM', 'CRM RH'],
    status: ['Client work, ongoing', 'Mission client en cours'], role: ['Freelance full-stack developer', 'Développeur full stack freelance'],
    line: ['A custom CRM for Talencia Partners, from first contact with a client to the paid invoice.',
      'Un CRM sur mesure pour Talencia Partners, du premier contact client à la facture payée.'],
    about: ['Talencia Partners needed one tool shaped around how a recruitment firm works. I design, build and maintain it remotely from Morocco. The part described here is client management and billing, which follows French invoicing practice.',
      'Talencia Partners avait besoin d’un outil pensé pour le métier du recrutement. Je le conçois, le développe et le maintiens à distance depuis le Maroc. La partie décrite ici concerne la gestion des clients et la facturation, selon les usages français.'],
    built: [
      ['Quotes with fees worked out from salary, a flat price or a daily rate', 'Des devis avec honoraires calculés sur salaire, au forfait ou au TJM'],
      ['Deposit and balance invoices linked to their quote, with gap-free yearly numbering', 'Des factures d’acompte et de solde liées au devis, à numérotation annuelle continue'],
      ['PDF documents generated on the server and sent by email', 'Des PDF générés côté serveur et envoyés par e-mail'],
      ['GDPR anonymisation of client records', 'L’anonymisation RGPD des fiches clients'],
      ['Percentages frozen on each invoice, so changing the settings never rewrites the past', 'Des pourcentages figés sur chaque facture : changer les réglages ne modifie jamais le passé']],
    flow: [
      ['Client', ['Company and contact details', 'Société et contact']],
      ['Quote', ['Fees and schedule', 'Honoraires et échéancier'], 'Devis'],
      ['Deposit', ['First invoice', 'Première facture'], 'Acompte'],
      ['Balance', ['Issued when the hire is made', 'Émise à l’embauche'], 'Solde'],
      ['PDF + email', ['Sent from the app', 'Envoyés depuis l’application'], 'PDF + e-mail']],
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'MySQL', 'Flyway', 'Tailwind CSS', 'Docker', 'Nginx'],
    note: ['This is a client’s internal tool, so there are no screenshots here.', 'C’est l’outil interne d’un client : il n’y a donc pas de captures d’écran ici.']
  },
  {
    slug: 'vibestream', glyph: 'vinyl', c: '#4b1f5c', c2: '#f3b6d6', kinds: ['web'], year: '2026',
    name: ['VibeStream, a social music platform', 'VibeStream, plateforme musicale sociale'], short: ['VibeStream', 'VibeStream'],
    status: ['In development', 'En développement'], role: ['Architecture and full-stack development', 'Architecture et développement full stack'],
    line: ['Audio streaming, live rooms, posts and instant messaging in one product.', 'Streaming audio, salons en direct, publications et messagerie instantanée réunis dans un seul produit.'],
    about: ['VibeStream joins a music library with a social network. I chose a modular monolith: twelve clearly separated modules in one deployable application, which keeps the system simple to run while it grows.',
      'VibeStream associe une bibliothèque musicale à un réseau social. J’ai choisi un monolithe modulaire : douze modules bien séparés dans une seule application, simple à exploiter pendant qu’elle grandit.'],
    nums: [['12', ['backend modules', 'modules backend']], ['134', ['API endpoints', 'points d’API']], ['5', ['user roles', 'rôles utilisateur']]],
    built: [
      ['Sign-in with RS256 tokens and roles for listeners, artists, managers, moderators and admins', 'Connexion par jetons RS256 et rôles : auditeur, artiste, manager, modérateur, admin'],
      ['Real-time chat and presence over WebSocket', 'Messagerie et présence en temps réel par WebSocket'],
      ['Live audio and video rooms with LiveKit', 'Salons audio et vidéo en direct avec LiveKit'],
      ['An artist dashboard with royalties, subscriptions and payouts', 'Un espace artiste avec royalties, abonnements et versements'],
      ['Moderation tools, an audit log and rate limiting', 'Des outils de modération, un journal d’audit et une limitation de débit']],
    flow: [['Angular', ['Player, feed, chat', 'Lecteur, fil, messagerie']], ['Spring Boot', ['Twelve modules', 'Douze modules']], ['RabbitMQ', ['Background work', 'Traitements différés']], ['MongoDB + Redis', ['Data and cache', 'Données et cache']], ['MinIO + LiveKit', ['Audio files and live rooms', 'Fichiers audio et direct']]],
    stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'MongoDB', 'Redis', 'RabbitMQ', 'WebSocket', 'LiveKit', 'Docker'],
    imgs: [['vibestream.jpg', ['The landing page and its vinyl record', 'La page d’accueil et son vinyle']]]
  },
  {
    slug: 'security-console', glyph: 'hex', on: '#1d1303', c: '#eda41c', c2: '#2a1c05', kinds: ['sec', 'ai'], year: '2026',
    name: ['Security research console', 'Console de recherche en sécurité'], short: ['Security console', 'Console sécurité'],
    status: ['Working, private', 'Fonctionnel, privé'], role: ['Design and development', 'Conception et développement'],
    line: ['A control room for authorised bug bounty research, where the rules of each programme are enforced in code.', 'Une salle de contrôle pour la recherche de failles autorisée, où les règles de chaque programme sont appliquées par le code.'],
    about: ['Security research needs order: what may be tested, what was tried, what was proven. This console stores programme rules, ranks where to look, runs read-only AI code reviews and tracks each finding from first idea to report. Everything on screen comes from a recorded event.',
      'La recherche en sécurité demande de l’ordre : ce qui peut être testé, ce qui a été essayé, ce qui est prouvé. Cette console enregistre les règles des programmes, classe les pistes, lance des revues de code IA en lecture seule et suit chaque résultat jusqu’au rapport. Tout ce qui s’affiche vient d’un événement enregistré.'],
    nums: [['23', ['event types', 'types d’événements']], ['7', ['work areas', 'domaines de travail']]],
    built: [
      ['Scope rules checked by the backend, where a “no” always wins', 'Un périmètre vérifié par le backend, où un « non » l’emporte toujours'],
      ['A live event stream that reconnects and resumes where it stopped', 'Un flux d’événements en direct qui se reconnecte et reprend où il s’était arrêté'],
      ['A timeline that replays past sessions without running them again', 'Une chronologie qui rejoue les sessions passées sans les relancer'],
      ['A separate verification job that confirms or refutes each candidate finding', 'Une vérification séparée qui confirme ou réfute chaque piste'],
      ['Sensitive values removed before an event is stored', 'Les valeurs sensibles retirées avant l’enregistrement d’un événement']],
    flow: [['Rules', ['Programme scope and policy', 'Périmètre et politique'], 'Règles'], ['Worker', ['One durable job queue', 'Une file de tâches durable']], ['Review', ['Isolated, read-only AI agents', 'Agents IA isolés, en lecture seule'], 'Revue'], ['Verify', ['Confirmed or refuted', 'Confirmé ou réfuté'], 'Vérification'], ['Live view', ['Events streamed to React', 'Événements envoyés à React'], 'Vue en direct']],
    stack: ['Python', 'FastAPI', 'SQLite', 'React', 'TypeScript', 'Vite', 'Playwright', 'Linux'],
    note: ['Findings and programme names are confidential and never shown.', 'Les résultats et les noms des programmes sont confidentiels et ne sont jamais montrés.']
  },
  {
    slug: 'video-streaming', glyph: 'play', c: '#1c2230', c2: '#ff8a5c', kinds: ['web', 'ops'], year: '',
    name: ['Event-driven video streaming', 'Streaming vidéo événementiel'], short: ['Video streaming', 'Streaming vidéo'],
    status: ['Personal project', 'Projet personnel'], role: ['Architecture and development', 'Architecture et développement'],
    line: ['A film streaming application whose services talk through events.', 'Une application de streaming de films dont les services communiquent par événements.'],
    about: ['The application is split into services written in Python and TypeScript. They exchange events instead of calling each other directly, so one service can slow down or restart without stopping the others. Sign-in is handled once, in Keycloak, for all of them.',
      'L’application est découpée en services écrits en Python et en TypeScript. Ils échangent des événements au lieu de s’appeler directement : un service peut ralentir ou redémarrer sans arrêter les autres. La connexion est gérée une seule fois, dans Keycloak.'],
    built: [
      ['Services in Django and Node.js that stay independent of each other', 'Des services Django et Node.js indépendants les uns des autres'],
      ['Event exchange with Kafka and RabbitMQ', 'Échange d’événements avec Kafka et RabbitMQ'],
      ['Central sign-in with Keycloak', 'Authentification centralisée avec Keycloak']],
    flow: [['Keycloak', ['One sign-in for all services', 'Une connexion pour tous']], ['Django', ['Python services', 'Services Python']], ['Kafka + RabbitMQ', ['Events between services', 'Événements entre services']], ['Node.js', ['TypeScript services', 'Services TypeScript']]],
    stack: ['Python', 'Django', 'Node.js', 'TypeScript', 'Kafka', 'RabbitMQ', 'Keycloak']
  },
  {
    slug: 'surf-club', glyph: 'wave', c: '#0a7773', c2: '#fff0c9', kinds: ['web'], year: '2026',
    name: ['Rabat Surf Club website', 'Site du Rabat Surf Club'], short: ['Surf club', 'Surf club'],
    status: ['Live', 'En ligne'], role: ['Design and development', 'Conception et développement'],
    line: ['A surf school site in 13 languages, with today’s waves on the page.', 'Le site d’une école de surf en 13 langues, avec les vagues du jour.'],
    about: ['Visitors want to know three things: what a lesson costs, what the sea is doing, and how to book. The site answers all three, in the visitor’s own language, and booking opens a WhatsApp conversation with the club.',
      'Les visiteurs veulent savoir trois choses : le prix d’un cours, l’état de la mer et comment réserver. Le site y répond dans leur langue, et la réservation ouvre une conversation WhatsApp avec le club.'],
    nums: [['13', ['languages', 'langues']]],
    built: [
      ['Live wave and weather forecast from Open-Meteo', 'Prévisions de vagues et météo en direct via Open-Meteo'],
      ['Full right-to-left layout for Arabic', 'Mise en page complète de droite à gauche pour l’arabe'],
      ['The national surf federation’s calendar, read and cached every day', 'Le calendrier de la fédération nationale, lu et mis en cache chaque jour'],
      ['An admin area protected by a server-side session', 'Un espace admin protégé par une session côté serveur']],
    flow: [['Open-Meteo', ['Waves and wind', 'Vagues et vent']], ['TanStack Start', ['Pages and server functions', 'Pages et fonctions serveur']], ['GitHub Actions', ['Build and deployment', 'Construction et déploiement']], ['GitHub Pages', ['Public site', 'Site public']]],
    stack: ['React', 'TypeScript', 'TanStack Start', 'Tailwind CSS', 'GitHub Actions'],
    imgs: [['surf.jpg', ['The home page', 'La page d’accueil']]],
    links: [[['Visit the site', 'Voir le site'], 'https://bamboutcho-bit.github.io/rabat-surf-club/'], [['Read the code', 'Lire le code'], 'https://github.com/bamboutcho-bit/rabat-surf-club']]
  },
  {
    slug: 'manager-game', glyph: 'pad', c: '#b82f63', c2: '#ffe3ee', kinds: ['app'], year: '2026',
    name: ['3D management game for Android', 'Jeu de gestion 3D pour Android'], short: ['3D game', 'Jeu 3D'],
    status: ['Playable demo, private', 'Démo jouable, privée'], role: ['Game design, code and tools', 'Conception, code et outils'],
    line: ['Run a talent agency in an open city: missions, schedules, driving and a rhythm game.', 'Gérez une agence artistique dans une ville ouverte : missions, agenda, conduite et jeu de rythme.'],
    about: ['A third-person adventure where you manage artists’ days. The content lives in data files that are checked at start-up, so a new mission needs no new code. It runs on desktop and on Android with touch controls.',
      'Une aventure à la troisième personne où l’on gère les journées d’artistes. Le contenu se trouve dans des fichiers de données vérifiés au démarrage : une nouvelle mission ne demande aucun code. Le jeu tourne sur ordinateur et sur Android, en tactile.'],
    nums: [['10', ['playable missions', 'missions jouables']], ['6', ['enterable buildings', 'bâtiments visitables']], ['13', ['phone apps in the game', 'applis dans le téléphone du jeu']]],
    built: [
      ['A mission engine with deadlines, optional goals, failure and retry', 'Un moteur de missions avec échéances, objectifs optionnels, échec et reprise'],
      ['Characters with routines, navigation and trust levels', 'Des personnages avec routines, déplacements et niveaux de confiance'],
      ['Day and night, rain, traffic and a drivable van', 'Jour et nuit, pluie, circulation et un van à conduire'],
      ['Saves that recover from a damaged file', 'Des sauvegardes qui résistent à un fichier abîmé'],
      ['Automated play-through tests and frame-time measurements', 'Des tests de parcours automatisés et des mesures de fluidité']],
    flow: [['Blender', ['Characters built by script', 'Personnages créés par script']], ['JSON', ['Missions, dialogue, places', 'Missions, dialogues, lieux']], ['Godot', ['World, AI, interface', 'Monde, IA, interface']], ['SQLite', ['Saves and history', 'Sauvegardes et historique']], ['Android', ['Touch build', 'Version tactile']]],
    stack: ['Godot', 'GDScript', 'Unity', 'Blender', 'SQLite', 'Python', 'Android'],
    imgs: [['game-city.jpg', ['The district at dusk', 'Le quartier au crépuscule']], ['game-cafe.jpg', ['Inside the café', 'L’intérieur du café']]]
  },
  {
    slug: 'trading-lab', glyph: 'candles', c: '#9a6b00', c2: '#ffe9a8', kinds: ['ai', 'ops'], year: '2026',
    name: ['Gold trading research lab', 'Laboratoire de trading sur l’or'], short: ['Trading lab', 'Labo trading'],
    status: ['Running in demo mode', 'En mode démo'], role: ['Research, development, operations', 'Recherche, développement, exploitation'],
    line: ['Strategies must survive an honest backtest before they are allowed anywhere near real money.', 'Une stratégie doit réussir un backtest honnête avant d’approcher l’argent réel.'],
    about: ['The lab tests trading rules on real price history with fees and slippage included, and keeps 40% of the data aside as a final exam. The rules that pass run on a demo account, and every trade goes into one journal that is compared with the backtest.',
      'Le labo teste des règles de trading sur l’historique réel, frais et glissement compris, et garde 40 % des données pour l’examen final. Les règles retenues tournent sur un compte démo, et chaque opération est notée dans un journal comparé au backtest.'],
    built: [
      ['Backtests with fees, slippage and unseen data', 'Des backtests avec frais, glissement et données inédites'],
      ['A MetaTrader 4 robot with a deposit guard and an emergency stop', 'Un robot MetaTrader 4 avec garde-fou de dépôt et arrêt d’urgence'],
      ['Real accounts refused unless the owner unlocks them', 'Les comptes réels refusés sans déverrouillage du propriétaire'],
      ['A Telegram mini app with a live chart, the history and plain-language explanations', 'Une mini-application Telegram avec graphique, historique et explications simples'],
      ['A web portal with Keycloak sign-in and health checks', 'Un portail web avec connexion Keycloak et contrôles de santé']],
    flow: [['Market data', ['Prices and news', 'Prix et actualités'], 'Marché'], ['Python', ['Strategy and backtest', 'Stratégie et backtest']], ['MetaTrader 4', ['Demo execution', 'Exécution en démo']], ['SQLite', ['Trade journal', 'Journal des opérations']], ['Telegram', ['Alerts and dashboard', 'Alertes et tableau de bord']]],
    stack: ['Python', 'FastAPI', 'MQL4', 'SQLite', 'Keycloak', 'Docker', 'Telegram', 'Linux'],
    note: ['This is an engineering project, not financial advice, and it makes no performance claim.', 'C’est un projet d’ingénierie : ni conseil financier, ni promesse de performance.']
  },
  {
    slug: 'order-microservices', glyph: 'nodes', c: '#1d6b3f', c2: '#d4f2c4', kinds: ['web', 'ops'], year: '2025',
    name: ['Order microservices', 'Microservices de commande'], short: ['Microservices', 'Microservices'],
    status: ['Study project', 'Projet d’étude'], role: ['Development', 'Développement'],
    line: ['A small shop backend split into services, built to practise what happens when one of them fails.', 'Un petit backend de boutique découpé en services, pour s’exercer à gérer la panne de l’un d’eux.'],
    about: ['Products, orders, stock and notifications each have their own service behind one gateway. The interesting part is failure: when stock does not answer, a circuit breaker protects the order service instead of letting it hang.',
      'Produits, commandes, stock et notifications ont chacun leur service derrière une passerelle. Le plus intéressant, c’est la panne : quand le stock ne répond pas, un disjoncteur protège le service de commande au lieu de le laisser bloqué.'],
    built: [
      ['Service discovery with Eureka and a secured gateway', 'Découverte de services avec Eureka et passerelle sécurisée'],
      ['Order events published to Kafka and read by the notification service', 'Événements de commande publiés dans Kafka et lus par le service de notification'],
      ['Circuit breakers with Resilience4j', 'Disjoncteurs avec Resilience4j'],
      ['Requests traced across services with Zipkin', 'Requêtes suivies d’un service à l’autre avec Zipkin']],
    flow: [['Gateway', ['One entry point', 'Un point d’entrée'], 'Passerelle'], ['Orders', ['Checks stock first', 'Vérifie le stock'], 'Commandes'], ['Stock', ['Behind a circuit breaker', 'Derrière un disjoncteur']], ['Kafka', ['“Order placed” event', 'Événement « commande passée »']], ['Notification', ['Reads the event', 'Lit l’événement']]],
    stack: ['Java', 'Spring Boot', 'Spring Cloud', 'Kafka', 'Keycloak', 'Prometheus', 'Docker'],
    links: [[['Read the code', 'Lire le code'], 'https://github.com/boutcha0/Microservices-Project']]
  },
  {
    slug: 'it-marketplace', glyph: 'chip', c: '#0f766e', c2: '#ffe08a', kinds: ['web'], year: '2026',
    name: ['Computer parts marketplace', 'Place de marché informatique'], short: ['IT marketplace', 'Marché IT'],
    status: ['Prototype', 'Prototype'], role: ['Design and development', 'Conception et développement'],
    line: ['Parts, phones and repair services for Morocco, in French and in Arabic.', 'Pièces, téléphones et réparations pour le Maroc, en français et en arabe.'],
    about: ['Buyers, sellers and repair technicians share one place. The data model already covers the whole first version: listings with condition and warranty, seller approval, orders, and repair requests with quotes.',
      'Acheteurs, vendeurs et techniciens partagent un même lieu. Le modèle de données couvre déjà toute la première version : annonces avec état et garantie, validation des vendeurs, commandes et demandes de réparation avec devis.'],
    built: [
      ['French and Arabic pages that mirror each other, including reading direction', 'Des pages en français et en arabe qui se répondent, sens de lecture compris'],
      ['Search, categories and product pages', 'Recherche, catégories et fiches produit'],
      ['Four roles: buyer, seller, technician and admin', 'Quatre rôles : acheteur, vendeur, technicien et admin'],
      ['Runs on SQLite locally and is ready to move to PostgreSQL', 'Fonctionne sur SQLite en local, prêt à passer à PostgreSQL']],
    flow: [['Next.js', ['Pages in two languages', 'Pages en deux langues']], ['next-intl', ['Text and direction', 'Textes et direction']], ['Prisma', ['Typed data access', 'Accès typé aux données']], ['SQL', ['Listings, orders, repairs', 'Annonces, commandes, réparations']]],
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'Tailwind CSS', 'PostgreSQL'],
    imgs: [['marketplace-fr.jpg', ['French, left to right (sample data)', 'En français, de gauche à droite (données d’exemple)']], ['marketplace-ar.jpg', ['Arabic, right to left (sample data)', 'En arabe, de droite à gauche (données d’exemple)']]]
  },
  {
    slug: 'video-pipeline', glyph: 'film', c: '#5b3fd1', c2: '#e2dbff', kinds: ['ai'], year: '2026',
    name: ['Video research pipeline', 'Chaîne de recherche vidéo'], short: ['Video pipeline', 'Chaîne vidéo'],
    status: ['In development', 'En développement'], role: ['Architecture and development', 'Architecture et développement'],
    line: ['Turns a topic into a sourced video script, with a person approving before anything moves on.', 'Transforme un sujet en script vidéo sourcé, avec une validation humaine avant la suite.'],
    about: ['The pipeline researches a topic, writes a script with a language model running on my own machine, and flags claims that lack a source. It is made of small stages that remember their inputs, so a crash or an edit repeats only the work that changed.',
      'La chaîne fait les recherches, écrit un script avec un modèle de langage installé sur ma machine et signale les affirmations sans source. Elle est faite de petites étapes qui mémorisent leurs entrées : après un arrêt ou une modification, seul le travail concerné est refait.'],
    nums: [['49', ['automated tests', 'tests automatisés']], ['$0', ['spending limit, enforced', 'budget maximal, appliqué']]],
    built: [
      ['Approvals tied to the exact text, so editing a script asks for approval again', 'Une validation liée au texte exact : modifier le script la redemande'],
      ['Spending checked before each paid call', 'Les dépenses vérifiées avant chaque appel payant'],
      ['Automatic retries, with a clear stop when a person is needed', 'Des reprises automatiques, et un arrêt clair quand une personne est nécessaire'],
      ['Dry-run publishing by default', 'Une publication simulée par défaut']],
    flow: [['Topic', ['From a backlog', 'Depuis une liste'], 'Sujet'], ['Research', ['Wikipedia and AniList', 'Wikipédia et AniList'], 'Recherche'], ['Script', ['Local model with Ollama', 'Modèle local avec Ollama']], ['Approval', ['A person decides', 'Une personne décide'], 'Validation']],
    stack: ['Python', 'Ollama', 'SQLite', 'Linux']
  },
  {
    slug: 'online-shop', glyph: 'bag', c: '#b04a12', c2: '#ffe0c7', kinds: ['web'], year: '2024 – 2025',
    name: ['Online shop with card payment', 'Boutique en ligne avec paiement'], short: ['Online shop', 'Boutique'],
    status: ['Completed', 'Terminé'], role: ['Full-stack development', 'Développement full stack'],
    line: ['A complete purchase path: account, basket, payment, invoice and order history.', 'Un parcours d’achat complet : compte, panier, paiement, facture et historique.'],
    about: ['A Spring Boot API with a React front end, built end to end. It covers the parts a shop cannot get wrong: who is signed in, what was paid, and what the customer receives by email.',
      'Une API Spring Boot et une interface React, réalisées de bout en bout. Le projet couvre ce qu’une boutique ne peut pas rater : qui est connecté, ce qui est payé et ce que le client reçoit par e-mail.'],
    built: [
      ['Token sign-in, with tokens cancelled at sign-out', 'Connexion par jeton, annulé à la déconnexion'],
      ['Card payment with Stripe', 'Paiement par carte avec Stripe'],
      ['Invoices sent by email from templates', 'Factures envoyées par e-mail à partir de modèles'],
      ['Protected pages for checkout and past orders', 'Pages protégées pour le paiement et les commandes']],
    flow: [['React', ['Catalogue and basket', 'Catalogue et panier']], ['Spring Security', ['Token check', 'Contrôle du jeton']], ['Stripe', ['Card payment', 'Paiement par carte']], ['MySQL', ['Orders and addresses', 'Commandes et adresses']], ['Email', ['Invoice', 'Facture'], 'E-mail']],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'React', 'MySQL', 'Stripe', 'Tailwind CSS']
  },
  {
    slug: 'realtime-tasks', glyph: 'check', c: '#1768b3', c2: '#d8ecff', kinds: ['web'], year: '2025',
    name: ['Real-time task manager', 'Gestionnaire de tâches en temps réel'], short: ['Task manager', 'Tâches'],
    status: ['Completed', 'Terminé'], role: ['Full-stack development', 'Développement full stack'],
    line: ['A to-do application used as an exercise in clean architecture.', 'Une application de tâches comme exercice d’architecture propre.'],
    about: ['The features are simple on purpose. The work is in the structure: controllers stay thin, rules live in services, and database access sits behind repositories, so each part can change on its own.',
      'Les fonctions sont volontairement simples. Le travail est dans la structure : des contrôleurs légers, des règles dans les services et un accès aux données derrière des repositories, pour que chaque partie évolue seule.'],
    built: [
      ['Notifications pushed to the browser over WebSocket', 'Des notifications envoyées au navigateur par WebSocket'],
      ['Sign-in with refresh tokens', 'Connexion avec jetons de renouvellement'],
      ['Filters by status and personal statistics', 'Filtres par statut et statistiques personnelles']],
    flow: [['Vue 3', ['Pinia stores', 'Stores Pinia']], ['Laravel', ['Controllers and services', 'Contrôleurs et services']], ['Repository', ['Data access', 'Accès aux données']], ['Pusher', ['Live notifications', 'Notifications en direct']]],
    stack: ['Laravel', 'PHP', 'Vue', 'MySQL', 'PostgreSQL', 'WebSocket'],
    links: [[['Read the code', 'Lire le code'], 'https://github.com/boutcha0/ToDoEX']]
  },
  {
    slug: 'student-videos', glyph: 'book', c: '#a3202f', c2: '#ffe6b0', kinds: ['ai'], year: '2026',
    name: ['Lesson videos for Moroccan students', 'Vidéos de cours pour élèves marocains'], short: ['Lesson videos', 'Vidéos de cours'],
    status: ['Prototype', 'Prototype'], role: ['Design and development', 'Conception et développement'],
    line: ['Short lessons in Darija, mostly drawn by code to keep costs near zero.', 'De courtes leçons en darija, surtout dessinées par du code pour un coût presque nul.'],
    about: ['As a teacher I see students lose time on language before they reach the subject. This pipeline prepares one-minute lessons in everyday Moroccan Arabic and keeps the exact French terms used in exams.',
      'En tant qu’enseignant, je vois des élèves buter sur la langue avant d’atteindre la matière. Cette chaîne prépare des leçons d’une minute en arabe marocain courant, en gardant les termes français exacts des examens.'],
    built: [
      ['A budget check that stops a render before it costs too much', 'Un contrôle du budget qui arrête un rendu avant qu’il ne coûte trop'],
      ['Every video described by a file that is validated first', 'Chaque vidéo décrite par un fichier validé au préalable'],
      ['Formulas and syllabus references checked, then a person approves', 'Formules et références au programme vérifiées, puis validation humaine']],
    flow: [['Topic', ['Checked for demand', 'Demande vérifiée'], 'Sujet'], ['Budget', ['Go or stop', 'Continuer ou arrêter']], ['Script', ['Darija with exam terms', 'Darija et termes d’examen']], ['Render', ['Drawn by code', 'Dessiné par du code'], 'Rendu'], ['Approval', ['A person decides', 'Une personne décide'], 'Validation']],
    stack: ['Python', 'FFmpeg', 'Linux']
  },
  {
    slug: 'pet-shop', glyph: 'paw', c: '#7a4a2b', c2: '#ffdcb8', kinds: ['web', 'app'], year: '',
    name: ['Pet shop and training app', 'Application animalerie et dressage'], short: ['Pet shop app', 'Animalerie'],
    status: ['Personal project', 'Projet personnel'], role: ['Full-stack and mobile development', 'Développement full stack et mobile'],
    line: ['One backend for a shop’s website and its mobile app.', 'Un seul backend pour le site et l’application mobile d’une boutique.'],
    about: ['A management application for a pet shop that also offers training. Customers browse products, book a service and make appointments, on the web or on their phone.',
      'Une application de gestion pour une animalerie qui propose aussi du dressage. Les clients consultent les produits, réservent un service et prennent rendez-vous, sur le web ou sur leur téléphone.'],
    built: [
      ['Appointment booking', 'Prise de rendez-vous'], ['Product catalogue', 'Catalogue de produits'], ['Training service reservations', 'Réservation de services de dressage']],
    flow: [['React', ['Website', 'Site web']], ['React Native', ['Mobile app', 'Application mobile']], ['Spring Boot', ['Shared API', 'API commune']]],
    stack: ['Java', 'Spring Boot', 'React', 'React Native']
  },
  {
    slug: 'commerce-crm', glyph: 'gears', c: '#3a4a9f', c2: '#ffd0d0', kinds: ['web'], year: '',
    name: ['E-commerce CRM and automation', 'CRM e-commerce et automatisation'], short: ['Commerce CRM', 'CRM commerce'],
    status: ['Personal project', 'Projet personnel'], role: ['Development', 'Développement'],
    line: ['Customers, orders and sales in one tool, with the repetitive steps automated.', 'Clients, commandes et ventes dans un même outil, avec les étapes répétitives automatisées.'],
    about: ['Two Laravel projects that belong together: a CRM that follows customers, orders and sales for an online shop, and a platform that automates business workflows.',
      'Deux projets Laravel complémentaires : un CRM qui suit les clients, les commandes et les ventes d’une boutique en ligne, et une plateforme qui automatise des processus métier.'],
    built: [['Customer, order and sales management', 'Gestion des clients, des commandes et des ventes'], ['Automated business workflows', 'Processus métier automatisés']],
    flow: [['Customer', ['One record per person', 'Une fiche par personne'], 'Client'], ['Order', ['Followed to delivery', 'Suivie jusqu’à la livraison'], 'Commande'], ['Workflow', ['Next step automated', 'Étape suivante automatisée'], 'Processus']],
    stack: ['Laravel', 'PHP', 'MySQL']
  }
];

const KINDS = { all: ['All projects', 'Tous les projets'], ops: ['Production and DevOps', 'Production et DevOps'], web: ['Web applications', 'Applications web'], ai: ['AI and automation', 'IA et automatisation'], sec: ['Security', 'Sécurité'], app: ['Mobile and games', 'Mobile et jeux'] };

const JOBS = [
  { when: ['April 2026 – today', 'Avril 2026 – aujourd’hui'], what: ['Freelance full-stack developer', 'Développeur full stack freelance'], where: ['Talencia Partners, Paris (remote)', 'Talencia Partners, Paris (à distance)'],
    text: ['I design and develop a custom HR CRM covering candidates, employees and the recruitment process, and deliver new features continuously.', 'Je conçois et développe un CRM RH sur mesure (candidats, employés, processus de recrutement) et livre de nouvelles fonctions en continu.'], go: 'hr-crm' },
  { when: ['October 2025 – today', 'Octobre 2025 – aujourd’hui'], what: ['Computer science teacher, full time', 'Enseignant en informatique, temps plein'], where: ['IMBT, Rabat', 'IMBT, Rabat'],
    text: ['I teach more than ten modules: Python, Java, object-oriented programming and UML, web development, advanced SQL, cloud and virtualisation, SQL Server, and the basics of AI and cybersecurity. I write the courses and the hands-on projects.', 'J’enseigne plus de dix modules : Python, Java, POO et UML, développement web, SQL avancé, cloud et virtualisation, SQL Server, bases de l’IA et de la cybersécurité. Je crée les cours et les projets pratiques.'] },
  { when: ['2024', '2024'], what: ['Junior full-stack engineer', 'Ingénieur full stack junior'], where: ['Skylark Services (remote)', 'Skylark Services (télétravail)'],
    text: ['I built web applications end to end, with REST APIs in Spring Boot and responsive interfaces in React.', 'J’ai développé des applications web de bout en bout : API REST avec Spring Boot et interfaces React.'] },
  { when: ['2022 – 2024', '2022 – 2024'], what: ['Internships and academic projects', 'Stages et projets académiques'], where: ['DXC Technologies, ModCod, AJZ Dev', 'DXC Technologies, ModCod, AJZ Dev'],
    text: ['A project management application (Spring Boot, Angular), project tracking with Redmine, and leave management with PeopleSoft.', 'Application de gestion de projets (Spring Boot, Angular), suivi de projet avec Redmine et gestion d’absences avec PeopleSoft.'] }
];

const SKILLS = [
  [['DevOps and cloud', 'DevOps et cloud'], ['Kubernetes', 'Helm', 'Argo CD', 'Docker', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Prometheus', 'Linux', 'Azure', ['AWS (basics)', 'AWS (notions)']]],
  [['Backend', 'Backend'], ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'Python', 'FastAPI', 'Flask', 'Django', 'Node.js', 'Laravel', 'GraphQL']],
  [['Frontend and mobile', 'Frontend et mobile'], ['React', 'Angular', 'Next.js', 'Vue', 'React Native', 'TypeScript', 'Tailwind CSS']],
  [['Data and messaging', 'Données et messages'], ['PostgreSQL', 'MySQL', 'Oracle PL/SQL', 'MongoDB', 'Redis', 'Kafka', 'RabbitMQ']],
  [['Quality and security', 'Qualité et sécurité'], ['JUnit', 'Mockito', 'Jest', 'Playwright', 'Keycloak', 'OAuth2 / JWT', 'OWASP', 'SOLID', 'Agile / Scrum']]
];

const UI = {
  nav: [['work', ['Projects', 'Projets']], ['path', ['Experience', 'Parcours']], ['skills', ['Skills', 'Compétences']], ['contact', ['Contact', 'Contact']]],
  skip: ['Skip to content', 'Aller au contenu'],
  intro: ['Software engineer. I build applications and run them in production: Java, Python and React on one side, Kubernetes, CI/CD and GitOps on the other.', 'Ingénieur logiciel. Je développe des applications et je les exploite en production : Java, Python et React d’un côté, Kubernetes, CI/CD et GitOps de l’autre.'],
  open: ['Open to DevOps and full-stack roles, and to freelance projects. Based in Salé, Morocco, and used to working remotely.', 'Ouvert aux postes DevOps et full stack, et aux missions freelance. Basé à Salé, au Maroc, habitué au travail à distance.'],
  see: ['See the projects', 'Voir les projets'], write: ['Write to me', 'M’écrire'], cv: ['Download CV (PDF)', 'Télécharger le CV (PDF)'],
  wall: ['Each star is a project. Pick one to open it.', 'Chaque étoile est un projet. Choisissez-en une pour l’ouvrir.'],
  work: ['Projects', 'Projets'], workText: ['Client work, products and experiments. Each one has its own page, with what I built, how it fits together and a demo you can try.', 'Missions, produits et expériences. Chacun a sa page, avec ce que j’ai construit, comment tout s’assemble et une démo à essayer.'],
  search: ['Search by name, technology or idea', 'Chercher un nom, une technologie, une idée'],
  found: [n => `${n} project${n === 1 ? '' : 's'}`, n => `${n} projet${n > 1 ? 's' : ''}`],
  none: ['No project matches. Try a shorter word, or', 'Aucun projet ne correspond. Essayez un mot plus court, ou'],
  updated: ['Code updated', 'Code mis à jour'],
  full: ['The full version', 'La version complète'], fullText: ['A complete rebuild with its own server and database. The numbers are from its last complete test run.', 'Une reconstruction complète, avec son serveur et sa base de données. Les chiffres viennent de sa dernière série complète de tests.'],
  tests: { unit: ['rule tests', 'tests des règles'], integration: ['tests with real services', 'tests avec de vrais services'], e2e: ['full run-throughs', 'parcours complets'] },
  fullCode: ['Read the full code', 'Lire le code complet'], shot: ['Screen', 'Écran'],
  pulse: [(n, k) => `${n} full version${n === 1 ? '' : 's'} built and tested, ${k} tests passing.`, (n, k) => `${n} version${n > 1 ? 's' : ''} complète${n > 1 ? 's' : ''} construite${n > 1 ? 's' : ''} et testée${n > 1 ? 's' : ''}, ${k} tests réussis.`],
  using: ['Projects using', 'Projets utilisant'], clear: ['Show all', 'Tout afficher'],
  path: ['Experience', 'Parcours'], edu: ['Education', 'Formation'],
  eduItems: [[['2021 – 2024', '2021 – 2024'], ['Engineering degree in computer science applied to business management (MIAGE)', 'Diplôme d’ingénieur MIAGE, Méthodes informatiques appliquées à la gestion des entreprises'], ['EMSI, Rabat', 'EMSI, Rabat']], [['2019 – 2021', '2019 – 2021'], ['Preparatory cycle in computer engineering and networks', 'Cycle préparatoire en ingénierie informatique et réseaux'], ['EMSI, Rabat', 'EMSI, Rabat']]],
  cert: ['Certifications', 'Certifications'], certs: [['DevOps, Cloud and Agile Foundations (IBM)', 'DevOps, Cloud et Fondements Agile (IBM)'], ['Introduction to Cloud Computing', 'Introduction au Cloud Computing'], ['Node.js and Express Backend Development', 'Développement backend Node.js et Express'], ['Advanced React, React Native', 'React avancé, React Native'], ['Machine Learning with Python', 'Machine Learning avec Python']],
  lang: ['Languages', 'Langues'], langs: [[['Arabic', 'Arabe'], ['native', 'langue maternelle']], [['French', 'Français'], ['fluent', 'courant']], [['English', 'Anglais'], ['fluent', 'courant']], [['German', 'Allemand'], ['beginner', 'débutant']]],
  skills: ['Skills', 'Compétences'], skillText: ['Underlined skills open the projects where I used them.', 'Les compétences soulignées ouvrent les projets où je les ai utilisées.'],
  demo: ['Try it', 'Essayer'], demoText: ['A working demo, written from scratch in plain JavaScript with sample data. It runs in your browser and shows the main idea. The technologies listed further down are those of the original project.', 'Une démo fonctionnelle, écrite de zéro en JavaScript avec des données d’exemple. Elle tourne dans votre navigateur et montre l’idée principale. Les technologies listées plus bas sont celles du projet d’origine.'],
  demoOpen: ['Open full screen', 'Ouvrir en plein écran'], demoCode: ['Read the demo’s code', 'Lire le code de la démo'],
  hire: ['What I can do for you', 'Ce que je peux faire pour vous'],
  hires: [[['Build your application', 'Développer votre application'], ['A web application or business tool, from the data model to the interface, maintained after delivery.', 'Une application web ou un outil métier, du modèle de données à l’interface, maintenu après la livraison.'], 'hr-crm'], [['Put it into production', 'La mettre en production'], ['Containers, automated tests and deployments, backups and monitoring, on your server or in the cloud.', 'Conteneurs, tests et déploiements automatisés, sauvegardes et supervision, sur votre serveur ou dans le cloud.'], 'saas-platform'], [['Train your team', 'Former votre équipe'], ['Hands-on teaching in programming, databases, cloud and security, in French, English or Arabic.', 'Des formations pratiques en programmation, bases de données, cloud et sécurité, en français, en anglais ou en arabe.']]],
  example: ['See an example', 'Voir un exemple'],
  contact: ['Tell me what you need built', 'Dites-moi ce que vous voulez construire'], contactText: ['A role, a freelance project or a question: email is the fastest way to reach me.', 'Un poste, une mission ou une question : l’e-mail est le moyen le plus rapide de me joindre.'],
  copy: ['Copy address', 'Copier l’adresse'], copied: ['Address copied', 'Adresse copiée'], copyFail: ['Select the address to copy it', 'Sélectionnez l’adresse pour la copier'],
  back: ['All projects', 'Tous les projets'], what: ['What I built', 'Ce que j’ai construit'], how: ['How it fits together', 'Comment tout s’assemble'], tools: ['Built with', 'Technologies'], role: ['My role', 'Mon rôle'], status: ['Status', 'État'], year: ['Year', 'Année'],
  prev: ['Previous', 'Précédent'], next: ['Next', 'Suivant'], others: ['Go to another project', 'Aller à un autre projet'],
  ask: ['Want something like this?', 'Envie d’un projet de ce genre ?'], switchTo: ['Français', 'English'], top: ['Back to top', 'Haut de page']
};
