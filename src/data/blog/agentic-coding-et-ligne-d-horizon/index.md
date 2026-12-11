---
title: "L'agentic coding et la ligne d'horizon"
description: >
  Ma séniorité technique, je me la représente comme un paysage dont l'horizon
  est loin. Les agents de code nous font traverser ce paysage plus vite, mais
  le repoussent-ils ? Une réflexion sur ce que l'IA change pour les seniors,
  pour les juniors, et quelques conseils pour continuer à explorer.
pubDatetime: 2026-12-11
language: fr
ogImage: "./cover.webp"
draft: true
tags:
  - ia
  - carriere
  - apprentissage
---

<!--
  BROUILLON : plan détaillé + premier jet par section.
  Les passages marqués [À COMPLÉTER] attendent une anecdote perso ou une source.
  Les commentaires HTML comme celui-ci ne sont pas rendus, ils servent de notes.
-->

Quand je pense à ce que j'ai appris en un peu plus de dix ans de
développement, je ne vois pas une liste de compétences. Je vois un paysage.
Un paysage avec des vallées, des lacs, un château, des lignes de train, et
tout au fond, une ligne d'horizon.

Plus j'avance dans ma carrière, plus cette ligne s'éloigne. Et depuis
l'arrivée des agents de code, je me suis demandé si ces outils m'aidaient à
repousser cet horizon, ou seulement à parcourir plus vite ce qui est déjà en
deçà.

Ma réponse, je l'assume : utiliser exclusivement l'agentic coding ne pousse
ni à comprendre de nouveaux systèmes, ni à explorer. C'est ce que j'appelle le
« vibe doing » : une démarche où l'on s'intéresse assez peu au système qu'on
construit, et où l'on court à la solution. On va un peu plus vite, sur un
chemin qu'on connaît déjà. L'outil n'est pas en cause ; c'est cet usage
exclusif qui l'est.

Cet article part de cette image. Si vous débutez, il est aussi (surtout ?)
pour vous : la dernière partie vous est adressée.

<!-- [À COMPLÉTER] Option : une phrase d'accroche plus perso, un moment précis
où tu t'es fait cette image (une session avec un agent, une discussion avec un
junior, un recrutement…). -->

## Un métier moins compliqué qu'on ne le croit

<!-- Idée : poser le constat qui dérange, puis le nuancer tout de suite pour
éviter la contradiction « si c'est simple, pourquoi l'horizon compte ? ». -->

Commençons par un constat qui risque de froisser : le développement logiciel
n'a, dans sa grande majorité, jamais été un métier d'une technicité extrême.
Bien sûr, certaines branches le sont : les compilateurs, la cryptographie, les
systèmes distribués à très grande échelle, le calcul scientifique. Mais
l'essentiel de ce que nous faisons consiste à numériser des concepts et des
idées pour les stocker, les transformer et les échanger. Mes professeurs
appelaient ça, très justement, les _technologies de l'information_.

On a pourtant tendance à percevoir notre métier comme plus complexe qu'il ne
l'est.

**[À COMPLÉTER : source]** Je n'ai pas trouvé d'étude solide qui mesure
directement cet écart entre la complexité perçue et la complexité réelle du
travail de développement. Pistes à vérifier avant publication :

- une étude sur la part des projets qui relèvent de l'informatique de gestion
  (formulaires, CRUD, flux de données) ;
- des travaux sur la perception de la complexité par les développeurs ;
- à défaut, retirer le mot « études » et assumer le constat comme une opinion.

<!-- Ne pas citer de chiffre tant qu'il n'est pas sourcé. -->

Alors, si le métier n'est pas si complexe, pourquoi l'expérience compte-t-elle
autant ? Parce que la difficulté n'est pas dans chaque sujet pris isolément.
Elle est dans **l'accumulation**. Une requête HTTP, ce n'est pas sorcier. Un
bundler non plus. Le cache d'un navigateur non plus. Mais le jour où un bug se
cache à l'intersection des trois, il faut avoir déjà visité les trois.

Fred Brooks distinguait déjà en 1986, dans _No Silver Bullet_, la complexité
essentielle d'un problème de sa complexité accidentelle, celle qu'on ajoute
avec nos outils et nos choix techniques. Une bonne partie de notre quotidien
consiste à naviguer dans cette complexité accidentelle, et c'est précisément
elle qui dessine le paysage dont je veux parler.

