# Rendu Final de la semaine à temps plein

## Partie 1 : Testing Strategy

### Critères humains :

1. **Config d'enfant :** "Entrer les informations personnelles. Lui assigner un programme."
2. **Config programme :** "Assigner une série de mouvements prédéfinis. Ajouter des nouveaux mouvements personnels."
3. **Config bulle :** "Retrouver les réglages effectués dans le retour caméra"
4. **Jeu bulle :** "Test retour caméra. La bulle disparait quand la main l'éclate"
5. **Jeu Programme :** "Prise de photo, validation du score, affichage des résultats. Retrouver les notes et les photos dans le recap de partie"
6. **Stats :** "Retrouver les programmes, parties jouées, les scores associés et le nom de l'enfant"

### Critères LLM :

#### Prompt pour avoir le prompt :
Écrit par nos soins et demandé à Claude Sonnet 4.6 réflexion maximum
> On va donner le repo a gemini, on veut 4 à 8 critères de Test, chacun décrit en 2 ligne. Les critères de test doivent être établi en fonction du contexte lu dans le code de l'application ainsi que le perimetre du logiciel et les scénarios.
>
> écrit le prompt pour un llm.
>
> Perimetre de l'application:
> Dysco est une plateforme web d'ergothérapie dédiée aux enfants atteints de TDAH et
> de dyspraxie. Un jeu où les enfants peuvent éclater des bulles et s'amuser tout en
> travaillant la motricité fine. Un autre mode de jeu où les enfants doivent reproduire une
> pose et être pris en photo, travaillant la proprioception tout en leur offrant un retour
> visuel et la possibilité d'évaluer leur performance.
>
> L'ergothérapeute peut rajouter ou modifier des profils d'enfant, leur donnant un nom, un pseudo, une image, un temps par défault pour chaque mouvement à reproduire, ainsi que rajouter, créer ou retirer des programmes. Elle peut créer ou modifier des programmes, avec un nom, une image, lui assigner des mouvements. Elle peut rajouter des mouvements( meme si la base de donnée a 42 mouvement de base ), avec un nom et une image. Pour le mini jeu bulle, elle peut configurer la durée de la partie, choisir une main validante parmis 5 forme de mains différente ( éclater avec l'index, avec l'index et le majeur etc. ), elle peut configurer la vitesse et la taille de bulle, si elles rebondissent sur les bordures ou non. Pendant une partie du jeu de mime de mouvement, elle peut attendre la fin du timer, ou prendre une photo prématurée, une fois la photo prise ( à la fin du timer ou prématurée ), elle note de 1 à 5 l'execution du mouvement. à la fin,  elle peut revoir tout les mouvements et la photo prise. Elle à accès à stat, une page statistique ou elle peut retrouver la précision moyenne des parties jouée, les scores qu'il a eu sur chaque mouvement et les photos prisent. L'enfant peut que jouer sans pourvoir configurer ou regarder stat, il ne peut que jouer.
> Un scénario possible: L'ergothérapeute crée un nouveau profil d'enfant, elle rajoute son camille et Coco comme nom et pseudo, elle met une image de son ordinateur. Elle lui ajoute un nouveau programme appelé "Equilibre pour camille", elle rajoute quelque mouvement, une image de son pc pour la pdp du programme, enregistre, puis de nouveau sur la page edit enfant, elle clique valider puis elle selectionne direct la partie, la partie est censé bien se derouler meme si elle n'a pas cliquer sur enregistrer, le programme devrait etre bien rajouter et le stats devrait etre rajouter après. ( parce que valider sauvegarde )
>
> Ce scénario n'impose pas d'etre converti en test, il sert uniquement à donner du contexte pour mieux donner les critères.
>
> Ecrit le prompt.

