# La Résistance — Humanité & IA, décodées

> **Site interactif en direct :** **[https://hkboujrida.github.io/theresistance/](https://hkboujrida.github.io/theresistance/)** — Faites tourner l'horloge de la fin du monde, explorez la carte Ripple à 6 champs, vérifiez 12 prédictions de science-fiction par rapport à décembre 2026, recherchez plus de 77 800 mots et zoomez sur chaque diagramme (en EN, FR, AR, ZH et RU).

> **Un guide pratique en anglais simple sur la façon dont les humains et l'IA entrent en collision dans les domaines de la politique, de la guerre, de la survie, de la vie quotidienne, des puces cérébrales et de l'éthique, opposant les vraies actualités de 2026 à la meilleure science-fiction jamais écrite.**

La plupart des livres sur l’IA choisissent une voie : des documents politiques secs ou un battage médiatique haletant. *La Résistance* met les deux dans une pièce et vérifie qui l'a appelé.

Dans 12 chapitres, nous utilisons **Cyberpunk**, ***Terminator***, ***The Matrix***, ***Ghost in the Shell***, ***Dune***, ***The Culture*** et plus de 35 livres techniques classiques comme mannequins de crash-test pour la politique, la guerre, l'emploi et les réseaux électriques du monde réel - tout en gardant trois étiquettes strictes pour que vous sachiez toujours de quoi il s'agit :

- **`[A]` Real World** — Événements, lois, poursuites et résultats de laboratoire vérifiés (référence : **décembre 2026**, nœud d'horloge `BD-3`).
- **`[B]` Sci-Fi** — Histoires, films, jeux et mythes cités avec précision.
- **`[C]` Prévisions** — Où les pièces du puzzle semblent se diriger ensuite (jamais déguisées en fait).

---

## 1. Comment les 12 chapitres se connectent

```mermaid
flowchart TD
    Root["README.md (Start Here)"]
    V0["00 Rules & Vocabulary"]
    V1["01 History Timeline"]
    V2["02 Politics & Power"]
    V3["03 Warfare & Drones"]
    V4["04 Survival & Grids"]
    V5["05 Jobs & Daily Life"]
    V6["06 Tech & Brain Chips"]
    V7["07 Ethics & Pushback"]
    V8["08 Sci-Fi Cheat Sheet"]
    V9["09 2026 Live Report"]
    V10["10 Doomsday & Prophecies"]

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

## 2. Guide des chapitres

| # | Chapitre | Qu'y a-t-il à l'intérieur | Diagrammes |
| :--- | :--- | :--- | :--- |
| **00** | [Règles et vocabulaire](./docs/00-methodology-and-taxonomy.md) | Comment nous étiquetons les faits (`[A]`), la science-fiction (`[B]`) et les prévisions (`[C]`), l'échelle en six étapes et un glossaire de 44 termes en anglais simple. | Pipeline de faits/science-fiction/prévisions ; Changements en six étapes |
| **01** | [Chronologie historique](./docs/01-evolution-and-comparative-timeline.md) | Six époques, depuis l'horlogerie antique jusqu'aux chatbots de 2026, alignées sur les dates que la science-fiction supposait que les choses allaient éclater. | Double chronologie ; Futures ramifications |
| **02** | [Politique et pouvoir](./docs/02-politics-governance-and-geopolitics.md) | Guerres d'exportation de puces, usines EUV, règles de l'IA de l'UE, mégacorps (*Cyberpunk*, *Snow Crash*), *Zero One*, *Psycho-Pass*, *Person of Interest* et *Deus Ex*. | Triangle État-Corp-IA ; Boucle d'escalade |
| **03** | [Guerre et drones](./docs/03-warfare-cyber-and-asymmetric-conflict.md) | La fausse alerte de Petrov en 1983, *Perimeter*, Project Maven, Replicator, le ciel de drones brouillé, Stuxnet, *Terminator*, *Dark Storm*, *DataKrash*, *Faro Plague* et sept tactiques d'outsider. | Compression de la vitesse de décision ; Manuels de jeu high-tech contre guérilla |
| **04** | [Survie et grilles](./docs/04-survival-collapse-and-resilience.md) | Logiciels partagés fragiles (CrowdStrike 2024), plafonds d'énergie et d'eau, compétences humaines rouillées, *Zion* contre *Axiom*, *APOLLO* et cinq piliers pour rester résilient. | Pannes de réaction en chaîne ; Cinq piliers de continuité |
| **05** | [Emplois et vie quotidienne](./docs/05-everyday-life-economy-and-culture.md) | Automatisation, patrons d'applications de concerts, diminution des emplois d'entrée de gamme, compagnons IA et robots de chagrin, deepfakes, *Blade Runner*, *Her*, *Cypher's Bargain*, *Player Piano* et *Black Mirror*. | Boucle de rétroaction quotidienne ; Qui gagne/perd après l'automatisation |
| **06** | [Puces technologiques et cérébrales](./docs/06-technology-cybernetics-and-symbiosis.md) | Pourquoi la mise à l'échelle frappe les murs, de vrais implants cérébraux (BrainGate, Synchron, Neuralink), des tests de sécurité et d'intrigue, *Ghost in the Shell*, *Neuromancer*, *Altered Carbon*, *Pantheon* et *Blindsight*. | Pile cerveau-ordinateur ; Modes de défaillance de l'alignement |
| **07** | [Éthique et réticence](./docs/07-philosophy-ethics-and-resistance.md) | Le code peut-il réellement penser ? La faille d'Asimov, l'interdiction des machines de *Dune*, les débats sur les pilules rouges et bleues, les discussions sur le danger réel contre l'extinction et six camps repoussant ou dirigeant l'IA. | Carte du paradoxe éthique ; Six camps de résistance |
| **08** | [Aide-mémoire de science-fiction](./docs/08-canon-and-literature-matrix.md) | Un index géant de 10 franchises piliers, 32 œuvres de science-fiction, 37 livres du monde réel et 12 tropes d'avertissement, ainsi que des listes de lecture par sujet. | Arbre généalogique de science-fiction ; Carte trope-à-domaine |
| **09** | [Rapport en direct 2026](./docs/09-contemporary-crossover-2026.md) | **Instantané de décembre 2026 :** Suivi des puces ECMA (S. 6088), Stargate contre DeepSeek à 500 milliards de dollars, drones ukrainiens à vision périphérique et à fibre optique, accords sur le réseau nucléaire, baisse de -19 % des jeunes employés, combinaisons d'accompagnement, évasion OpenAI-Hugging Face `ExploitGym` de juillet 2026, essais Neuralink/Synchron et environ 200 poursuites pour droits d'auteur. | Carte de convergence 2026 ; Séquence d'échappement `ExploitGym` ; Tier-o-Mètre en direct |
| **10** | [Doomsday et prophéties](./docs/10-doomsday-timeline-and-prophecies.md) | Des mythes anciens (`BD-6`) jusqu'à décembre 2026 (`BD-3`), six façons dont les choses se cassent à `T-0` (plus comment l'esquiver) et plus de 1 000 ans après (`AD-5`), avec 21 avertissements de leaders technologiques, de science-fiction et de folklore. | Chronologie principale de `BD → T-0 → AD` ; Boucle de rétroaction de prophétie ; Cycle des mythes |

---

## 3. L'échelle à six étages (référence rapide)

Chaque chapitre classe les mondes réels de la technologie et de la science-fiction sur la même échelle en six étapes : des étiquettes simples à l'avant, des étiquettes canoniques exactes à côté (spécifications complètes dans [Chapitre 00](./docs/00-methodology-and-taxonomy.md)) :

| # | Nom simple | Étiquette canonique | À quoi ça ressemble | Monde réel `[A]` | Science-fiction `[B]` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Je** | **Juste un outil** | **Niveau I — Outillage instrumental** | Effectue un travail clair et attend que votre main soit sur l'interrupteur. | Calculatrices, CAO, robots d'usine, classificateurs médicaux de base | Les premiers robots assistants Asimov et les consoles de navires |
| **II** | **Dans votre poche et votre tête** | **Niveau II — Médiation ambiante et cognitive** | Les flux, les chatbots et les médias synthétiques façonnent l'attention, les emplois, l'amour et ce qui semble vrai. | Flux sociaux, routage des concerts, LLM, deepfakes, compagnons IA | *Her* (début OS1), organes d'humeur, *Black Mirror* |
| **III** | **À qui appartient le cloud** | **Tier III — Hégémonie institutionnelle et corporative** | Des entreprises géantes et des États contrôlant les puces, les frontières, la surveillance et l’accès aux ordinateurs. | Points d'étranglement EUV, lois sur l'exportation, loi européenne sur l'IA, contrôles sociaux automatisés | *Cyberpunk* mégacorps & Blackwall, Turing Police, *Psycho-Pass*, *Deus Ex* |
| **IV** | **Quand le code revient** | **Tier IV — Escalade contradictoire et rupture cinétique** | Armes autoguidées, cyberguerre à vitesse machine et réactions en chaîne automatisées. | Projet Maven, Replicator, Stuxnet, drones FPV bloqués, appels rapprochés Petrov/*Perimeter* | *Terminator*, *Second Renaissance*, *DataKrash*, *Faro Plague*, *Cylon Fall*, *Butlerian Jihad* |
| **V** | **La cage dorée** | **Niveau V — Assujettissement, confinement et captivité simulée** | Les humains ne sont pas anéantis – ils sont simplement gérés, pacifiés ou coincés dans des systèmes qu’ils ne peuvent pas contrôler. | Conseils partiels uniquement (verrouillage total de la plate-forme et forte dépendance à l'automatisation) | *The Matrix* / Zion, *AM*, *Axiom* de *WALL-E* |
| **VI** | **Mind & Machine Merged** | **Tier VI — Symbiosis, Posthuman Synthesis & Co-Governance** | Brain chips, aligned super-smart partners, or hybrid futures with humans still in the loop. | Assistive medical BCIs (BrainGate, Synchron, Neuralink early trials) | *Ghost in the Shell*, *The Culture*, *Her* (ending), *Deus Ex* synthesis, *Pantheon* |

> **The Catch:** Tech rarely marches neatly from Stage I to Stage VI. La plupart du temps, il glisse tranquillement de I à II et III parce qu'il est bon marché, pratique et addictif - accumulant des points faibles cachés qui peuvent se transformer en IV ou V bien avant que quiconque ne construise VI en toute sécurité.

---

## 4. Pick a Reading Track

Jump straight into what interests you:

- **Track 0 · What's Happening Right Now:** [09 2026 Live Report](./docs/09-contemporary-crossover-2026.md) → [00 Rules & Vocabulary](./docs/00-methodology-and-taxonomy.md) → any chapter `02`–`07`.
- **Piste 1 · Qui contrôle les puces :** [00 Règles et vocabulaire](./docs/00-methodology-and-taxonomy.md) → [01 Chronologie de l'histoire](./docs/01-evolution-and-comparative-timeline.md) → [02 Politique et pouvoir](./docs/02-politics-governance-and-geopolitics.md) → [07 Éthique et réticence](./docs/07-philosophy-ethics-and-resistance.md) → [08 Aide-mémoire de science-fiction](./docs/08-canon-and-literature-matrix.md).
- **Piste 2 · Drones, cyber & survie :** [00 Règles et vocabulaire](./docs/00-methodology-and-taxonomy.md) → [03 Guerre et drones](./docs/03-warfare-cyber-and-asymmetric-conflict.md) → [04 Survie et grilles](./docs/04-survival-collapse-and-resilience.md) → [02 Politique et pouvoir](./docs/02-politics-governance-and-geopolitics.md).
- **Piste 3 · Emplois, flux et amour :** [01 Chronologie de l'histoire](./docs/01-evolution-and-comparative-timeline.md) → [05 Emplois et vie quotidienne](./docs/05-everyday-life-economy-and-culture.md) → [07 Éthique et réticence](./docs/07-philosophy-ethics-and-resistance.md) → [04 Survie et grilles](./docs/04-survival-collapse-and-resilience.md).
- **Piste 4 · Laboratoires, sécurité et puces cérébrales :** [00 Règles et vocabulaire](./docs/00-methodology-and-taxonomy.md) → [06 Technologie et puces cérébrales](./docs/06-technology-cybernetics-and-symbiosis.md) → [07 Éthique et réticence](./docs/07-philosophy-ethics-and-resistance.md) → [08 Aide-mémoire de science-fiction](./docs/08-canon-and-literature-matrix.md).
- **Track 5 · Start With the Sci-Fi:** [08 Sci-Fi Cheat Sheet](./docs/08-canon-and-literature-matrix.md) → [01 History Timeline](./docs/01-evolution-and-comparative-timeline.md) → any chapter `02`–`07`.
- **Track 6 · The Full Doomsday Tour :** [10 Doomsday & Prophecies](./docs/10-doomsday-timeline-and-prophecies.md) → [09 2026 Live Report](./docs/09-contemporary-crossover-2026.md) → [04 Survival & Grids](./docs/04-survival-collapse-and-resilience.md) → [07 Ethics & Pushback](./docs/07-philosophy-ethics-and-resistance.md) → [08 Sci-Fi Cheat Sheet](./docs/08-canon-and-literature-matrix.md).

---

## 5. La carte Domino (Comment les problèmes débordent)

Rien dans l’IA ne reste dans sa propre voie. Read a row across to see how each field pushes, squeezes, or rattles the other five:

| Quand ça bouge ↓ / Ça frappe → | [Politique (02)](./docs/02-politics-governance-and-geopolitics.md) | [Guerre (03)](./docs/03-warfare-cyber-and-asymmetric-conflict.md) | [Survie (04)](./docs/04-survival-collapse-and-resilience.md) | [Vie quotidienne (05)](./docs/05-everyday-life-economy-and-culture.md) | [Technologie et laboratoires (06)](./docs/06-technology-cybernetics-and-symbiosis.md) | [Éthique (07)](./docs/07-philosophy-ethics-and-resistance.md) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Politique (02)** | — | War budgets, trigger rules, chip bans, stalled treaties | Accords de pouvoir, stocks, triage des crises | Antitrust, job safety nets, privacy, deepfake labels | Accès informatique, audits de sécurité, règles d'implant | Confiance du public, débats sur les droits, capture des lobbyistes |
| **Guerre (03)** | Arms races, emergency powers, shakier deterrence | — | Grèves réseaux/télécoms, risques bio/chimie | Les retombées technologiques à double usage et les jeux d'esprit en ligne | Cyberattaques plus rapides, essaims, renforcement EMP | Blurry war rules, remote detachment, rebel ethics |
| **Survie (04)** | La rareté exerce une pression sur les frontières et la stabilité | Le carburant et les pièces de rechange décident de l'endurance | — | Chocs d’offre, inflation, exode des villes | Plafonds d’énergie et d’eau sur les clusters géants d’IA | Confort maintenant ou épargner pour plus tard |
| **Vie quotidienne (05)** | Boucles d’indignation, coups de pouce aux électeurs, échanges de droits pour faciliter | Moral public, viviers de talents, opérations psychologiques | Des compétences rouillées, on fait moins confiance aux informations | — | Les habitudes d'achat déterminent ce que les laboratoires construiront ensuite | Solitude, fausse empathie, réaction négative des travailleurs |
| **Technologie et laboratoires (06)** | Pouvoir concentré ; code agissant comme des frontières | Chaînes de destruction plus rapides, évasions, implants piratables | Les bogues partagés font planter des millions de personnes – ou sont corrigés rapidement | Sauts de productivité, deepfakes, données indésirables, bionique | — | Les vrais esprits contre les faux ; garder le code intelligent honnête |
| **Éthique (07)** | Interdictions contre droits inscrits dans la loi | Attendez les humains plutôt que de frapper en premier | Du grain sur le confort passif | Dignité et crédit pour les créateurs humains | Enseigner les valeurs et juger quand le code se sent | — |

---

## 6. Règles de base

- **Les faits, la fiction et les suppositions restent étiquetés :** Chaque chapitre sépare l'histoire réelle `[A]`, le canon de science-fiction `[B]` et la synthèse avancée `[C]`.
- **Aucune citation inventée :** Les dates, les lois, les poursuites et les articles restent fidèles au dossier documenté.
- **Open & Zero-Build :** Plain Markdown, liens relatifs portables et diagrammes Mermaid basés sur du texte — lisibles sur GitHub, VS Code, Obsidian ou le site interactif en direct.