<!-- [À COMPLÉTER] Vérifier si tu veux garder la référence à Brooks ou pas. -->

## Ma carte : un paysage où l'horizon est loin

Quand je me représente ma séniorité technique, je vois un territoire dont
chaque région correspond à un sujet que j'ai dû affronter, un système que j'ai
dû comprendre :

- **La vallée des bundlers JavaScript.** Des années passées dans Webpack, puis
  Vite et esbuild, à comprendre ce qu'est un graphe de modules, un chunk, le
  tree shaking. J'en ai tiré une [formation](/posts/learn-webpack) et
  [quelques](/posts/webpack-an-unexpected-journey)
  [articles](/posts/vite-webpack-killer).
- **L'arène des algorithmes de compression sans perte.** Gzip, Brotli, la
  compression à la volée ou au build, ce que ça change vraiment sur le poids
  d'une application. Je l'ai raconté dans [une petite histoire de
  compression](/posts/une-petite-histoire-de-compression).
- **Le lac de l'intégration CSS.** Calme en surface, profond dès qu'on y met
  un pied : cascade, spécificité, contextes d'empilement, mises en page qui
  cassent sur un seul navigateur.
- **Le château de l'asynchrone.** Callbacks, promesses, `async`/`await`, la
  boucle d'événements, les race conditions qui n'apparaissent qu'en
  production.
- **Les réseaux de train HTTP, TCP et IP.** Les couches sous `fetch`, les
  en-têtes de cache, les connexions qui se ferment au mauvais moment.

<!-- [À COMPLÉTER] Ajouter 3 à 5 régions (tu en citais une dizaine). Idées :
les forêts de la CI, le marais des tests de charge (cf. article tests de
charge), les montagnes de Docker/Kubernetes/Rancher, la côte de
l'accessibilité, le désert de Git… Garder des noms imagés. -->

<!-- La carte de couverture est cover.webp, générée depuis carte.svg (source
éditable). Pour la modifier : éditer carte.svg puis regénérer le webp en
1200x630, densité 2. -->

Ce qui fait mon expérience, ce n'est pas une région en particulier. C'est
l'ensemble de ces décors, et la façon dont ils se touchent. C'est la carte
que vous avez vue en haut de cet article. Chacun d'eux a
repoussé un peu plus loin ma ligne d'horizon.

## Comment on conquiert une région

Aucune de ces régions ne m'a été donnée. Je les ai presque toutes découvertes
de la même manière : un problème qui résiste.

**[À COMPLÉTER : anecdote]** Une histoire concrète de bug qui a résisté
plusieurs jours, par exemple dans la vallée des bundlers ou au château de
l'asynchrone. Ce qui compte : le moment où tu as dû « descendre d'un étage »
pour comprendre, et ce que tu sais depuis.

C'est la friction qui fait apprendre. Un bug qu'on ne comprend pas oblige à
lire la documentation, puis le code source, puis la spécification. Au bout du
chemin, on ne repart pas seulement avec un correctif, on repart avec :

- **la compréhension d'un système complexe** ;
- **des techniques** qu'on a travaillées et qu'on saura réutiliser ;
- **des problèmes déjà rencontrés**, qu'on reconnaîtra la prochaine fois en
  quelques secondes.

C'est ce qui me permet aujourd'hui d'aborder un sujet nouveau plus
sereinement : même si je ne connais pas la région, je reconnais le relief.

## L'agent de code, un moyen de transport rapide

Les agents de code ont changé ma façon de travailler. Je leur délègue
volontiers une migration, un refactoring, un premier jet de tests. Et ça va
vite, vraiment vite.

<!-- [À COMPLÉTER : anecdote] Un exemple récent où un agent t'a fait gagner un
temps énorme, justement parce que tu connaissais déjà le terrain : tu savais
quoi demander, et tu as vu tout de suite ce qui clochait dans sa proposition. -->

Mais si je regarde de près ce qui se passe, l'agent me transporte. Il me fait
traverser à grande vitesse des régions que je connais déjà. Je sais où je
vais, je sais reconnaître quand il prend un mauvais chemin, je sais le
corriger. Il va plus vite que moi à pied, mais il ne va pas plus loin que ma
carte.

Autrement dit : l'agentic coding accélère les déplacements **à l'intérieur**
de l'horizon. Il ne le repousse pas.