#### Prompt final
Écrit par Claude Sonnet 4.6 réflexion maximum et demandé à Gemini 3.1 Pro Extended
> Tu es un expert en test logiciel et en conception d'interfaces pour des applications de santé.
>
> Je vais te partager le code source d'une application web appelée Dysco. Lis attentivement le code avant de répondre.
>
> Contexte de l'application
> Dysco est une plateforme web d'ergothérapie dédiée aux enfants atteints de TDAH et de dyspraxie. Elle comporte deux modes de jeu :
> Un jeu où les enfants éclatent des bulles avec leurs mains pour travailler la motricité fine.
> Un jeu de mime où les enfants reproduisent une pose, sont pris en photo, et reçoivent un retour visuel sur leur performance.
>
> ##### Périmètre fonctionnel
>
> L'ergothérapeute peut :
> - Créer et modifier des profils d'enfants (nom, pseudo, photo, temps par exercice, programmes assignés).
> - Créer, modifier et supprimer des programmes composés de mouvements, avec nom et image.
> - Ajouter des mouvements à la bibliothèque (nom, image).
> - Configurer le jeu de bulles : durée, taille et vitesse des bulles, rebonds, type de main validante.
> - Pendant une partie de mime : prendre une photo prématurée ou attendre le timer, noter l'exécution de 1 à 5.
> - Consulter les statistiques d'un enfant : précision moyenne, scores par mouvement, photos prises.
>
> L'enfant ne peut qu'accéder aux jeux, sans configuration ni accès aux statistiques.
> 
> ##### Contraintes importantes
> La navigation utilise un système de back-stack personnalisé.
> Les données sont persistées via un backend Node.js avec des fichiers JSON.
> Le "Valider" sur la page enfant sauvegarde implicitement avant de naviguer.
> La suppression d'un enfant entraîne la suppression en cascade de son historique et des résultats de mouvements associés.
>
> ##### Ta tâche
> En te basant sur le code fourni et le contexte ci-dessus, génère entre 4 et 8 critères de test pour cette application.
> 
> ##### Chaque critère doit :
> Être de très haut niveau : il vérifie qu'une donnée saisie ou une action effectuée
> à un endroit de l'application se retrouve bien à un autre endroit. Pas de test unitaire, pas de test de composant isolé.
> Suivre la logique : "je fais X ici → je retrouve bien le résultat Y là-bas".
> Avoir un nom court et explicite.
> Être décrit en exactement 2 lignes : une ligne expliquant ce que le critère vérifie de bout en bout, une ligne expliquant pourquoi ce flux est critique pour cette application.
>
> ##### Exemples du niveau attendu
> "Configuration bulle → partie" : vérifier que la configuration du jeu de bulles (taille, vitesse, main validante) est bien effective pendant la partie.
> "Partie jouée → statistiques" : vérifier qu'après une partie de mime, les scores et photos apparaissent bien dans la page statistiques de l'enfant.
>
> Ne génère pas les tests eux-mêmes. Génère uniquement les critères avec leur description en 2 lignes.

#### Retours finaux du LLM

Écrit par Gemini 3.1 Pro Extended

1. **Création profil → Lancement d'activité** : Vérifier que la création d'un enfant avec l'ajout immédiat d'un programme sauvegarde bien les données du profil avant de diriger correctement vers la page du jeu. 
2. **Édition programme → Séquence de mime** : Vérifier qu'un nouveau mouvement ajouté par le thérapeute à un programme existant apparaît bien dans la suite des poses que l'enfant devra reproduire lors de sa partie. 
3. **Évaluation thérapeute → Suivi statistique** : Vérifier que la photo déclenchée (manuellement ou par timer) et la note de 1 à 5 saisies par le praticien pendant le mime s'affichent correctement dans le dashboard de l'enfant.
4. **Suppression patient → Purge des bases** : Vérifier que la suppression d'un enfant dans l'interface déclenche bien l'effacement définitif de ses historiques, scores et photos associés dans les fichiers JSON du backend. 
5. **Fin de partie → Retour back-stack** : Vérifier qu'à la fin d'un exercice, la navigation de retour ignore l'historique de jeu et ramène directement l'utilisateur sur la page du profil patient. 
6. **Assignation des troubles → Persistance backend** : Vérifier que la sélection de troubles au niveau de l'interface est bien normalisée en identifiants par l'API Node.js et restituée fidèlement lors d'une nouvelle connexion. 

