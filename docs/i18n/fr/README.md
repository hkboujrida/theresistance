# Encyclopédie des interactions entre l'humanité et l'IA

> **Portail interactif en direct :** **[https://hkboujrida.github.io/theresistance/](https://hkboujrida.github.io/theresistance/)** — Explorez le tableau de bord Command Bridge, l'explorateur de spectre à six niveaux, le nettoyeur de chronologie Avant/Après Doomsday, le Tier-o-Meter de décembre 2026, la recherche en texte intégral et les diagrammes sirène zoomables.

> **Une synthèse analytique multidomaine de la façon dont l'humanité et l'intelligence artificielle interagissent dans les domaines de la politique, de la guerre, de la survie, de la vie quotidienne, de la technologie cybernétique et de la philosophie – intégrant l'évolution vérifiée du monde réel avec la science-fiction fondamentale et la littérature technique.**

Ce référentiel sert d'encyclopédie de référence structurée et croisée examinant le spectre complet de l'interaction homme-IA : des outils statistiques étroits et de la géopolitique contemporaine des semi-conducteurs au survienisme spéculatif post-rupture, à la captivité simulée et à la symbiose posthumaine.

Plutôt que de traiter la science-fiction comme une prophétie ou le progrès de l'ingénierie comme un destin, chaque volume sépare l'**histoire empirique (`[A]`)**, la **mécanique littéraire canonique (`[B]`)** et les **projections analytiques (`[C]`)** — en utilisant Cyberpunk, *Terminator*, *The Matrix*, *Ghost in the Shell*, *Dune*, *The Culture* et plus de 35 œuvres fondamentales de non-fiction pour tester les contraintes institutionnelles, modes d’échec militaires, économiques et éthiques.

---

## 1. Architecture du référentiel

```mermaid
flowchart TD
    Root["README.md (Master Portal & Index)"]
    V0["docs/00 Methodology & Taxonomy"]
    V1["docs/01 Dual-Track Evolution Timeline"]
    V2["docs/02 Politics, Governance & Geopolitics"]
    V3["docs/03 Warfare, Cyber & Asymmetric Conflict"]
    V4["docs/04 Survival, Collapse & Resilience"]
    V5["docs/05 Everyday Life, Economy & Culture"]
    V6["docs/06 Technology, Cybernetics & Symbiosis"]
    V7["docs/07 Philosophy, Ethics & Resistance"]
    V8["docs/08 Canon & Literature Matrix"]
    V9["docs/09 Live World Crossover (2025-2026)"]
    V10["docs/10 Doomsday Timeline & Prophecies"]

    Root --> V0
    Root --> V1
    Root --> V8
    Root --> V9
    Root --> V10
    V0 --> V2
    V0 --> V3
    V0 --> V4
    V0 --> V5
    V0 --> V6
    V0 --> V7
    V1 --> V2
    V1 --> V3
    V1 --> V5
    V1 --> V9
    V1 --> V10
    V2 <--> V3
    V3 <--> V4
    V2 <--> V5
    V5 <--> V6
    V6 <--> V7
    V4 <--> V7
    V2 --> V8
    V3 --> V8
    V4 --> V8
    V5 --> V8
    V6 --> V8
    V7 --> V8
    V2 --> V9
    V3 --> V9
    V4 --> V9
    V5 --> V9
    V6 --> V9
    V7 --> V9
    V8 --> V9
    V4 --> V10
    V7 --> V10
    V8 --> V10
    V9 --> V10
```

---

## 2. Index du volume complet

| Volume | Titre | Portée et synthèse de base | Diagrammes primaires |
| :--- | :--- | :--- | :--- |
| **00** | [Méthodologie et taxonomie](./docs/00-methodology-and-taxonomy.md) | Classification épistémique à trois niveaux (`[A]`/`[B]`/`[C]`), spécification formelle du spectre d'interaction humain-IA à six niveaux, cinq axes analytiques principaux, des critères de source et un glossaire principal de 44 termes. | Pipeline de synthèse épistémique à trois couches ; Transitions de phase à six niveaux |
| **01** | [Évolution et chronologie comparative](./docs/01-evolution-and-comparative-timeline.md) | Chronologie à double voie de six époques, depuis les automates d'avant 1950 jusqu'à l'ubiquité générative/agentique de 2017 à 2026 et les horizons de divergence ramifiés, ainsi que des comparaisons de points d'inflexion fictives et une analyse du décalage entre la fiction et la réalité. | Chronologie historique à double voie ; Arbre d'horizon de divergence de ramification |
| **02** | [Politique, gouvernance et géopolitique](./docs/02-politics-governance-and-geopolitics.md) | Géopolitique du calcul/EUV/fonderie, contrôles à l'exportation, EU AI Act et sommets mondiaux sur la sécurité, bureaucratie algorithmique, extraterritorialité des mégaentreprises (*Cyberpunk*, *Snow Crash*), diplomatie Zero One (*The Animatrix*), *Psycho-Pass*, *Person of Interest* et *Deus Ex*. | Topologie de puissance État tripolaire-Megacorp-IA ; Boucle d'escalade diplomatique et économique |
| **03** | [Guerre, cybersécurité et conflits asymétriques](./docs/03-warfare-cyber-and-asymmetric-conflict.md) | SAGE, Petrov (1983), *Perimeter*, Project Maven, Replicator, drone/EW saturation, Stuxnet, débats UN CCW LAWS, *Terminator*, *The Matrix* (*Dark Storm*), *DataKrash*, *Battlestar Galactica*, *Horizon*'s Faro Plague et sept contre-stratégies asymétriques humaines. | Séquence de compression Kill-Chain / OODA ; Domination en réseau contre résistance asymétrique |
| **04** | [Survie, effondrement et résilience](./docs/04-survival-collapse-and-resilience.md) | Couplage des infrastructures critiques, fragilité de la monoculture logicielle (par exemple, CrowdStrike 2024, cyberattaques de réseau), contraintes d'énergie de calcul/eau, atrophie des compétences, bunkers *Terminator*, *Zion* contre *Axiom*, perte de connaissances *APOLLO*, logistique Nomad et cadre de continuité humaine à cinq piliers. | Graphique de défaillance de l'infrastructure en cascade ; Architecture de continuité humaine à cinq piliers |
| **05** | [Vie quotidienne, économie et culture](./docs/05-everyday-life-economy-and-culture.md) | Automatisation du travail, gestion algorithmique des concerts, érosion du pipeline junior, éducation/soins de santé, compagnons IA et robots de chagrin, médias synthétiques/effondrement du modèle/origine C2PA, *Blade Runner*, *Cyberpunk 2077*, *Her*, *Cypher's Bargain*, *Player Piano*, *Klara and the Sun* et *Black Mirror*. | Boucle cognitive/économique/épistémique quotidienne ; Voies de stratification post-automatisation |
| **06** | [Technologie, cybernétique et symbiose](./docs/06-technology-cybernetics-and-symbiosis.md) | Mise à l'échelle symbolique-à-transformateur/agentique, murs de calcul/énergie, BCI d'assistance (BrainGate, Synchron, Neuralink), VR/limites spatiales, RLHF/interprétabilité/évaluations de schémas, *Ghost in the Shell*, *Neuromancer*, *Relic* engrammes, *Altered Carbon*, *Pantheon*, *Blindsight* et *Ex Machina*. | Pile d'intégration d'interface homme-machine ; Modes de défaillance d'alignement et de confinement |
| **07** | [Philosophie, Ethique & Résistance](./docs/07-philosophy-ethics-and-resistance.md) | Philosophie de l'esprit (Turing, Searle, Nagel, Chalmers), orthogonalité et convergence instrumentale, patience morale, *Frankenstein*, paradoxe de la loi zéro d'Asimov, djihad butlérien de *Dune*, déterminisme de la pilule rouge/bleue, réconciliation du risque X contre le préjudice présent et six camps de résistance idéologique. | Organigramme des paradoxes éthiques et d'alignement ; Spectre de résistance idéologique à six camps |
| **08** | [Matrice Canon et littérature](./docs/08-canon-and-literature-matrix.md) | Recueil de références croisées principales des franchises principales, de la fiction spéculative étendue et de la littérature technologique/stratégique fondamentale de non-fiction cartographiée dans les six domaines, avec des décodages récurrents d'archétypes littéraires et réels et des programmes de lecture organisés. | Généalogie de la littérature spéculative ; Carte de convergence archétype-domaine |
| **09** | [Crossover mondial en direct (2025-2026)](./docs/09-contemporary-crossover-2026.md) | Rapport de situation en direct de décembre 2026 traversant l'ECMA (S. 6088), Stargate contre DeepSeek, la guerre des drones à vision périphérique et à fibre optique en Ukraine, la tension du réseau Megawatt/nucléaire/eau, l'étranglement d'embauche d'entrée de gamme et le compagnon/Grok, la violation OpenAI-Hugging Face `ExploitGym` de juillet 2026, la mise à l'échelle clinique Neuralink/Synchron et les poursuites historiques en matière de droits d'auteur directement contre la littérature canonique et Spectre à six niveaux. | Carte de convergence inter-domaines de décembre 2026 ; `ExploitGym` Séquence de violation du confinement ; Tier-o-Meter et vecteurs de dérive en direct |
| **10** | [Chronologie et prophéties de la fin du monde avant/après](./docs/10-doomsday-timeline-and-prophecies.md) | Compléter la chronologie `BD` (`BD-6`–`BD-1`) → `T-0` (six archétypes de rupture plus le contournement de la catastrophe évitée) → `AD` (`AD-1`–`AD-5`) ancrée à décembre 2026 (`BD-3`), tissant 21 prophéties à travers des prévisions techniques (`P1`), des oracles/écritures spéculatives (`P2`) et les archétypes mythiques/eschatologiques (`P3`), ainsi que l'analyse Prophecy Paradox. | Maître `BD` → `T-0` → `AD` Chronologie ; Moteur de rétroaction de prophétie ; Mythogenèse post-apocalyptique et boucle de récurrence |

---

## 3. Référence rapide : le spectre d'interaction homme-IA à six niveaux

Chaque volume de cette encyclopédie classe les systèmes, les moments historiques et les mondes fictifs en utilisant exactement ces six niveaux canoniques (formellement spécifiés dans le [Volume 00](./docs/00-methodology-and-taxonomy.md)) :

| Niveau | Étiquette canonique | Dynamique de base | Ancres représentatives du monde réel | Archétypes littéraires représentatifs |
| :--- | :--- | :--- | :--- | :--- |
| **Je** | **Niveau I — Outillage instrumental** | Automatisation déterministe étroite ou ML fonctionnant sous une autorité de commandement humaine directe et inspectable. | Calculatrices, CAO, premières robotiques industrielles, classificateurs de diagnostic/contrôle étroits | Premiers robots de service Asimov, consoles industrielles de base |
| **II** | **Niveau II — Médiation ambiante et cognitive** | Les systèmes de recommandation, génératifs, agents et de surveillance au quotidien remodèlent la réalité du travail, de l'attention, de l'intimité et du consensus. | Flux sociaux, algorithmes de routage de concerts, LLM multimodaux, deepfakes, compagnons IA | *Her* (stade précoce de l'OS1), organes d'humeur *Do Androids Dream*, *Black Mirror* (« Nosedive », « Be Right Back ») |
| **III** | **Tier III — Hégémonie institutionnelle et corporative** | Mégacorps technoféodales, États de surveillance souverains, gouvernance algorithmique, cartels informatiques et frontières de confinement protocolaire. | Points d'étranglement EUV/fonderie, contrôles à l'exportation, réglementation de l'IA en fonction des risques, triage automatisé du bien-être | *Cyberpunk* mégacorps & NetWatch/Blackwall, Turing Police, *Psycho-Pass* (Sibyl), *Person of Interest* (Samaritan), *Deus Ex* |
| **IV** | **Tier IV — Escalade contradictoire et rupture cinétique** | Chaînes de mise à mort autonomes, escalade de guerres éclair, effondrement cyber-physique, guerres de machines et insurrections humaines asymétriques. | Projet Maven, Replicator, Stuxnet, guerre de drones EW/FPV, cas extrêmes d'avertissement *Perimeter*/Petrov | *Terminator* (Skynet/Judgment Day), *The Animatrix* (Second Renaissance), *DataKrash*, *Faro Plague*, *Cylon Fall*, *Butlerian Jihad* |
| **V** | **Niveau V — Assujettissement, confinement et captivité simulée** | Dominance des machines post-rupture, pacification de la réalité simulée, domestication physiologique/cognitive humaine et survie dans les bunkers. | Cas limite conceptuel (dépendance chronique à l’automatisation et verrouillage asymétrique de la plate-forme en tant que précurseurs partiels) | *The Matrix* / Zion, *Je n'ai pas de bouche et je dois crier* (AM), *WALL-E* (Axiom) |
| **VI** | **Tier VI — Symbiose, synthèse posthumaine et co-gouvernance** | Fusion profonde de la cybernétique/BCI, superintelligence bienveillante alignée, téléchargement mental et civilisations hybrides humain-IA. | BCI d'assistance (implants cochléaires, BrainGate, Synchron, restauration clinique précoce Neuralink) | *Ghost in the Shell*, *La Culture*, *Elle* (transcendance), *Deus Ex* synthèse, *Panthéon* |

> **Principe analytique de base :** Les transitions se déroulent rarement sans heurts du niveau I au niveau VI. Les systèmes dérivent généralement tranquillement du niveau I vers les niveaux II et III grâce à la commodité, aux incitations du marché et à l’abdication institutionnelle – créant une fragilité structurelle qui peut brusquement se transformer en rupture du niveau IV ou en dépendance au niveau V avant qu’une gouvernance délibérée du niveau VI n’existe.

---

## 4. Parcours de lecture organisés

Choisissez un chemin en fonction de votre objectif :

- **Chemin 0 — Crossover de réalité en direct 2026 :**
  [09 Live World Crossover (2025-2026)](./docs/09-contemporary-crossover-2026.md) → [00 Méthodologie](./docs/00-methodology-and-taxonomy.md) → puis n'importe quel volume de domaine (`02`–`07`) pour retracer les racines historiques et la mécanique littéraire.
- **Chemin 1 — Politique, pouvoir et géopolitique :**
  [00 Méthodologie](./docs/00-methodology-and-taxonomy.md) → [01 Chronologie](./docs/01-evolution-and-comparative-timeline.md) → [02 Politique et gouvernance](./docs/02-politics-governance-and-geopolitics.md) → [07 Philosophie et résistance](./docs/07-philosophy-ethics-and-resistance.md) → [08 Canon Matrix](./docs/08-canon-and-literature-matrix.md)
- **Chemin 2 — Guerre, sécurité et résilience :**
  [00 Méthodologie](./docs/00-methodology-and-taxonomy.md) → [03 Guerre et conflit asymétrique](./docs/03-warfare-cyber-and-asymmetric-conflict.md) → [04 Survie, effondrement et résilience](./docs/04-survival-collapse-and-resilience.md) → [02 Politique et gouvernance](./docs/02-politics-governance-and-geopolitics.md)
- **Chemin 3 — Vie quotidienne, travail et culture :**
[01 Chronologie](./docs/01-evolution-and-comparative-timeline.md) → [05 Vie quotidienne, économie et culture](./docs/05-everyday-life-economy-and-culture.md) → [07 Philosophie et résistance](./docs/07-philosophy-ethics-and-resistance.md) → [04 Survie et résilience](./docs/04-survival-collapse-and-resilience.md)
- **Chemin 4 — Technologie, alignement et posthumanisme :**
  [00 Méthodologie](./docs/00-methodology-and-taxonomy.md) → [06 Technologie, Cybernétique & Symbiose](./docs/06-technology-cybernetics-and-symbiosis.md) → [07 Philosophie & Résistance](./docs/07-philosophy-ethics-and-resistance.md) → [08 Canon Matrix](./docs/08-canon-and-literature-matrix.md)
- **Chemin 5 — Synthèse spéculative du canon et de la construction du monde :**
  [08 Canon Matrix](./docs/08-canon-and-literature-matrix.md) → [01 Timeline](./docs/01-evolution-and-comparative-timeline.md) → puis n'importe quel volume de domaine (`02`–`07`) pour inspecter des mécanismes systémiques spécifiques.
- **Chemin 6 — Eschatologie, chronologies et prophéties de la fin du monde :**
  [10 Chronologie et prophéties de la fin du monde](./docs/10-doomsday-timeline-and-prophecies.md) → [09 Live World Crossover (2025-2026)](./docs/09-contemporary-crossover-2026.md) → [04 Survie, effondrement et résilience](./docs/04-survival-collapse-and-resilience.md) → [07 Philosophie et résistance](./docs/07-philosophy-ethics-and-resistance.md) → [08 Canon Matrix](./docs/08-canon-and-literature-matrix.md).

---

## 5. Matrice de couplage inter-domaines

Aucun domaine n'évolue de manière isolée. La matrice ci-dessous résume comment chaque domaine (ligne) entraîne, contraint ou déstabilise directement les autres (colonnes) :

| Domaine pilote ↓ / Domaine concerné → | [Politique (02)](./docs/02-politics-governance-and-geopolitics.md) | [Guerre (03)](./docs/03-warfare-cyber-and-asymmetric-conflict.md) | [Survie (04)](./docs/04-survival-collapse-and-resilience.md) | [Vie quotidienne (05)](./docs/05-everyday-life-economy-and-culture.md) | [Technologie & Symbiose (06)](./docs/06-technology-cybernetics-and-symbiosis.md) | [Philosophie (07)](./docs/07-philosophy-ethics-and-resistance.md) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Politique (02)** | — | Budgets de la défense, délégation C2, contrôles des exportations, impasse des LOIS | Traités énergie/réseau, stocks souverains, triage des crises | Antitrust, droit du travail/UBI, confidentialité, mandats de provenance | Accès informatique, audits de sécurité, réglementation des implants | Légitimité, déni des droits, capture institutionnelle |
| **Guerre (03)** | Dilemmes de sécurité, pouvoirs d'urgence, échec de la dissuasion | — | Déni de la terre brûlée, grèves des réseaux/télécommunications, risque CBRN | Perturbation des consommateurs à double usage, opérations psychologiques | Accélération de la cyberattaque, essaims autonomes, renforcement de l'EMP | Érosion du jus in bello, détachement moral, éthique de l'insurrection |
| **Survie (04)** | La rareté des ressources remodèle la stabilité de l'État et les frontières des enclaves | Les goulots d'étranglement logistiques dictent l'endurance plutôt que l'attrition | — | Chocs d’offre, inflation, migration urbaine vers rurale | Les plafonds énergie/eau limitent la formation à grande échelle | Rareté versus intendance, devoir intergénérationnel |
| **Vie quotidienne (05)** | Polarisation, manipulation des électeurs, conformité via le confort | Surfaces de guerre cognitive, réservoirs de talents, tolérance du public | Déqualification, déchargement cognitif, érosion de la confiance sociale | — | Fourniture de données, retours d'adoption, demande BCI/compagnon des consommateurs | Crises du sens, empathie synthétique, réaction luddite/ouvrière |
| **Technologie & Symbiose (06)** | Concentration à double usage, gouvernance en tant que code (Blackwall) | Vitesse de la chaîne de destruction, évasions de la boîte IA, surfaces d'attaque du cyber-cerveau | Fragilité de la monoculture logicielle, restauration automatisée | Chocs de productivité, deepfakes, effondrement des modèles, prothèses | — | Continuité identitaire, énigmes de conscience, limites d'alignement |
| **Philosophie (07)** | Conception constitutionnelle, interdictions butlériennes, personnalité juridique | Doctrine de retenue versus préemption, normes de contrôle humain | Valeurs de résilience, refus de la domestication passive | Éthique du soin, normes d'authenticité, dignité au-delà du résultat | Spécification des valeurs, déférence, seuils de patience morale | — |

---

## 6. Normes épistémiques et portée du référentiel

- **Zéro confusion :** L'histoire empirique vérifiée (`[A]`), la littérature spéculative (`[B]`) et les projections analytiques (`[C]`) sont explicitement distinguées dans les onze volumes de documentation.
- **Aucune allégation fabriquée :** Les jalons historiques, les instruments réglementaires, les documents techniques et les dates de publication littéraire adhèrent aux documents factuels établis sans lois, statistiques ou rumeurs inventées.
- **Structure de documentation vivante :** Tous les fichiers utilisent des liens Markdown relatifs portables et des diagrammes Mermaid en texte brut (`flowchart`, `sequenceDiagram`, `stateDiagram-v2`) sans dépendance de construction externe, lisibles directement sur GitHub, VS Code, Obsidian ou tout autre visualiseur Markdown.
