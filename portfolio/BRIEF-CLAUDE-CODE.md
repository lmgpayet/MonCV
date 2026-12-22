# Brief Claude Code : portfolio-CV de Laurence Payet

> À donner tel quel à Claude Code, ouvert à la racine du dépôt `MonCV`.
>
> **Mise à jour :** `portfolio/index.html` a été refait selon ce brief, avec en plus une section « Le labo » (8 projets Vercel), un bloc « Pourquoi moi » et des appels à l'action de recrutement. Ce brief sert désormais de référence pour les prochaines retouches.

## Objectif

Mettre à jour la page `portfolio/index.html` : un portfolio-CV d'une seule page, en HTML/CSS/JS vanilla, sans build.

1. Garder **uniquement** la direction artistique « Éditorial marine ». Supprimer le sélecteur de DA (`.switch`), tout le thème `body[data-da=poudre]` et la lecture de `localStorage`.
2. Remplacer le contenu par les informations à jour ci-dessous. Elles priment sur l'ancien CV (`index.html` à la racine).
3. Ne rien inventer : ni chiffre, ni avis client, ni date. Quand une info manque, laisser un commentaire `<!-- À COMPLÉTER : ... -->` et ne rien afficher.

## Fichiers

| Fichier | Rôle |
|---|---|
| `portfolio/index.html` | La page à modifier (HTML + CSS + JS dans le même fichier) |
| `portfolio/img/avatar.jpg` | Avatar 3D (768×1024), utilisé dans l'accueil, « Qui suis-je » et le contact |
| `portfolio/img/meta-1..3.jpg` | Posts Meta DIMEXOI / Bois d'Orient |
| `portfolio/img/jaya-1..3.jpg` | Visuels produits générés par IA (chaise JAYA) |
| `portfolio/img/mm-*.jpg` | Écrans de l'app Mama Milk |
| `portfolio/img/dimexoi-site.jpg`, `dimexoi-cuisine.jpg` | Captures de dimexoi.fr (accueil et page Cuisine), 1200×750 |
| `portfolio/img/simulateur-cuisine.jpg`, `simulateur-formulaire.jpg` | Captures du simulateur 3D cuisine.dimexoi.fr, 1200×750 |
| `index.html` (racine) | Ancien CV : **ne pas modifier** |

## Direction artistique : Éditorial marine

Inspiration : media kit de « social media manager ». Des cartes blanches posées sur un fond bleu ardoise, des titres condensés en majuscules et une signature manuscrite bordeaux.

### Couleurs

