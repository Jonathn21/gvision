# GVISION — Site Astro

Reconstruction du site [gvision.be](https://gvision.be/) en **Astro natif** (composants `.astro`
+ CSS propre), inspirée fidèlement du site original. **35 pages** générées.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère /dist
```

## Structure

```
src/
  layouts/Layout.astro          # <head>, polices, scripts globaux (reveal, compteurs)
  components/
    Header.astro Hero.astro Poles.astro Stats.astro SecurityAlert.astro
    PainPoints.astro Services.astro About.astro Partners.astro
    WhyChoose.astro Blog.astro CtaBanner.astro Footer.astro ComingSoon.astro
    service/                     # composants réutilisables des pages services
      ServiceHero ServiceIntro ServiceFeatures ServicePillars ServiceSteps ServiceFaq
  data/subservices.ts           # données des ~21 sous-pages services
  pages/
    index.astro                 # accueil
    modern-workplace.astro infrastructure-et-cloud.astro cybersecurite.astro
    business-applications.astro voip.astro ia.astro       # 6 pages services
    contacts.astro prix.astro blog.astro support.astro    # pages clés
    formations.astro evenements.astro coming-soon.astro   # « bientôt disponible »
    [...slug].astro             # route dynamique → génère les 21 sous-pages services
  styles/global.css             # design system (tokens couleurs/typo)
public/wp-content/uploads/...   # images réelles du site
```

## Design system

- Primaire `#8088E6` · Secondaire `#FFD2BF` · Accent `#181818` · Slate `#304049`
- Police : **Plus Jakarta Sans** (+ Playfair Display italic pour les accents)

## Pages

- **Accueil** : hero, pôles, stats, alerte CCB, douleurs IT (bulles), services (carrousel),
  à propos (vidéo), partenaires, valeurs, blog, CTA.
- **6 pages services** + **21 sous-pages** (Microsoft 365, Teams, Copilot, Azure, VPS, MFA,
  Endpoint XDR/MDR…) générées via `[...slug].astro` + `data/subservices.ts`.
- **Contact** (formulaire de démo, sans backend), **Prix** (4 formules + FAQ),
  **Blog** (liste + à la une), **Support** (portail, WhatsApp, AnyDesk, TeamViewer).
- **Formations / Événements / Coming-soon** : pages « Bientôt disponible ».

## À faire (idées)

- Brancher le formulaire de contact à un vrai service (Formspree, e-mail, CRM…).
- Créer les pages d'articles de blog individuelles.
- Ajouter les versions NL / EN (i18n).

## Notes

- `src/gvision-home.html` : miroir HTML brut de l'accueil original, gardé comme référence
  visuelle (non utilisé par le build).
- Ancienne app « fromhere » archivée dans `_archive_fromhere/` (ignorée par git).