C'est là que le « vibe doing » me pose problème. Quand chaque sujet nouveau
est immédiatement confié à un agent, on ne cherche plus à comprendre le
système qu'on construit : on court à la solution. Je ne jette la pierre à
personne, on a tous envie d'aller plus vite, et je le fais aussi. Mais cette
course évite précisément l'effort qui fait apprendre. Le gain est réel, mais
il est modeste : on va **un peu** plus vite, et on n'explore plus rien.

![Un train étiqueté « agent » file sur une boucle de rails qui relie les régions déjà connues (bundlers, CSS, asynchrone, compression), sans jamais franchir la ligne d'horizon. Seul un chemin parcouru à pied traverse l'horizon vers la brume.](./agent-train.svg)

## Les seniors voient loin

C'est, je crois, la raison pour laquelle le marché ne cherche aujourd'hui
presque plus que des profils seniors.

**[À COMPLÉTER : source]** Un chiffre sur la baisse des recrutements de
profils juniors dans la tech (offres d'emploi, études de cabinets, données
publiques). À sourcer avant publication.

Un senior profite énormément de ces outils, justement parce que son horizon
est loin. Il peut confier un trajet entier à un agent : il connaît le
territoire, il saura juger le résultat, et il sait quand l'agent hallucine un
raccourci qui n'existe pas. L'IA multiplie une capacité qui existait déjà.

## Les juniors : l'horizon au bout du nez

Pour quelqu'un qui débute, la situation est très différente. Son horizon est
au bout de son nez. Ce n'est pas un reproche, c'est simplement le point de
départ de tout le monde.