### Comparaison et prise de recul

Le LLM n'a pas autant de contexte que nous, donc quand il écrit les descriptions des tests, il donne trop de détails spécifiques. Mais les formulations sont légèrement meilleures.


### Critères finaux priorisés avec scénarios correspondants

- **Configuration profil → Assignation programme :** Vérifier que la saisie des informations personnelles d'un enfant, et l'ajout d'un programme rendent bien le programme accessible depuis l'espace de jeu de l'enfant. 
- **Création programme → Assignation générale :** Vérifie que l'ajout de mouvements personnalisés ou non à un programme créé, cloné ou modifié soit bien appliqué et que ce dernier soit identique et accessible chez tous les enfants.
- **Paramétrage bulles → Partie en direct :** Vérifier que les réglages saisis dans la configuration (vitesse, taille, main valide) sont bien appliqués et visibles sur le retour caméra au lancement de l'activité.
- **Action physique → Réaction virtuelle :** Vérifier que l'interaction physique de la main de l'enfant détectée sur le retour caméra déclenche bien l'éclatement et la disparition immédiate de la bulle à l'écran.
- **Évaluation mouvement → Récapitulatif de fin :** Vérifier que la photo capturée et la note saisie pendant l'exercice se retrouvent correctement dans l'écran de synthèse affiché en fin de partie.
- **Statistique → Tableau de bord :** Vérifier que l'ensemble des parties jouées par un enfant alimente correctement sa page de statistiques avec ses programmes, photos et scores.

#### Priorités

| Critères      | Priorités |
|---------------|-----------|
| JEU BULLE     | 7         |
| CONFIG BULLES | 6         |
| JEU MVT       | 4         |
| STATS         | 3         |
| CONFIG ENFANT | 3         |
| CONFIG PGM    | 2         |

#### Scénarios

1. L'ergothérapeute veut configurer le profil d'un nouvel enfant, et le lui rajouter puis lance un programme personnalisé. **(Critères : Config Enfant et Config Programme)**
2. L'ergothérapeute lance une partie de mouvement, prend des photos, et notes l'enfant, puis regarde si les informations de la page récapitulative concordent. **(Critère : Jeu Mvt)**
3. L'ergothérapeute lance une partie de mouvement, note l'enfant et regarde la précision et le score dans les statistiques de la partie. **(Critère : Stats)**
4. L'ergothérapeute configure la durée de la partie bulle, ainsi que la vitesse et la taille des bulles, elle lance la partie, la bulle doit avoir les mêmes caractéristiques que celles entrées précédemment. **(Critère : Config Bulles)**
5. L'ergothérapeute lance bulle, configure la main valide, lance la partie, puis l'enfant éclate les bulles avec la bonne forme de main, le score doit monter. **(Critères : Jeu Bulles et Config Bulles)**
6. L'ergothérapeute lance plusieurs fois le même programme d'affilée et lance une partie d'autre programme, et regarde les stats. **(Critère : Stats)**
7. L'enfant sélectionne son profil, puis un programme, puis joue et regarde son tableau récapitulatif. **(Critère : Jeu Mvt)**


### Implémentation

#### A. Scénarios modifiés

- **Scénario 4** : Le scénario 4 était chargé de vérifier que la configuration du mode de jeu bulle était bien appliquée pendant la partie. Cela se résume à vérifier que la taille et la vitesse choisies des bulles concordent avec les bulles observées pendant la partie. Ce test a été jugé non pertinent pour un test end-to-end car ces deux propriétés relèvent davantage d'un test unitaire. De plus, le scénario 5, en mockant la caméra, ne validerait pas si la taille et la vitesse des bulles venaient à changer. La non-pertinence, suivie d'une responsabilité qui s'intersecte avec celle d'un autre scénario, nous a poussés à ne pas implémenter le scénario 4.

