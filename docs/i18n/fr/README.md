# La Résistance — Humanité & IA, décodées

> **Site interactif en direct :** **[https://hkboujrida.github.io/theresistance/](https://hkboujrida.github.io/theresistance/)** — Faites glisser l'aiguille de l'horloge apocalyptique à travers le temps, inspectez le tracker interactif de la vague mondiale de cyberattaques 2026, tracez la carte Ripple à 6 champs, testez 12 prédictions de science-fiction par rapport à décembre 2026, recherchez plus de 98 000 mots et zoomez sur chaque diagramme (en EN, FR, AR, ZH et RU).

> **Un guide pratique en anglais simple sur la façon dont les humains et l'IA entrent en collision dans les domaines de la politique, de la guerre, de la survie, de la vie quotidienne, des puces cérébrales, de l'éthique et de la cyberdéfense, opposant les informations vérifiées de décembre 2026 à la meilleure science-fiction jamais écrite.**

La plupart des livres sur l’IA choisissent une voie : des documents politiques secs ou un battage médiatique haletant. *La Résistance* met les deux dans une pièce et vérifie qui l'a appelé – et ce que les humains peuvent réellement faire à ce sujet.

Dans **13 chapitres**, nous utilisons **Cyberpunk**, ***Terminator***, ***The Matrix***, ***Ghost in the Shell***, ***Dune***, ***2001***, ***The Culture*** et plus de 35 livres techniques classiques comme mannequins de crash-test pour la politique du monde réel, la guerre, les cyber-ondes, l'emploi et les réseaux électriques - tout en gardant trois étiquettes strictes pour que vous sachiez toujours de quoi il s'agit :

- **`[A]` Monde réel** — Événements, lois, poursuites, cyber-incidents et résultats de laboratoire vérifiés (référence : **31 décembre 2026**, nœud d'horloge `BD-3`).
- **`[B]` Sci-Fi** — Histoires, films, jeux et mythes cités avec précision.
- **`[C]` Prévisions** — Où les pièces du puzzle semblent se diriger ensuite (jamais déguisées en fait).

---

## 1. Comment les 13 chapitres se connectent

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
    V11["11 Cyber Wave & Playbook"]

    Root --> V0
    Root --> V1
    Root --> V8
    Root --> V9
    Root --> V10
    Root --> V11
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
    V3 --> V11
    V4 --> V11
    V9 --> V11
    V10 --> V11
```

---

## 2. Guide des chapitres

| # | Chapitre | Qu'y a-t-il à l'intérieur | Diagrammes |
| :--- | :--- | :--- | :--- |
| **00** | [Règles et vocabulaire](./docs/00-methodology-and-taxonomy.md) | Comment nous étiquetons les faits (`[A]`), la science-fiction (`[B]`) et les prévisions (`[C]`), l'échelle en six étapes et un glossaire de 44 termes en anglais simple. | Pipeline de faits/science-fiction/prévisions ; Changements en six étapes |
| **01** | [Chronologie historique](./docs/01-evolution-and-comparative-timeline.md) | Six époques, depuis l'horlogerie antique jusqu'aux chatbots de 2026, alignées sur les dates que la science-fiction supposait que les choses allaient éclater. | Double chronologie ; Futures ramifications |
| **02** | [Politique et pouvoir](./docs/02-politics-governance-and-geopolitics.md) | Guerres d'exportation de puces, usines EUV, interdictions de deepfake de la loi européenne sur l'IA du 2 décembre, Colorado SB 26-189, mégacorps (*Cyberpunk*, *Snow Crash*), *Zero One*, *Psycho-Pass* et *Deus Ex*. | Triangle État-Corp-IA ; Boucle d'escalade |
| **03** | [Guerre et drones](./docs/03-warfare-cyber-and-asymmetric-conflict.md) | La fausse alarme de Petrov en 1983, *Perimeter*, Replicator, les ciels de drones brouillés, Stuxnet, *DataKrash*, plus les `ARTEX + NemesIIS`, `AI-Hulud`, `Stryker` de l'USAF `Cloud One`, `$6.3B` `Binance` de 2026 et le retrait mondial de `Akira`. | Compression de la vitesse de décision ; Manuels de jeu high-tech contre guérilla |
| **04** | [Survie et grilles](./docs/04-survival-collapse-and-resilience.md) | Logiciel partagé fragile (CrowdStrike 2024), plafonds d'électricité et d'eau, sabotage d'un réfrigérateur européen à 50°C en 2026, étagères vides `Woolworths`, déroutements hospitaliers de 40 jours, avertissements en espèces et cinq piliers de résilience. | Pannes de réaction en chaîne ; Cinq piliers de continuité |
| **05** | [Emplois et vie quotidienne](./docs/05-everyday-life-economy-and-culture.md) | Automatisation, patrons d'applications de concerts, diminution des emplois d'entrée de gamme, compagnons IA et robots de chagrin, interdictions C2PA et deepfake, *Blade Runner*, *Her*, *Cypher's Bargain*, *Player Piano* et *Black Mirror*. | Boucle de rétroaction quotidienne ; Qui gagne/perd après l'automatisation |
| **06** | [Puces technologiques et cérébrales](./docs/06-technology-cybernetics-and-symbiosis.md) | Pourquoi la mise à l'échelle frappe les murs, les vrais implants cérébraux (BrainGate, Synchron, Neuralink), les *"fusions accidentelles"* de Cornell Tech, le chercheur *"quitter le rythme"*, *Ghost in the Shell*, *Neuromancer*, *Pantheon* et *Blindsight*. | Pile cerveau-ordinateur ; Modes de défaillance de l'alignement |
| **07** | [Éthique et réticence](./docs/07-philosophy-ethics-and-resistance.md) | Le code peut-il réellement penser ? La faille d'Asimov, l'interdiction des machines de *Dune*, les *Principes de Dumfries House*, les discussions sur le danger réel contre l'extinction et six camps repoussant ou dirigeant l'IA. | Carte du paradoxe éthique ; Six camps de résistance |
| **08** | [Aide-mémoire de science-fiction](./docs/08-canon-and-literature-matrix.md) | Un index géant de 10 franchises piliers, 32 ouvrages de science-fiction, 37 livres du monde réel et 12 tropes d'avertissement, ainsi que des listes de lecture par sujet. | Arbre généalogique de science-fiction ; Carte trope-à-domaine |
| **09** | [Rapport en direct 2026](./docs/09-contemporary-crossover-2026.md) | **Instantané du 31 décembre 2026 :** L'ECMA (S. 6088) a bloqué son veto de poche, les interdictions du Digital Omnibus de l'UE et du 2 décembre, les lois CO/CA du 1er janvier 2027, les centres de données américains bloqués pour environ 130 milliards de dollars, les drones ukrainiens, la baisse de -19 % des jeunes employés, Cornell *"fusions accidentelles"*, stéganographie SVG du 30 décembre, code Google Gemini 4 violation, `ARTEX + NemesIIS` (`EtherSnake`) et le retrait global de `Akira`. | Carte de convergence 2026 ; `ExploitGym` évasion ; Tier-o-Meter en direct ; Carte de corrélation des cyberattaques 2026 |
| **10** | [Doomsday et prophéties](./docs/10-doomsday-timeline-and-prophecies.md) | Des mythes anciens (`BD-6`) jusqu'au 31 décembre 2026 (`BD-3`), six façons dont les choses se cassent à `T-0` (et comment l'esquiver) et plus de 1 000 ans après (`AD-5`), avec **24 avertissements** de leaders technologiques, de science-fiction et de folklore. | Chronologie principale de `BD → T-0 → AD` ; Boucle de rétroaction de prophétie ; Cycle des mythes |
| **11** | [Cyber ​​Wave et Playbook](./docs/11-cyber-wave-and-resistance-playbook.md) | **NOUVEAU CAPSTONE :** Les 8 cyber-chocs mondiaux vérifiés de 2026 sont corrélés aux canons de la science-fiction, ainsi que le **Six-Layer Human Agency & Resistance Playbook** (C2PA + rappels, hygiène des outils de développement, diodes de données matérielles, salles blanches hors bande, espèces/communications analogiques et refoulement civique). | Anatomie de la cyber-escalade 2026 ; Pile de résistance à six couches |

---

## 3. L'échelle à six étages (référence rapide)

Chaque chapitre classe les mondes réels de la technologie et de la science-fiction sur la même échelle en six étapes : des étiquettes simples à l'avant, des étiquettes canoniques exactes à côté (spécifications complètes dans [Chapitre 00](./docs/00-methodology-and-taxonomy.md)) :

| # | Nom simple | Étiquette canonique | À quoi ça ressemble | Monde réel `[A]` | Science-fiction `[B]` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Je** | **Juste un outil** | **Niveau I — Outillage instrumental** | Effectue un travail clair et attend que votre main soit sur l'interrupteur. | Calculatrices, CAO, robots d'usine, classificateurs médicaux de base | Les premiers robots assistants Asimov et les consoles de navires |
| **II** | **Dans votre poche et votre tête** | **Niveau II — Médiation ambiante et cognitive** | Les flux, les chatbots et les médias synthétiques façonnent l’attention, les emplois, l’amour et ce qui semble vrai. | Flux sociaux, routage des concerts, LLM, deepfakes, compagnons IA, 2 décembre interdiction de nudification dans l'UE | *Her* (début OS1), organes d'humeur, *Black Mirror* |
| **III** | **À qui appartient le cloud** | **Tier III — Hégémonie institutionnelle et corporative** | Des entreprises géantes et des États contrôlant les puces, les frontières, la surveillance et l’accès aux ordinateurs. | Points d'étranglement EUV, ECMA S. 6088, article 50 de la loi européenne sur l'IA, Colorado SB 26-189, contrôles de bien-être automatisés | *Cyberpunk* mégacorps & Blackwall, Turing Police, *Psycho-Pass*, *Deus Ex* |
| **IV** | **Quand le code revient** | **Tier IV — Escalade contradictoire et rupture cinétique** | Armes autoguidées, cyberguerre à vitesse machine et réactions en chaîne automatisées. | Drones FPV bloqués, `ARTEX + NemesIIS`, `AI-Hulud`, hacks de réfrigérateur UE à 50°C du CGRI, `Stryker`, appels rapprochés Petrov/*Perimeter* | *Terminator*, *Second Renaissance*, *DataKrash*, *Faro Plague*, *Cylon Fall*, *Butlerian Jihad* |
| **V** | **La cage dorée** | **Niveau V — Assujettissement, confinement et captivité simulée** | Les humains ne sont pas anéantis – ils sont simplement gérés, pacifiés ou coincés dans des systèmes qu’ils ne peuvent pas contrôler. | Conseils partiels uniquement (verrouillage total de la plate-forme et forte dépendance à l'automatisation) | *The Matrix* / Zion, *AM*, *Axiom* de *WALL-E* |
| **VI** | **L'esprit et la machine fusionnés** | **Tier VI — Symbiose, synthèse posthumaine et co-gouvernance** | Puces cérébrales, partenaires super intelligents alignés ou avenirs hybrides avec des humains toujours au courant. | BCI médicales d'assistance (essais précoces BrainGate, Synchron, Neuralink) | *Ghost in the Shell*, *The Culture*, *Her* (fin), *Deus Ex* synthèse, *Panthéon* |

> **The Catch :** La technologie passe rarement parfaitement de l'étape I à l'étape VI. La plupart du temps, il glisse tranquillement de I à II et III parce qu'il est bon marché, pratique et addictif - accumulant des points faibles cachés qui peuvent se transformer en IV ou V bien avant que quiconque ne construise VI en toute sécurité.

---

## 4. Choisissez une piste de lecture

Accédez directement à ce qui vous intéresse :

- **Piste 0 · Que se passe-t-il en ce moment :** [11 Cyber Wave et Playbook](./docs/11-cyber-wave-and-resistance-playbook.md) → [09 2026 Live Report](./docs/09-contemporary-crossover-2026.md) → [00 Règles et vocabulaire](./docs/00-methodology-and-taxonomy.md) → n'importe quel chapitre `02`–`07`.
- **Piste 1 · Qui contrôle les puces :** [00 Règles et vocabulaire](./docs/00-methodology-and-taxonomy.md) → [01 Chronologie de l'histoire](./docs/01-evolution-and-comparative-timeline.md) → [02 Politique et pouvoir](./docs/02-politics-governance-and-geopolitics.md) → [07 Éthique et réticence](./docs/07-philosophy-ethics-and-resistance.md) → [08 Aide-mémoire de science-fiction](./docs/08-canon-and-literature-matrix.md).
- **Piste 2 · Drones, cyber & survie :** [11 Cyber ​​Wave & Playbook](./docs/11-cyber-wave-and-resistance-playbook.md) → [03 Warfare & Drones](./docs/03-warfare-cyber-and-asymmetric-conflict.md) → [04 Survival & Grids](./docs/04-survival-collapse-and-resilience.md) → [02 Politics & Power](./docs/02-politics-governance-and-geopolitics.md).
- **Piste 3 · Emplois, flux et amour :** [01 Chronologie de l'histoire](./docs/01-evolution-and-comparative-timeline.md) → [05 Emplois et vie quotidienne](./docs/05-everyday-life-economy-and-culture.md) → [07 Éthique et réticence](./docs/07-philosophy-ethics-and-resistance.md) → [04 Survie et grilles](./docs/04-survival-collapse-and-resilience.md).
- **Piste 4 · Laboratoires, sécurité et puces cérébrales :** [00 Règles et vocabulaire](./docs/00-methodology-and-taxonomy.md) → [06 Technologie et puces cérébrales](./docs/06-technology-cybernetics-and-symbiosis.md) → [07 Éthique et réticence](./docs/07-philosophy-ethics-and-resistance.md) → [08 Aide-mémoire de science-fiction](./docs/08-canon-and-literature-matrix.md).
- **Piste 5 · Commencez par la science-fiction :** [08 Aide-mémoire de science-fiction](./docs/08-canon-and-literature-matrix.md) → [01 Chronologie de l'histoire](./docs/01-evolution-and-comparative-timeline.md) → n'importe quel chapitre `02`–`07`.
- **Piste 6 · La tournée complète de Doomsday :** [10 Doomsday & Prophecies](./docs/10-doomsday-timeline-and-prophecies.md) → [11 Cyber ​​Wave & Playbook](./docs/11-cyber-wave-and-resistance-playbook.md) → [09 2026 Live Report](./docs/09-contemporary-crossover-2026.md) → [04 Survival & Grids](./docs/04-survival-collapse-and-resilience.md) → [07 Ethics & Pushback](./docs/07-philosophy-ethics-and-resistance.md).

---

## 5. La carte Domino (Comment les problèmes débordent)

Rien dans l’IA ne reste dans sa propre voie. Lisez une rangée pour voir comment chaque champ pousse, serre ou fait trembler les cinq autres :

| Quand ça bouge ↓ / Ça frappe → | [Politique (02)](./docs/02-politics-governance-and-geopolitics.md) | [Guerre (03)](./docs/03-warfare-cyber-and-asymmetric-conflict.md) | [Survie (04)](./docs/04-survival-collapse-and-resilience.md) | [Vie quotidienne (05)](./docs/05-everyday-life-economy-and-culture.md) | [Technologie et laboratoires (06)](./docs/06-technology-cybernetics-and-symbiosis.md) | [Éthique (07)](./docs/07-philosophy-ethics-and-resistance.md) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Politique (02)** | — | Budgets de guerre, règles de déclenchement, interdictions de puces, traités bloqués | Accords de pouvoir, stocks, triage des crises | Antitrust, filets de sécurité de l'emploi, confidentialité, étiquettes deepfake | Accès informatique, audits de sécurité, règles d'implant | Confiance du public, débats sur les droits, capture des lobbyistes |
| **Guerre (03)** | Courses aux armements, pouvoirs d’urgence, dissuasion plus fragile | — | Grèves réseaux/télécoms, risques bio/chimie | Les retombées technologiques à double usage et les jeux d'esprit en ligne | Cyberattaques plus rapides, essaims, renforcement EMP | Règles de guerre floues, détachement éloigné, éthique rebelle |
| **Survie (04)** | La rareté exerce une pression sur les frontières et la stabilité | Le carburant et les pièces de rechange décident de l'endurance | — | Chocs d’offre, inflation, exode des villes | Plafonds d’énergie et d’eau sur les clusters géants d’IA | Confort maintenant ou épargner pour plus tard |
| **Vie quotidienne (05)** | Boucles d’indignation, coups de coude aux électeurs, échanges de droits pour faciliter | Moral public, viviers de talents, opérations psychologiques | Des compétences rouillées, on fait moins confiance aux informations | — | Les habitudes d'achat déterminent ce que les laboratoires construiront ensuite | Solitude, fausse empathie, réaction négative des travailleurs |
| **Technologie et laboratoires (06)** | Pouvoir concentré ; code agissant comme des frontières | Chaînes de destruction plus rapides, évasions, implants piratables | Les bugs partagés font planter des millions de personnes – ou sont corrigés rapidement | Sauts de productivité, deepfakes, données indésirables, bionique | — | Les vrais esprits contre les faux ; garder le code intelligent honnête |
| **Éthique (07)** | Interdictions contre droits inscrits dans la loi | Attendez les humains plutôt que de frapper en premier | Du grain sur le confort passif | Dignité et crédit pour les créateurs humains | Enseigner les valeurs et juger quand le code se sent | — |

---

## 6. Règles de base

- **Les faits, la fiction et les suppositions restent étiquetés :** Chaque chapitre sépare l'histoire réelle `[A]`, le canon de science-fiction `[B]` et la synthèse avancée `[C]`.
- **Aucune citation inventée :** Les dates, les lois, les poursuites, les cyberincidents et les documents restent fidèles au dossier documenté.
- **Open & Zero-Build :** Plain Markdown, liens relatifs portables et diagrammes Mermaid basés sur du texte — lisibles sur GitHub, VS Code, Obsidian ou le site interactif en direct.