| Rôle | Valeur |
|---|---|
| Fond de page | `linear-gradient(180deg,#46557a,#aab3c7 50%,#46557a)`, `background-attachment: fixed` |
| Cartes | `#ffffff`, `border-radius: 6px` |
| Bleu marine (titres, texte, bordures, blocs de texte) | `#1f2c4d` |
| Texte secondaire | `#4a5368` |
| Fond clair secondaire (pastilles d'outils, barre navigateur) | `#eef0f5` |
| Accent bordeaux (signature, astérisques, ruban) | `#8c1c22` |

### Typographies (Google Fonts)

- **Titres** : `Anton`, en majuscules, interlettrage `-0.01em`, line-height 1. H1 entre 64 et 150px (`clamp`), H2 entre 34 et 56px.
- **Signature manuscrite** : `Mrs Saint Delafield`, en bordeaux, en minuscules, à côté ou à cheval sur un titre (« Payet », « au quotidien », « & outils », « univers », « IA », « j'apporte »).
- **Étiquettes et petits titres** : `Montserrat` 800, en majuscules, 13 à 16px.
- **Texte courant** : `DM Sans` 16 à 17px.

### Signes distinctifs à conserver

- Une navigation blanche arrondie en haut, avec les liens en Montserrat majuscules : nom, Parcours, Mon travail, Étude de cas, Contact.
- Une grille de cartes sur deux colonnes (une seule sous 900px), avec `grid-auto-flow: dense`. L'accueil, « Ce que j'apporte » et le contact prennent toute la largeur. L'étude de cas occupe une colonne haute (`grid-row: span 3`).
- « ••• » en haut à droite de chaque carte, sauf l'accueil.
- Un astérisque bordeaux en étoile (symbole SVG `#burst`) dans un coin de certaines cartes.
- Dans l'accueil, l'avatar dans une arche (`border-radius: 50% 50% 0 0 / 36% 36% 0 0`), avec « LAURENCE » géant et « Payet » en manuscrit bordeaux par-dessus.
- Les blocs de texte bleu marine à côté des visuels dans l'étude de cas, comme dans le modèle.
- Des pastilles de chiffres encadrées d'un trait marine (`.stats`).
- Un diplôme dessiné avec un cadre double et un ruban bordeaux.

## Contenu à jour

### Identité

- **Nom** : Laurence Payet
- **Poste** : Responsable Marketing et Développement
- **Employeur** : DIMEXOI, Groupe ALDAM, à La Réunion
- **Site à mettre en avant** : uniquement **dimexoi.fr**. Retirer le lien raumplus.re de l'accueil.
- **Ancienneté** : 8 ans (2018 → aujourd'hui)
- **Permis B**
- **Contact** (inchangé) : p.laurence140297@gmail.com · 0692 43 01 06 · Piton Saint-Leu, La Réunion

### Marques (toutes au sein du Groupe ALDAM)

**Marques que j'ai accompagnées** (6) :
DIMEXOI · Bois d'Orient · CHR Discount OI · poterie.re · Basalt Invest · Bois Langka

**Missions ponctuelles** (4) :
Cœur d'Acier · Addario Cuisines · Star Literie · Raumplus Réunion

**Aujourd'hui, 95 % de mon travail porte sur DIMEXOI et Bois d'Orient.** L'étude de cas se concentre sur ces deux marques, et elles passent en premier partout où les marques sont listées.

### Chiffres (bloc `.stats`)

- **8 ans** d'expérience
- **10 marques** du groupe accompagnées (6 suivies, 4 en missions ponctuelles)
- **95 %** de mon temps aujourd'hui sur DIMEXOI et Bois d'Orient
- **±30 %** de contribution au chiffre d'affaires via les actions marketing (chiffre confirmé par Laurence). Libellé sous le chiffre : « contribution au CA »

Retirer « 5+ sites & apps » : seul dimexoi.fr est mis en avant désormais.

### Création avec l'IA (périmètre réel)

Contenus · site web · campagnes Meta · campagnes emailing · montage vidéo · **Kokpit**, le SaaS interne (écrire « Kokpit », et non « Cockpit ») · **simulateur 3D de cuisines**, codé en vibe coding

### Formation (de la plus récente à la plus ancienne)

1. 2020 · Master Webmarketing et Social Media, Créalise de La Réunion, en alternance
2. 2018 · Licence Communication, Université de La Réunion
3. 2017 · DUT Gestion des entreprises, IUT de La Réunion, en alternance
4. 2015 · Baccalauréat scientifique, option Sciences de l'ingénieur (SI)

Ajouter une 4ᵉ pastille pour le bac. Ajouter « Permis B » en pastille sous les outils, ou dans le contact.

### Outils (inchangés)

Claude · Claude Code · ChatGPT · Cowork · Zapier · Glide · Canva · Lightroom · CapCut · Meta Business · Google Ads · WooCommerce · Shopify · Brevo · Sellsy · Trello

## Sections, dans l'ordre

1. **Accueil** (pleine largeur)
   - « Bonjour, moi c'est » / LAURENCE / *Payet*
   - Étiquette : « RESPONSABLE MARKETING ET DÉVELOPPEMENT »
   - Accroche : « 8 ans à accompagner les marques du groupe ALDAM, à La Réunion. Aujourd'hui, je me consacre à 95 % à DIMEXOI et Bois d'Orient. Stratégie, contenus, site web et outils IA : je fais le lien entre la direction et le terrain. »
   - Un seul bouton : dimexoi.fr
2. **Qui suis-je ?**
   - Deux paragraphes :
     - « Responsable marketing et développement chez DIMEXOI (Groupe ALDAM) depuis 2018. »
     - « J'ai accompagné six marques du groupe et suis intervenue ponctuellement sur quatre autres. Aujourd'hui, 95 % de mon travail porte sur DIMEXOI et Bois d'Orient. Je décide, priorise et exécute, avec une appétence forte pour le no-code et l'IA. »
   - Le bloc de chiffres.
   - La bande de marques : DIMEXOI et Bois d'Orient en premier et plus grandes, avec la mention « 95 % aujourd'hui ». Puis les 4 autres marques accompagnées en gras, et enfin les 4 marques ponctuelles en plus léger, précédées de « Ponctuellement : ».
3. **Diplômes & outils** : les 4 pastilles de formation, le diplôme dessiné (Master 2020), les outils et le permis B.
4. **Mon travail au quotidien** : 6 tuiles.
   - Stratégie de marque : tuile pleine « DIMEXOI × Bois d'Orient », sous-titre « 95 % de mon travail aujourd'hui »
   - Contenus & social media Meta : `meta-3.jpg`
   - Site web dimexoi.fr : image `dimexoi-site.jpg`
   - Campagnes emailing : tuile pleine marine « Emailing », sous-titre « Brevo »
   - Montage vidéo & création IA : `jaya-2.jpg`
   - Kokpit et simulateur 3D : tuile pleine marine « Kokpit + 3D », sous-titre « SaaS interne et simulateur de cuisines »
5. **Étude de cas · DIMEXOI × Bois d'Orient** (colonne haute)
   - **01 Site web dimexoi.fr** : site vitrine et e-commerce, construit avec Claude Code, optimisé SEO et GEO.
     - Cadre navigateur (barre d'adresse « dimexoi.fr ») avec la capture `img/dimexoi-site.jpg` (page d'accueil). Retirer la mention « Visuel provisoire ».
     - En dessous, une petite capture `img/dimexoi-cuisine.jpg` (page Cuisine), qui fait le lien avec le simulateur.
   - **02 Campagnes Meta** : grille `meta-1..3` + `jaya-1..3`, avec le texte actuel.
   - **03 Campagnes emailing** : bloc texte seul. `<!-- À COMPLÉTER : visuel d'une newsletter, résultat chiffré si Laurence en donne un -->`
   - **04 Kokpit** : « SaaS métier interne de pilotage et de gestion du groupe, construit avec Claude Code et Cowork. »
   - **05 Simulateur 3D de cuisines · cuisine.dimexoi.fr** : bloc texte marine.
     - Texte : « Un simulateur 3D gratuit, conçu en vibe coding. Le client compose sa cuisine en teck (meubles bas, colonnes, îlot), choisit finition, façades, poignées et plan de travail, et repart avec un devis estimatif. Chaque demande de devis devient un prospect qualifié pour le showroom. »
     - Trois puces courtes, reprises du site : Composez · Habillez · Chiffrez.
     - Un cadre navigateur (barre d'adresse « cuisine.dimexoi.fr ») avec `img/simulateur-cuisine.jpg` (vue 3D). En dessous, `img/simulateur-formulaire.jpg` en plus petit, légendé « Proposez-moi une cuisine : le formulaire qui qualifie le projet ».
     - Un bouton « Essayer le simulateur » qui pointe vers https://cuisine.dimexoi.fr/
     - `<!-- À COMPLÉTER : nombre de prospects ou de devis générés, si Laurence le donne -->`
   - **Retirer Mama Milk** de l'étude de cas : il ira dans la section des projets perso (étape suivante).
6. **Mes univers** : une icône dossier par marque accompagnée. Mettre DIMEXOI et Bois d'Orient en tête, avec un dossier plus foncé.
   - DIMEXOI : mobilier
   - Bois d'Orient : bois & déco
   - CHR Discount OI : CHR & pro
   - poterie.re : poterie
   - Basalt Invest : mobilier et aménagement pour CHR et locations saisonnières (texte complet en infobulle `title` : « Mobilier et aménagement d'intérieur pour professionnels CHR et locations saisonnières »)
   - Bois Langka : bois
7. **Création IA** : les 3 visuels JAYA, puis une ligne qui liste le périmètre IA (contenus, site web, Meta, emailing, montage vidéo, Kokpit).
8. **Ce que j'apporte** (pleine largeur) : garder les 3 colonnes.
   - Remplacer « Cockpit » et « SaaS et apps internes » par « Kokpit, SaaS interne ».
   - Remplacer « Print, newsletters, PLV » par « Campagnes emailing ».
   - Ajouter « Montage vidéo » dans Création de contenus.
9. **Projets perso** : ne pas créer cette section maintenant. Laisser seulement le commentaire `<!-- À VENIR : Mama Milk, Copa, jeu pour mes neveux -->` juste avant le contact.
10. **Me contacter** (pleine largeur) : inchangé, ajouter « Permis B ».

## Contraintes techniques

- Un seul fichier HTML, sans framework ni build. Polices Google Fonts uniquement.
- Les données répétées (tuiles, dossiers, offres, marques) restent dans des tableaux JS rendus avec `map().join('')`, comme aujourd'hui.
- Mise en page :
  - Responsive, sans défilement horizontal à 360px. Vérifier à 390px et à 1280px.
  - `alt` descriptif sur chaque image.
  - Contraste lisible sur le fond ardoise.
  - Focus visible et zones cliquables d'au moins 44px.
- Animations : uniquement sous `prefers-reduced-motion: no-preference`.
- Ne pas toucher à `index.html` à la racine, ni aux dossiers `video/` et `storyboard/`.

## À ne pas faire

- Inventer des avis clients, des résultats chiffrés, des logos de marques ou des dates.
- Reprendre des noms, photos ou textes des modèles d'inspiration.
- Réintroduire le thème « Bleu poudré ».

## Vérification avant de terminer

1. Ouvrir la page avec Playwright à 390px et à 1280px de large, prendre une capture pleine page de chacune et la regarder.
2. Vérifier l'absence d'erreur dans la console et que `document.documentElement.scrollWidth` égale la largeur de la fenêtre.
3. Chercher « Cockpit », « 7 ans », « raumplus.re » et « Responsable marketing groupe » dans le fichier : il ne doit plus en rester. « Raumplus Réunion » reste autorisé dans les marques ponctuelles.
4. Faire un commit avec un message en français.

## Questions ouvertes pour Laurence

- Un **visuel de newsletter**, pour la partie emailing de l'étude de cas.
- Le **simulateur 3D** : un chiffre de résultat (nombre de devis ou de prospects), si tu en as un.
- Les **projets perso** (Mama Milk, Copa, le jeu pour les neveux) : à récapituler à l'étape suivante.