- **Scénarios 2 et 3** : Le scénario 3 était responsable de vérifier que les notes saisies et les photos prises pendant la partie sont égales dans la page statistique. C'est exactement le même comportement que le scénario 2, à la différence que le scénario 2 compare la page récapitulative de fin de partie. Nous avons donc choisi de fusionner le scénario 3 avec le scénario 2.

#### B. Scénarios non conteneurisés

Plusieurs de nos tests n'ont pas pu être conteneurisés. Il y a deux raisons à cela : le moteur de jeu travaille lourdement avec la caméra et les tests Docker, étant en headless, ne peuvent pas y accéder.

- **Scénario 2** : Plusieurs solutions ont été essayées.

  - **Problème & Solution 1** : En laissant la caméra telle quelle, si plusieurs tests utilisent la caméra en même temps, un seul peut réellement l'avoir. Si un test responsable de la validité des images perd la priorité sur la caméra, il échoue à coup sûr.

  - **Problème & Solution 2** : Mocker la caméra. Cette approche s'est avérée problématique. Entre différentes captures, il était possible de perdre le signal et d'obtenir des photos non valides. Le problème étant trop complexe à résoudre, nous avons abandonné cette solution. Notons que, bien que nous soyons passés de « Comparer le contenu des captures » à « Vérifier qu'elles ne sont pas vides », le test a tout de même bien reçu l'erreur de caméra.

- **Scénario 5** :

  - **Problème & Solution 1** : Une section du test se déroulait ainsi : la partie se lance, la seed des trajectoires des bulles est mockée, ainsi que la vidéo. On sait qu'environ 2 secondes après le début de la partie, la bulle est assez proche de la main. On prend une première capture, on attend 700 ms, on reprend une capture, on compare et on vérifie que la bulle n'est plus là. Problème : le timer de 700 ms était instable et donnait des résultats différents entre les essais et les machines. Alternative : une zone de coordonnées (codée en dur, trouvée par itérations avec la caméra) a été définie. Quand une bulle s'approche de cette zone, une première capture est effectuée. Puis, grâce à un tableau des bulles et de leurs coordonnées (rendu public dans le composant), quand il n'y a plus aucune bulle proche de cette zone (de 1 à 0 bulle proche), on effectue une seconde capture. On compare les captures.

  - **Problème & Solution 2** : La zone de coordonnées a été codée en dur et trouvée par itérations avec la caméra. Or, les mêmes coordonnées ne sont pas valides dans Docker en mode headless. De plus, on ne peut pas retrouver de nouvelles coordonnées car le mode headless ne permet pas d'apercevoir la position de la zone. Après plusieurs essais infructueux, nous avons décidé, comme pour le scénario 2, de retirer ce scénario de la configuration Docker.

**Solution finale** :
- **En local** : grâce à la configuration, si on lance les tests avec `npx playwright test --project=local`, le nombre de *workers* est réduit à 1. Ainsi, les tests ne se battent pas pour la priorité de la caméra, et il n'est pas nécessaire de la mocker partout.
- **Avec Docker** : en exécutant `npx playwright test --project=docker`, les tests non fonctionnels sans caméra sont ignorés. Comme aucun test n'a besoin de la caméra, la configuration utilise le nombre de *workers* par défaut.

#### C. Scénarios conteneurisés

Les scénarios 1, 6 et 7 ont été conteneurisés sans problème. Quelques adaptations ont dû être réalisées.

- **Difficulté Scénario 1** : Vérifier que les photos des mouvements sont bien les mêmes que celles introduites lors de la création des mouvements.

  - **Solution** : Créer un ensemble (*Set*) des chemins d'accès des images de mouvements et vérifier que l'image affichée pendant le jeu a un chemin contenu dans cette liste.

- **Difficulté Scénario 7** : Vérifier que les images capturées pendant le jeu sont les mêmes que celles de la page de résultats de la bibliothèque de mouvements (problème de dimensions et de résolution lors de la comparaison).

  - **Solution** : Comparer simplement que le nombre d'images capturées est identique à celui des images affichées.


## Partie 2 : Ops documentation


### 1. Explication des Dockerfiles