![Deux paysages côte à côte. À gauche, une personne senior voit de nombreuses régions connues jusqu'à une ligne d'horizon lointaine. À droite, une personne junior est dans le brouillard, la ligne d'horizon passe juste devant elle.](./senior-junior.svg)

Et c'est là que la métaphore prend tout son sens : **prendre du recul, c'est
voir loin**. Concevoir une architecture, juger une proposition, arbitrer entre
deux solutions, tout ça demande de voir au-delà du problème immédiat. Sans ce
recul, il est très difficile de tirer profit d'un agent : on ne peut pas juger
ce qu'il produit, donc on l'accepte.

Pire, l'agent peut faire traverser des régions entières sans qu'on les voie.
On arrive à destination sans avoir marché, et on ne garde aucun souvenir du
chemin.

Une étude publiée par Anthropic en janvier 2026 va dans ce sens. Sur 52
développeurs, majoritairement juniors, qui devaient apprendre une bibliothèque
Python inconnue, ceux qui avaient accès à un assistant IA ont obtenu 17 points
de moins au quiz de compréhension final (50 % contre 67 %), sans gain de temps
significatif. Et c'est sur les questions de débogage que l'écart était le plus
grand ([Anthropic, _How AI assistance impacts the formation of coding
skills_](https://www.anthropic.com/research/AI-assistance-coding-skills)).

<!-- Vérifier le titre exact de l'étude avant publication. -->

Le débogage, justement : la friction qui, dans mon parcours, a dessiné la
plupart des régions de ma carte.

Si on ne recrute plus de juniors, et que ceux qui débutent apprennent moins,
qui seront les seniors dans dix ans ?

## Toujours plus vite, et après nous ?

C'est la partie de cet article qui m'inquiète le plus.

L'IA générative pousse à aller plus vite, toujours plus vite. Chaque gain de
productivité devient la nouvelle norme, et la norme suivante se négocie déjà.
Dans cette course, il y a une dépense qui passe très vite pour un luxe :
former et transmettre aux plus jeunes, à celles et ceux qui prendront notre
place après nous.

Le raisonnement des entreprises est simple, et je le comprends : « Pourquoi
est-ce que je formerais des juniors, alors que mes concurrents ne le font pas
et vont plus vite que moi ? » Prise isolément, chaque décision se défend.
Former quelqu'un coûte du temps de senior, ralentit l'équipe pendant des
mois, et rien ne garantit que la personne restera. Pendant ce temps, le
concurrent qui n'embauche que des seniors augmentés à l'IA livre plus vite.

Mais additionnées, ces décisions individuelles produisent un résultat que
personne ne veut : un secteur qui a cessé de fabriquer ses propres seniors.
C'est un dilemme du prisonnier à l'échelle d'une industrie entière. Chacun a
intérêt à laisser les autres former, et si tout le monde fait ce calcul,
plus personne ne forme. Les seniors d'aujourd'hui, eux, ne sont pas éternels.

**[À COMPLÉTER : source]** Le chiffre sur la baisse des recrutements juniors
(voir la section « Les seniors voient loin ») trouverait aussi sa place ici.

Je ne crois pas que ce soit seulement un problème de ressources humaines. C'est
un enjeu de société. La transmission est ce qui permet à un métier de
survivre à ceux qui l'exercent. Un secteur qui ne la finance plus vit à
crédit sur l'expérience de ses seniors actuels, et ce crédit a une échéance.

Et pour être honnête, la réponse que nous apportons collectivement
aujourd'hui m'inquiète beaucoup.

<!-- [À COMPLÉTER] Ce que tu fais ou as fait concrètement pour la
transmission (mentorat, Lyon JS, formations, encadrement en tant qu'EM),
et éventuellement un appel aux entreprises et aux seniors qui lisent :
qu'est-ce qu'ils peuvent faire à leur échelle ? -->

## Et les seniors, repoussent-ils encore leur horizon ?

La question ne concerne d'ailleurs pas que les juniors. En tant que senior,
je ne suis pas sûr que l'agentic coding me fasse repousser mes limites. Aller
plus vite sur ce que je sais faire, oui. Apprendre à résoudre des problèmes
nouveaux, comprendre des systèmes que je ne connais pas, beaucoup moins
évident.

<!-- [À COMPLÉTER] Ton ressenti perso : un sujet récent sur lequel tu as
délégué à un agent et dont tu sens que tu n'as rien retenu ? Ou au contraire
un sujet où l'agent t'a aidé à explorer ? -->

Il y a pourtant une nuance importante. Un agent peut aussi servir de guide
dans une région inconnue : lui demander d'expliquer un mécanisme, de lire du
code avec moi, de me pointer la bonne partie d'une spécification. La
différence entre **se faire porter** et **se faire guider** est, je crois, ce
qui décide si on apprend encore. Ce qui me gêne, ce n'est pas l'agent : c'est le
« vibe doing », celui où l'on ne descend jamais du train.

L'étude d'Anthropic le montre aussi : les participants qui ont posé à l'IA
uniquement des questions conceptuelles, puis résolu les erreurs eux-mêmes,
ont conservé de bons résultats, tout en restant parmi les plus rapides.

## Conseils à celles et ceux qui commencent

Si vous débutez, voici ce que je ferais à votre place pour continuer à
repousser votre horizon, avec ou sans agent.

### Marcher volontairement

Sur un sujet nouveau, faites-le une fois à la main avant de le déléguer. Pas
par principe, mais parce que c'est la seule façon de connaître le terrain
qu'un agent traversera ensuite pour vous.

### Utiliser l'agent comme guide, pas comme porteur

Demandez-lui d'expliquer, pas seulement de produire. « Pourquoi ce code
marche ? », « Qu'est-ce qui se passerait si… ? », « Quelle partie de la
documentation décrit ce comportement ? ».

### Chercher les problèmes qui résistent

Un bug incompris n'est pas un ticket à fermer au plus vite, c'est une région
à explorer. Prenez le temps de comprendre pourquoi, pas seulement comment le
corriger.

### Descendre d'un étage

Comprenez ce qu'il y a sous l'outil que vous utilisez : HTTP sous `fetch`, le
bundler sous le framework, le moteur de rendu sous le CSS. C'est souvent là
que se cachent les régions les plus utiles.

### Relire le code de l'agent comme une code review

Si vous ne pouvez pas juger le code qu'il vous propose, vous venez de trouver
votre ligne d'horizon. Et c'est exactement par là qu'il faut continuer à
marcher.

<!-- [À COMPLÉTER] Option : un conseil issu de ta propre expérience de
mentorat (Lyon JS, encadrement, EM…). -->

## Pour conclure

<!-- [À COMPLÉTER] Premier jet à retravailler. -->

Les agents de code sont un formidable moyen de transport. Mais un moyen de
transport ne dessine pas la carte. Ce sont toujours les problèmes qui
résistent, et le temps qu'on prend pour les comprendre, qui repoussent la
ligne d'horizon.

Alors utilisez-les, sans hésiter. Mais de temps en temps, descendez du train
et marchez.

Et si vous êtes senior, prenez quelqu'un avec vous. L'horizon de la
génération suivante dépend aussi du temps qu'on accepte de perdre à marcher
à côté d'elle.
