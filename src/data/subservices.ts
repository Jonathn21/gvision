export interface SubService {
  slug: string;
  parent: { label: string; href: string };
  eyebrow: string;
  title: string;
  lead: string;
  intro: string[];
  benefits: { title: string; text: string }[];
}

const MW = { label: "Modern Workplace", href: "/modern-workplace/" };
const IC = { label: "Infrastructure & Cloud", href: "/infrastructure-et-cloud/" };
const CS = { label: "Cybersécurité", href: "/cybersecurite/" };

export const subservices: SubService[] = [
  {
    slug: "microsoft-365",
    parent: MW,
    eyebrow: "Modern Workplace",
    title: "Microsoft 365",
    lead: "Une suite de plus de 30 applications cloud pour une collaboration efficace, mobile et protégée.",
    intro: [
      "Microsoft 365 réunit Word, Excel, PowerPoint, Outlook, Teams, SharePoint et OneDrive dans un environnement cloud unifié, accessible partout et depuis n'importe quel appareil.",
      "GVISION vous accompagne dans le déploiement, la migration et la configuration de Microsoft 365, en adaptant les licences et la sécurité à la réalité de votre PME.",
    ],
    benefits: [
      { title: "Collaboration en temps réel", text: "Co-édition des documents, partage sécurisé et communication fluide via Teams." },
      { title: "Accessible partout", text: "Vos outils et vos données disponibles au bureau, en télétravail ou en déplacement." },
      { title: "Sécurité intégrée", text: "Protection des identités, MFA, chiffrement et sauvegarde des données." },
      { title: "Licences optimisées", text: "Le bon plan pour chaque utilisateur, sans surcoût inutile." },
    ],
  },
  {
    slug: "windows-365",
    parent: MW,
    eyebrow: "Modern Workplace",
    title: "Windows 365",
    lead: "Votre poste de travail Windows, dans le cloud, disponible depuis n'importe quel appareil.",
    intro: [
      "Windows 365 diffuse un PC cloud complet (Cloud PC) accessible en streaming : vos applications, vos fichiers et vos paramètres vous suivent partout, en toute sécurité.",
      "Idéal pour le télétravail, les équipes temporaires ou les appareils personnels, GVISION provisionne et gère vos Cloud PC de bout en bout.",
    ],
    benefits: [
      { title: "Un PC partout", text: "Retrouvez votre bureau Windows sur PC, Mac, tablette ou navigateur." },
      { title: "Déploiement rapide", text: "De nouveaux postes opérationnels en quelques minutes." },
      { title: "Données centralisées", text: "Rien n'est stocké localement : sécurité et continuité renforcées." },
      { title: "Coûts maîtrisés", text: "Un abonnement mensuel fixe et prévisible par utilisateur." },
    ],
  },
  {
    slug: "microsoft-sharepoint",
    parent: MW,
    eyebrow: "Modern Workplace",
    title: "Microsoft SharePoint",
    lead: "Collaboration en temps réel et partage sécurisé de vos documents d'entreprise.",
    intro: [
      "SharePoint centralise vos documents, vos processus et votre intranet dans un espace collaboratif structuré, avec gestion fine des droits d'accès.",
      "GVISION conçoit votre architecture SharePoint, migre vos données existantes et forme vos équipes à son utilisation.",
    ],
    benefits: [
      { title: "Intranet d'entreprise", text: "Un portail unique pour vos actualités, documents et ressources." },
      { title: "Gestion documentaire", text: "Versioning, recherche avancée et co-édition simultanée." },
      { title: "Droits d'accès fins", text: "Chaque équipe accède uniquement à ce qui la concerne." },
      { title: "Intégration Microsoft 365", text: "Connecté à Teams, OneDrive et Outlook nativement." },
    ],
  },
  {
    slug: "microsoft-teams",
    parent: MW,
    eyebrow: "Modern Workplace",
    title: "Microsoft Teams",
    lead: "Communication, collaboration et organisation de réunions dans un seul outil.",
    intro: [
      "Teams réunit chat, appels, visioconférence et partage de fichiers dans un hub central pour vos équipes.",
      "GVISION déploie et sécurise Teams, intègre la téléphonie (Teams Phone) et structure vos espaces de travail.",
    ],
    benefits: [
      { title: "Réunions & visio", text: "Visioconférences HD, partage d'écran et enregistrement." },
      { title: "Messagerie d'équipe", text: "Canaux organisés par projet, équipe ou sujet." },
      { title: "Téléphonie intégrée", text: "Passez et recevez vos appels directement dans Teams." },
      { title: "Fichiers partagés", text: "Collaboration sur les documents sans quitter la conversation." },
    ],
  },
  {
    slug: "microsoft-copilot-gvision",
    parent: MW,
    eyebrow: "Modern Workplace",
    title: "Microsoft Copilot",
    lead: "L'intelligence artificielle qui optimise vos tâches quotidiennes.",
    intro: [
      "Copilot intègre l'IA générative dans vos applications Microsoft 365 : rédaction, synthèse de réunions, analyse de données et automatisation.",
      "GVISION vous aide à déployer Copilot, à sécuriser vos données et à former vos équipes pour un ROI réel.",
    ],
    benefits: [
      { title: "Gain de temps", text: "Rédigez, résumez et analysez plus vite au quotidien." },
      { title: "Réunions synthétisées", text: "Comptes-rendus et actions générés automatiquement." },
      { title: "Données protégées", text: "Copilot respecte vos permissions et la confidentialité." },
      { title: "Adoption accompagnée", text: "Formation et bonnes pratiques pour un usage efficace." },
    ],
  },
  {
    slug: "microsoft-entra",
    parent: MW,
    eyebrow: "Modern Workplace",
    title: "Identités et Accès",
    lead: "Gestion des identités et des accès dans le cloud avec Microsoft Entra.",
    intro: [
      "Microsoft Entra (ex-Azure AD) centralise la gestion des identités, l'authentification unique (SSO) et les politiques d'accès conditionnel.",
      "GVISION met en place une gouvernance des identités robuste pour protéger vos comptes et simplifier la connexion de vos utilisateurs.",
    ],
    benefits: [
      { title: "Authentification unique", text: "Un seul identifiant pour toutes vos applications." },
      { title: "Accès conditionnel", text: "Des règles adaptées au contexte, à l'appareil et au risque." },
      { title: "Protection des comptes", text: "Détection des connexions suspectes et MFA." },
      { title: "Provisioning simplifié", text: "Création et suppression des accès automatisées." },
    ],
  },
  {
    slug: "microsoft-intune-mdm",
    parent: MW,
    eyebrow: "Modern Workplace",
    title: "Mobile Device Management (MDM)",
    lead: "Déploiement automatisé et sécurisé de vos appareils via Microsoft Intune.",
    intro: [
      "Microsoft Intune gère et sécurise à distance l'ensemble de votre parc : PC, smartphones et tablettes, où qu'ils soient.",
      "GVISION configure vos stratégies de conformité, le déploiement d'applications et le chiffrement des appareils.",
    ],
    benefits: [
      { title: "Parc unifié", text: "Gérez tous vos appareils depuis une console centrale." },
      { title: "Déploiement zéro-touch", text: "Des appareils prêts à l'emploi dès leur première connexion." },
      { title: "Conformité", text: "Politiques de sécurité appliquées automatiquement." },
      { title: "Effacement à distance", text: "Protégez vos données en cas de perte ou de vol." },
    ],
  },
  {
    slug: "authentification-multifacteur-mfa",
    parent: MW,
    eyebrow: "Modern Workplace",
    title: "Authentification Multifacteur (MFA)",
    lead: "Une couche de protection essentielle contre le vol d'identifiants.",
    intro: [
      "La MFA ajoute une seconde vérification (application, biométrie, clé) à la connexion, bloquant l'immense majorité des attaques par mot de passe.",
      "GVISION déploie la MFA sur l'ensemble de vos services de façon transparente pour vos utilisateurs.",
    ],
    benefits: [
      { title: "99,9 % d'attaques bloquées", text: "La MFA neutralise la plupart des compromissions de comptes." },
      { title: "Expérience fluide", text: "Validation en un geste via l'application Authenticator." },
      { title: "Partout", text: "Protège Microsoft 365, VPN, applications métiers et plus." },
      { title: "Conformité", text: "Répond aux exigences NIS2, RGPD et cyberassurances." },
    ],
  },
  {
    slug: "serveur-prive-virtuel-vps",
    parent: IC,
    eyebrow: "Infrastructure & Cloud",
    title: "Serveurs Privés Virtuels (VPS)",
    lead: "Des serveurs virtuels performants, évolutifs et hébergés en toute sécurité.",
    intro: [
      "Nos VPS offrent la puissance d'un serveur dédié avec la souplesse du cloud : ressources garanties, évolutivité et haute disponibilité.",
      "GVISION dimensionne, déploie et administre vos VPS selon vos besoins applicatifs et votre budget.",
    ],
    benefits: [
      { title: "Ressources dédiées", text: "CPU, RAM et stockage garantis pour vos applications." },
      { title: "Évolutif", text: "Ajustez la puissance à la demande, sans interruption." },
      { title: "Haute disponibilité", text: "Infrastructure redondée et sauvegardes automatiques." },
      { title: "Hébergement sécurisé", text: "Datacenters conformes et données en Europe." },
    ],
  },
  {
    slug: "bureau-virtuel-vdi",
    parent: IC,
    eyebrow: "Infrastructure & Cloud",
    title: "Bureaux Virtuels (VDI)",
    lead: "Des postes de travail virtualisés, accessibles et sécurisés depuis n'importe où.",
    intro: [
      "La VDI centralise les postes de travail dans le cloud : vos collaborateurs accèdent à un environnement standardisé et sécurisé depuis tout appareil.",
      "GVISION conçoit et gère votre infrastructure VDI pour un télétravail sûr et une administration simplifiée.",
    ],
    benefits: [
      { title: "Mobilité totale", text: "Un bureau identique au bureau, à la maison ou en déplacement." },
      { title: "Sécurité des données", text: "Aucune donnée stockée sur les postes locaux." },
      { title: "Administration centralisée", text: "Déploiement et mises à jour en un point unique." },
      { title: "Scalabilité", text: "Ajoutez des postes en quelques clics selon vos besoins." },
    ],
  },
  {
    slug: "microsoft-azure",
    parent: IC,
    eyebrow: "Infrastructure & Cloud",
    title: "Microsoft Azure",
    lead: "Le cloud Microsoft pour héberger, moderniser et faire évoluer votre infrastructure.",
    intro: [
      "Azure vous permet d'héberger serveurs, applications et données dans un cloud fiable, sécurisé et mondialement disponible.",
      "GVISION architecture, migre et optimise vos environnements Azure en maîtrisant les coûts et la sécurité.",
    ],
    benefits: [
      { title: "Migration maîtrisée", text: "Passage au cloud progressif et sans interruption." },
      { title: "Évolutivité", text: "Adaptez vos ressources à votre activité en temps réel." },
      { title: "Sécurité avancée", text: "Protection, sauvegarde et reprise après sinistre intégrées." },
      { title: "Coûts optimisés", text: "Payez uniquement ce que vous consommez." },
    ],
  },
  {
    slug: "pc-hardware",
    parent: IC,
    eyebrow: "Infrastructure & Cloud",
    title: "PC & Hardware",
    lead: "Fourniture, configuration et maintenance de votre matériel informatique.",
    intro: [
      "GVISION sélectionne, configure et déploie le matériel adapté à vos usages : ordinateurs, écrans, périphériques et accessoires.",
      "Nos partenariats (Dell, HP, Lenovo) garantissent un matériel fiable, préconfiguré et prêt à l'emploi.",
    ],
    benefits: [
      { title: "Matériel adapté", text: "Le bon équipement pour chaque poste et chaque métier." },
      { title: "Préconfiguré", text: "Des appareils livrés prêts à l'emploi, sécurisés." },
      { title: "Partenaires premium", text: "Dell, HP, Lenovo : fiabilité et garantie constructeur." },
      { title: "Maintenance", text: "Support matériel et remplacement rapide en cas de panne." },
    ],
  },
  {
    slug: "serveurs-stockages",
    parent: IC,
    eyebrow: "Infrastructure & Cloud",
    title: "Serveurs & Stockages",
    lead: "Des solutions de serveurs et de stockage fiables, performantes et sécurisées.",
    intro: [
      "Que vous ayez besoin d'un serveur local, d'une baie de stockage ou d'une solution hybride, GVISION conçoit l'infrastructure adaptée.",
      "Nous assurons l'installation, la sécurisation et la maintenance de vos serveurs et de vos données critiques.",
    ],
    benefits: [
      { title: "Performance", text: "Des serveurs dimensionnés pour vos applications métiers." },
      { title: "Stockage sécurisé", text: "Redondance, sauvegarde et haute disponibilité." },
      { title: "Solutions hybrides", text: "Le meilleur du local et du cloud, combiné." },
      { title: "Maintenance proactive", text: "Supervision continue de vos équipements." },
    ],
  },
  {
    slug: "reseaux-et-wifi",
    parent: IC,
    eyebrow: "Infrastructure & Cloud",
    title: "Réseaux et Wifi",
    lead: "Des réseaux filaires et Wifi performants, stables et sécurisés.",
    intro: [
      "GVISION conçoit et déploie votre infrastructure réseau : câblage, switches, Wifi professionnel et segmentation sécurisée.",
      "Nous garantissons une connectivité fiable et couvrante, adaptée à vos locaux et à votre nombre d'utilisateurs.",
    ],
    benefits: [
      { title: "Wifi professionnel", text: "Couverture complète et connexion stable partout." },
      { title: "Réseau segmenté", text: "Séparation des flux pour plus de sécurité." },
      { title: "Haute performance", text: "Équipements Aruba, Ubiquiti et Cisco." },
      { title: "Supervision", text: "Monitoring du réseau et intervention rapide." },
    ],
  },
  {
    slug: "firewall-vpn-ztna",
    parent: IC,
    eyebrow: "Infrastructure & Cloud",
    title: "Firewall, VPN & ZTNA",
    lead: "Protégez les accès à votre réseau avec des solutions de sécurité modernes.",
    intro: [
      "Firewall nouvelle génération, VPN sécurisé et ZTNA (Zero Trust Network Access) protègent vos accès internes et distants.",
      "GVISION déploie une sécurité périmétrique et un accès distant conforme au principe du moindre privilège.",
    ],
    benefits: [
      { title: "Firewall nouvelle génération", text: "Filtrage avancé, inspection et prévention des menaces." },
      { title: "Accès distant sécurisé", text: "VPN chiffré pour vos collaborateurs en télétravail." },
      { title: "Zero Trust (ZTNA)", text: "Chaque accès est vérifié, jamais implicitement accordé." },
      { title: "Conformité", text: "Répond aux exigences NIS2 et cyberassurances." },
    ],
  },
  {
    slug: "backup-cloud-local",
    parent: IC,
    eyebrow: "Infrastructure & Cloud",
    title: "Backup Cloud & Local",
    lead: "Des sauvegardes automatisées, chiffrées et testées pour protéger vos données.",
    intro: [
      "GVISION met en place une stratégie de sauvegarde 3-2-1 combinant sauvegardes locales et cloud pour une protection maximale.",
      "Vos données sont sauvegardées automatiquement, chiffrées et restaurables rapidement en cas d'incident.",
    ],
    benefits: [
      { title: "Règle 3-2-1", text: "Plusieurs copies, sur plusieurs supports, hors site." },
      { title: "Automatisé", text: "Sauvegardes planifiées et supervisées, sans oubli." },
      { title: "Chiffré", text: "Vos données protégées au repos et en transit." },
      { title: "Restauration rapide", text: "Reprise en cas de panne, erreur ou ransomware." },
    ],
  },
  {
    slug: "backup-microsoft-365",
    parent: IC,
    eyebrow: "Infrastructure & Cloud",
    title: "Backup Microsoft 365",
    lead: "Microsoft ne sauvegarde pas vos données : nous le faisons pour vous.",
    intro: [
      "Le modèle de responsabilité partagée de Microsoft ne couvre pas la perte de vos données (erreur, suppression, ransomware). Une sauvegarde tierce est indispensable.",
      "GVISION sauvegarde automatiquement vos e-mails, SharePoint, OneDrive et Teams, avec restauration granulaire.",
    ],
    benefits: [
      { title: "Protection complète", text: "Exchange, SharePoint, OneDrive et Teams sauvegardés." },
      { title: "Restauration granulaire", text: "Récupérez un e-mail, un fichier ou une boîte entière." },
      { title: "Rétention illimitée", text: "Conservez vos données aussi longtemps que nécessaire." },
      { title: "Conformité RGPD", text: "Données hébergées en Europe et chiffrées." },
    ],
  },
  {
    slug: "disaster-recovery-plan-drp",
    parent: IC,
    eyebrow: "Infrastructure & Cloud",
    title: "Disaster Recovery Plan (DRP)",
    lead: "Un plan de reprise d'activité pour redémarrer vite après un sinistre.",
    intro: [
      "Le DRP définit les procédures et les moyens pour restaurer votre système d'information après une panne majeure, une cyberattaque ou un sinistre.",
      "GVISION conçoit, teste et maintient votre plan de reprise pour garantir la continuité de votre activité.",
    ],
    benefits: [
      { title: "Continuité d'activité", text: "Redémarrez vos services critiques en un temps maîtrisé." },
      { title: "Objectifs RTO/RPO", text: "Des délais et pertes de données définis et garantis." },
      { title: "Tests réguliers", text: "Un plan validé, pas seulement documenté." },
      { title: "Résilience", text: "Protégez votre entreprise face aux imprévus." },
    ],
  },
  {
    slug: "endpoint-protection-xdr-mdr",
    parent: CS,
    eyebrow: "Cybersécurité",
    title: "Endpoint Protection (XDR / MDR)",
    lead: "Une protection avancée de vos postes et serveurs, supervisée en continu.",
    intro: [
      "Les solutions XDR/MDR détectent, analysent et neutralisent les menaces sur vos appareils grâce à l'IA et à une supervision humaine 24/7.",
      "GVISION déploie et pilote votre protection endpoint pour une réponse rapide face aux cyberattaques.",
    ],
    benefits: [
      { title: "Détection avancée", text: "Analyse comportementale et IA contre les menaces inconnues." },
      { title: "Supervision 24/7", text: "Un SOC qui surveille et réagit en continu." },
      { title: "Réponse rapide", text: "Isolation et remédiation automatiques des incidents." },
      { title: "Visibilité totale", text: "Une vue unifiée sur l'ensemble de votre parc." },
    ],
  },
  {
    slug: "network-detection-and-response-ndr",
    parent: CS,
    eyebrow: "Cybersécurité",
    title: "Network Detection & Response (NDR)",
    lead: "Détectez les menaces qui circulent sur votre réseau, avant qu'elles ne frappent.",
    intro: [
      "Le NDR analyse en continu le trafic réseau pour repérer les comportements suspects et les mouvements latéraux des attaquants.",
      "GVISION met en place une surveillance réseau intelligente, complémentaire de la protection des endpoints.",
    ],
    benefits: [
      { title: "Visibilité réseau", text: "Analyse de tout le trafic, y compris chiffré." },
      { title: "Détection des intrusions", text: "Repérage des mouvements latéraux et exfiltrations." },
      { title: "Alertes contextualisées", text: "Moins de faux positifs, des priorités claires." },
      { title: "Réponse coordonnée", text: "Intégré à votre stratégie XDR/MDR globale." },
    ],
  },
];