#### A. Le Backend
* **Choix de l'image de base (`node:22.16-alpine`) :** 
  * `node:22.16` fournit l'environnement d'exécution pour Node.js.
  * L'extension `-alpine` fait référence à **Alpine Linux**, une distribution extrêmement minimaliste (quelques mégaoctets). Son utilisation permet de générer une image très légère donc rapide à démarrer/installer.
* **Répertoire de travail et installation :**
  * Le répertoire de travail interne est défini sur `/app`.
  * Les dépendances sont installées via `npm install` à partir du fichier `package.json` (on copie également le fichier `package-lock.json` pour garantir la reproductibilité des dépendances).
* **Exposition :**
  * Le conteneur expose le port `9428` utilisé en interne par le serveur d'API.

#### B. Le Frontend avec Build Multi-stage

1. **Étape 1 : Le Build (`AS build`)**
   * **Image de base :** `node:22.16-alpine` même environnement que le backend.
   * **Configuration de l'environnement :** Une variable d'argument `ARG ENVIRONMENT=docker` est déclarée.
   * **Compilation :** Après la copie du code et un `npm install`, l'application est compilée avec la commande `npm run build -- --configuration=$ENVIRONMENT`.
   * **Substitution d'environnement :** La configuration `docker` définie dans [angular.json](/front-end/angular.json) remplace le fichier de configuration par défaut `environment.ts` par [environment.docker.ts](/front-end/src/environments/environment.docker.ts). Ce dernier définit l'adresse de l'API sur `http://localhost:8081` (le port exposé sur la machine hôte).
2. **Étape 2 : Le Serveur final**
   * **Image de base :** `nginx:alpine` (serveur web Nginx ultra-léger et performant).
   * **Copie des fichiers :** Seuls les fichiers compilés de l'Étape 1 situés dans `/app/dist/front-end` sont copiés dans le répertoire de diffusion de Nginx (`/usr/share/nginx/html`).
   * **Configuration Nginx :** Le fichier de configuration personnalisé [nginx.conf](/front-end/nginx.conf) est copié. Celui-ci sert simplement les fichiers statiques de manière standard et redirige toutes les routes vers `index.html` pour supporter le routage Angular (`try_files $uri $uri/ /index.html;`).
   * **Exposition :** Le conteneur est accessible sur le port HTTP `80`.

---

### 2. Explication de l'Orchestration avec Docker Compose (`ops/compose.yml`)

#### A. Les Services
Le fichier définit deux blocs principaux, qui correspondront aux deux conteneurs s'exécutant sur la machine :
* **`back`** : Le conteneur du serveur d'API Node.js.
* **`front`** : Le conteneur de l'interface Angular servie par Nginx.

Pour chaque service, la section `build` indique à Docker où se trouvent le code source (`context`) et son `Dockerfile` associé afin de fabriquer automatiquement l'image nécessaire.

#### B. La redirection des ports
Par défaut, un conteneur fonctionne de manière totalement isolée sur son propre réseau privé. Pour qu'on puisse y accéder depuis notre navigateur internet habituel, on doit ouvrir des portes de communication avec la machine physique (l'hôte) :
* **Pour le backend (`8081:9428`)** : Le port interne `9428` du conteneur est lié au port `8081` de notre ordinateur.
* **Pour le frontend (`8080:80`)** : Le port `80` (port standard pour le web à l'intérieur du conteneur) est relié au port `8080` de notre ordinateur.

#### C. La persistance des données (`volumes`)
Pour sauvegarder les données des patients (les fichiers JSON contenant les profils d'enfants, les scores, etc.), nous utilisons un **volume** dans le service `back` :
```yaml
volumes:
  - ./../backend/database:/app/database:rw
```
* Cette ligne crée un **pont direct** entre le vrai dossier de notre ordinateur [backend/database](/backend/database) et le dossier `/app/database` situé à l'intérieur du conteneur backend. Il s'agit de notre database de dev.
* Le mode `rw` (Read-Write) garantit que le serveur a le droit de lire et de modifier ces données. Ainsi, toutes les modifications (création d'un enfant, enregistrement d'une photo ou d'une note) sont écrites en temps réel sur notre disque physique et restent conservées de manière permanente.

#### D. L'ordre de démarrage
Le service `front` contient l'instruction suivante :
```yaml
depends_on:
  - back
```
* **Rôle :** Elle indique à Docker Compose que l'interface dépend du serveur pour fonctionner. Docker va donc toujours s'assurer de démarrer le conteneur du backend (`back`) avant de démarrer celui de l'interface (`front`), évitant ainsi que le frontend ne se lance en premier et n'affiche des erreurs de chargement.

#### E. Les Healthchecks
Chaque service comporte un bloc `healthcheck`. Il s'agit d'une commande automatique que Docker exécute régulièrement en interne pour s'assurer que l'application fonctionne correctement et répond toujours :
* **Backend :** Toutes les 30 secondes (`interval: 30s`), Docker exécute la commande `curl` vers `http://localhost:9428/api/status`. Si le serveur API répond avec succès, le conteneur est marqué comme « sain » (`healthy`). S'il échoue 3 fois de suite (`retries: 3`), il est signalé défaillant.
* **Frontend :** Une vérification similaire est faite en appelant `curl` sur `http://localhost:80` (le serveur Nginx) pour valider que la page d'accueil Angular est accessible.


---

### 3. Explication de l'Environnement de Test E2E (`ops/compose-e2e.yml`)

#### A. Les Services
Dans ce cas, on se repose sur les mêmes services que précédemment, mais on ajoute un troisième conteneur pour exécuter les tests end-to-end avec Playwright :
* **`front`** : Le conteneur de l'interface Angular, compilée cette fois-ci avec une configuration spécifique aux tests (`ENVIRONMENT=docker-e2e`).
* **`back`** : Le serveur d'API lancé dans un mode dédié aux tests via la commande `npm run start:e2e`. Ce mode est fait pour initialiser la base de données propre à chaque démarrage.
* **`playwright`** : Le conteneur "agent d'exécution". Il va instancier un navigateur web et vérifie le comportement de l'application.

La différence avec le fichier `compose.yml` sur les services `back` et `front` est l'utilisation de ports différents pour éviter les conflits avec l'environnement de développement. Ainsi, le backend est exposé sur le port `8082` et le frontend sur le port `8083`.

#### B. Le Conteneur Playwright
* **Image de base :** `mcr.microsoft.com/playwright:v1.58.2-jammy` est une image officielle de Microsoft contenant Playwright et un navigateur Chromium préinstallé.

* **Persistance des résultats :**
Pour pouvoir sauvegarder les résultats des tests et les rapports générés par Playwright, nous utilisons des ici aussi volumes :
```yaml
volumes:
  - ../front-end/e2e:/app/e2e
  - ./e2e-results/playwright-report:/app/playwright-report
  - ./e2e-results/tests-results:/app/test-results
```
Nous donnons aussi les scénarios de test à exécuter dans le conteneur.


#### C. L'Automatisation et le Cycle de Vie (`run-e2e.sh`)
Pour lancer les tests de manière fiable le script shell exécute Docker Compose avec des arguments différents :
* **La destruction automatique** (`--abort-on-container-exit`) : Cette option indique à Docker de couper la totalité de l'environnement dès qu'un conteneur s'arrête.
* **Le code de retour** (`--exit-code-from playwright`) : Le script récupère le code de retour du conteneur Playwright pour savoir si les tests ont réussi ou échoué. C'est ce code qui sera renvoyé.

#### D. Différence d'URL
Lors de la configuration du Front-end pour les tests, utiliser `localhost` fera systématiquement échouer les appels.
Ici, il ne faut plus passer par le localhost de la machine hôte, mais par le nom du service Docker. Ainsi, l'URL de l'API est `http://back:9428` et non plus `http://localhost:8081`. C'est pour cela que nous avons créé un fichier d'environnement spécifique aux tests (`environment.docker-e2e.ts`) qui remplace le fichier par défaut.