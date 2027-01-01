# Changelog

## 5.7.0 (2027-01-01)

### Feat

- **plugin**: gestion des diagrammes Mermaid (avec Pele) [(8bbc036)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/8bbc0367ee9a9a151e6feeb2c20a917e41f2ba09)

### Fix

- **admonitions**: ajustement de certaines couleurs [(82dc577)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/82dc5778fb4378eed0e43d2c1a35472499712636)

### Chore

- le serveur de développement se relance si on modifie des fichiers CSS pour les plugins [(9fdb561)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/9fdb56187acefc13a569643dc2ec1c8432263317)
- suppression de l'ancien fichier de configuration du build [(d83a6f0)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/d83a6f05045b4127949691a94bfd6d8d0ee60ac6)

## 5.6.3 (2026-12-02)

### Fix

- **admonitions**: amélioration du correctif pour les admonitions collées à un autre élément [(b47b898)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/b47b89861ad5af363920f5c99d4b8321b27211d6)
- **admonitions**: correctif pour les admonitions dont la fermeture se fait juste après une liste à puces (et sans ligne vide avant) [(13cc63a)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/13cc63ab8845e5c9ffd71908e58aa7a69e04b0c7)

## 5.6.2 (2026-12-01)

### Fix

- **print**: délai plus important avant l'ouverture de la fenêtre d'impression (pour attendre que les CSS chargent [(a8164fe)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/a8164fef0495a1f0e1ac7456eb0a6f8f6ad834d3)
- **css**: singlePage => fond blanc [(fe5085c)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/fe5085c3aa4c9719ef603f9e2116ae9743cd64e0)

## 5.6.1 (2026-11-28)

### Fix

- **sw**: amélioration du service worker (meilleure gestion du preload) [(7fadcbc)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/7fadcbc1f1ca600bfa2417059f8ba357151b0092)

### Docs

- explication pour le paramètre focus afin d'afficher seulement une section [(d9fbca1)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/d9fbca1e977a5151671ff6f077c45e36d2032fe4)

## 5.6.0 (2026-11-21)

### Feat

- **params**: ajout du paramètre "focus" dans l'URL pour afficher une seule page [(c31de15)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/c31de1584b03e3c74af517bc143a9f88bfd166d4)

### Fix

- **search**: pas de gestion des recherches si la barre de recherche est supprimée [(c36dd18)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/c36dd1897db05676c25f9cc73dc5cb2e16b2ca83)
- **ui**: supression de la barre de recherche si on supprime les h3 (pour afficher une seule page) [(ee93cb3)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/ee93cb3e3802a563f04abf33d51adff4db213812)
- **ui**: suppression de la section de navigation quand on supprime les titres h3 (pour afficher une page seulement) [(e5b35f4)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/e5b35f47f418c4f8d1cc2701781f92c6cfefbf36)
- **ui**: corrige l'affichage du titre quand on utilise le paramètres `h3=0` dans l'URL [(ea8d8df)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/ea8d8dfaf5c107e48f73ce38d7fd6f295b2d7fd0)
- **highlight**: utilisation de highlight pour les blocs code des pages d'accueil de Markpage et Lightpad [(de1b74b)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/de1b74b319d6c66063af61b4597ee4496f7c1e2a)
- **highlight**: prise en compte des éléments soulignés dans l'éditeur [(2b943de)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/2b943de7417d4b06ed1bfba0714169548188b99d)
- **highlight**: mise à jour de highlight.js [(b2142b3)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/b2142b32ad69de6f440de333ecea38b2ac34f3e7)
- **css**: line-height normal pour les blocs de code en Markdown [(9bb8f88)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/9bb8f8836d70706d93c79e81ae129787f4074691)
- **html**: ajout du lien vers le fichier manifest [(6b11e5a)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/6b11e5a14148189e7c2813da9ff0f128d0e29f65)
- **stats**: simplification des données envoyées pour les statistiques [(3e425bf)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/3e425bf2d205e95e9e028e5e95ce36e04de88010)
- **stats**: récupération du titre du site via l'élément H1 [(fe76d54)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/fe76d5409fd86fd9d99c9267046429ef2d6b79a6)

## 5.5.0 (2026-11-10)

### Feat

- **stats**: possibilité d'avoir des statistiques d'utilisation sur un site Markpage/Lightpad [(8d535c5)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/8d535c554880c49b0dc228efd3bc9c41436af5c1)

### Fix

- **css**: amélioration du style des titres h3 [(2f50042)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/2f50042d280c81785627cdafdfb455fddc2c94bc)

## 5.4.4 (2026-11-07)

### Fix

- **markdown**: meilleure gestion des admonitions [(bd5b66f)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/bd5b66fa58e6e5f616ae2b9ae30695af616e2ba1)
- **perf**: amélioration du score de CLS (Cumulative Layout Shift) [(05108ae)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/05108aed10fa9b5e0df68d90cdbd6f2243f173a3)

### Chore

- **ai**: update des fichiers pour les agents IA [(3d8d237)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/3d8d2374fc5681493fe932e02388db68e6aa8eed)

## 5.4.3 (2026-10-25)

### Fix

- **perf**: optimisations pour Lightpad (score Lighthouse) [(7d6a2c6)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/7d6a2c6e03749bfc9bae9997d9a367134466faa3)
- **md**: chemin relatif pour certaines URL [(cc3937a)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/cc3937a7e11c545550ce6f4c8e358eb4a50a3eb2)

## 5.4.2 (2026-10-25)

### Fix

- **ci**: configuration du déploiement pour Github [(841dd42)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/841dd42fd16e1e7b8ebe60ae362a3aedeed05aa4)

## 5.4.1 (2026-10-20)

### Fix

- **nav**: autorisation d'une correspondance partielle pour la navigation vers une section spécifique avec un paramètre dans l'URL [(7d079c9)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/7d079c9c20a8f9e51f48a9e5062c6495523360e8)
- **events**: meilleure gestion des événements de "clic" [(eda28de)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/eda28de636b90e1dca6c348f7e3949a310c894d3)
- **nav**: correction d'un bug de copySectionLinkToClipboard sur une page sans titre h3 [(7ed3d23)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/7ed3d230f9e3f81229ba1ec9816d4061ec3805a5)
- **nav**: réglage du scroll vers un élément en mode lightpad [(651bab7)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/651bab7d916d37458f82f545a9a9daafb493680c)
- **config**: changement proxy cors [(acc2edf)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/acc2edfe49b821d7b4d7588575d208abd21e4c69)

## 5.4.0 (2026-10-16)

### Feat

- **print**: gestion de l'impression du site [(e7aefb4)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/e7aefb445cbff3db1e7f7825b850c90c6a4cd2d9)
- **search**: paramètre search possible dans l'URL pour lancer directement une recherche d'un terme (en mode lightpad) [(d902572)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/d902572a721639cb4057481c5b6a09f39635a5f6)

### Fix

- **removeMenu**: fix pour éviter un bug en cas d'absence de lien vers la page d'accueil [(476bdec)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/476bdec1172cfb71b34bad6e666912f2286818da)

## 5.3.3 (2026-10-16)

### Fix

- **nav**: fix pour la gestion des liens directs vers une section quand on utilise le Latex [(a7d3e4c)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/a7d3e4c4c0cddbd52a57547549265059759526b2)

## 5.3.2 (2026-10-15)

### Fix

- **nav**: suppression des paramètres de navigation interne une fois qu'on les a utilisés pour déterminer l'affichage initial [(3a96313)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/3a96313e21ebf46fb6922525c199346476ffbbd6)
- **nav**: les écouteurs pour le alt+clic sur les titres doivent pouvoir être remis après certains plugins qui changent le contenu et suppriment les écouteurs du départ [(d797aa9)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/d797aa908e2b90aaa151a2752341fd26f714be05)
- **nav**: correctif pour les liens vers une section en cas d'utilisation de codes HTML dans les titres [(5ac17a0)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/5ac17a0a7efa1fb79aa6047808b026cfa82fadb5)
- **css**: titres h3 au premier plan pour éviter les difficultés avec le alt+clic pour récupérer le lien dans le presse-papier [(adcf9aa)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/adcf9aa316800311be968a0333cd117447d4fae0)

### Chore

- refactorisation (extraction de la fonction de normalisation des titres de section) [(07bfe83)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/07bfe8394987b99a70fdaa3b432d2ad59d984083)

## 5.3.1 (2026-10-15)

### Fix

- **scroll**: ajustement du scroll vers une section spécifique [(037a630)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/037a6303e59e83fe278b9cc1a9b6eb22b907eff8)
- **nav**: possibilité d'avoir un lien vers une section avec groupDisplay + une subpart dans cette section [(90f08b8)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/90f08b8eba2d88105c6ee7c717aba21c291214e8)
- **nav**: ajout des liens possibles vers une section avec groupDisplay [(91155ca)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/91155ca3dcd07938e803698b3a59ef3425668ba7)

### Chore

- refactorisation de copySectionLinkToClipboard [(f03a2e4)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/f03a2e48dbc5f618437e246788db8b565681b8a1)
- simplification css [(1fe26e4)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/1fe26e4932eb2e312199c285f242ade471a7680b)

## 5.3.0 (2026-10-15)

### Feat

- **nav**: copie possible du lien vers une section spécifique avec clic+alt sur un titre h2 à h6 [(ff2e342)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/ff2e342d0856fa5580fd39e946a93e840d552961)

## 5.2.0 (2026-10-15)

### Feat

- **nav**: utilisation possible des paramètres dans l'URL pour naviguer vers une section, sous-section, et même partie précise, avec le titre et non l'ID [(0fff9c3)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/0fff9c3a555d2c3d1fd2319bab5482cbde9236fc)

### Chore

- **task**: task build forcé si le fichier script.min.js n'existe pas [(2f51a3f)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/2f51a3f5c2e035e1144221aa45f6a3f02303827b)

## 5.1.2 (2026-10-15)

### Fix

- **css**: scroll-arrow mieux positionnée pour lightpad [(c22ceb8)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/c22ceb8cee155c1d81745720d3967396f59f13ca)
- **css**: h2 avec une largeur un peu plus petite [(9716ebe)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/9716ebe5e4ce27fdb5ed74ae6a1e6b757f5c4a34)
- **css**: amélioration titre h1 + searchBar pour lightpad et thème "light" [(c324e39)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/c324e3956b316fd04d008302b4ab0106c3125970)

### Chore

- **task**: tâche ecma-dist lance une tâche de build de script.min.js si le fichier n'existe pas [(33812e2)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/33812e2a1a67fdb5a409340a96fe55fa82b114ab)
- **rolldown**: ajout d'un watch sur les fichiers dans les plugins pour avoir un livereload aussi quand ces fichiers changent [(dbb3681)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/dbb368176eafe44f59c85076617ab259b9299419)

## 5.1.1 (2026-10-15)

### Fix

- **doc**: référence à Ticképad dans la doc de Lightpad [(82cf214)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/82cf21446f510592a550d44e6205fda6e72004af)
- **plugin**: on attend le CSS de copycode avant de lancer la création des boutons copycode [(4139bb7)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/4139bb7faea0f2653d338a8cca85da5138b061ab)
- **doc**: reformulations dans la doc de Lightpad [(d7c5a92)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/d7c5a92b5acd18f5da45f3558b0f9f4bb0991195)
- **css**: scrollbar et blocs pre améliorés [(b011c7a)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/b011c7ae4fcb4cfc3f96d6866b6707934a4c02ec)
- **plugin**: plugin copycode / le scroll du bloc "pre" ne déplace pas le bouton "copier" [(144aed9)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/144aed98f80678721342fb1877b59aaac44ded60)

## 5.1.0 (2026-10-15)

### Feat

- **css**: thème "light" [(aac7c7f)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/aac7c7f7d14f25aa87027ac8ce69ee03c174f6b7)

### Fix

- **css**: amélioration titres h2 et h3 pour le thème "light" [(4883e5f)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/4883e5fbdc34923a375c38c28a10b4ac559a9507)
- **css**: topPosition de la section remise à 0 si on supprime h2 et h3 via les paramètres URL [(507f391)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/507f391b6c41b3224d0d1596721c7e777d37676a)
- **nav**: on désactive la navigation par le clavier quand on utilise les paramètres dans l'URL pour désactiver les pages h2 ou h3 [(3916ecf)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/3916ecf379a2601af55f9f4e8690d8afcf852d23)
- **params**: possibilité de supprimer aussi les titres h2 avec un paramètre URL (h2=0) [(3b93b8c)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/3b93b8c72c02313c7e2f247ae5fc4023434c0383)
- **admonitions**: correction d'un bug avec les admonitions dans des blocs code [(43e6c26)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/43e6c26b971ac5816a79ef8536c6a13c0249b5e6)
- **admonitions**: gestion des admonitions imbriquées et des admonitions codimd de type spoiler [(147ed1e)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/147ed1e87094cb1c2cb90f76b3106351bc753437)
- **ci_template**: ajout d'une variable SOURCE_FOLDER que l'on peut surcharger pour déployer Markpage à partir d'un dossier de sources Markdown déterminé [(96a9842)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/96a9842c3e6e416c78edc76f879cc72faaf4caed)
- **css**: thème colors - border-radius h3 un peu moins important [(340a15b)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/340a15bc37bc926a0a1a790c210c3e8431a9650d)
- **css**: en mode noColumns, overflow-y pour .sectionContent doit être prioritaire [(75a47a1)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/75a47a10c872fd3858d84643c5a4aeeedfdef1dd)
- **package**: overrides de version pour la sécurité [(cf388ca)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/cf388ca3a8cdd8e9b3ba78740cfec5ee3a307b60)

## 5.0.0 (2026-08-26)

### Fix

- **task**: ajout de la tâche build avant les tests ECMA dans la tâche bump [(efa0e01)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/efa0e011ef5e028746a31a09061d4c91d6a8d1d3)
- **css**: font-family par défaut améliorée (plus standard) [(e1d46e2)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/e1d46e2aa8d29f0da29581603c3a9db4ea047cfc)
- **task**: ajout de la tâche build dans la tâche push pour éviter que les tests Ecma (vérification conformité du build) ne fonctionnent pas [(622df64)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/622df648bce92b56044807038ae5370a72c06d31)
- **css**: fix pour le background de innerBox et backgroundInnerBox en mode "pad" [(d9d7d11)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/d9d7d11348e170a342eb1cbedf9dfee8f7bd12a4)
- **ci_template**: pour le service worker, on change aussi APP_NAME pour mettre le nom du projet + son id [(ca7f1d5)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/ca7f1d5a3d3c807c1aa4651d6195dc2fa3d0361a)
- **ci_template**: erreur sur l'URL du script pour comprimer les assets [(069a5e6)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/069a5e6f729886a3f3511debb13396123f0a92f5)
- **ci_template**: on utilise le sha du commit plutôt qu'une date pour indiquer la version qui force le service worker à se recharger [(0b66f5d)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/0b66f5dfc949ceca58ee87907c574d7d301881e1)
- **css**: body / overflow-y mis sur auto [(f8fc30d)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/f8fc30d2230014857106d4e40870cf47b9f48e82)
- **css**: amélioration pour le style des footnotes [(2652921)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/2652921c944367f5097c2ce1653df0a45e4b7da5)
- **build**: changement de casse pour les noms de certains fichiers [(cb1906e)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/cb1906e2167fba3d13a5d9fb8f833583921f0065)

### Chore

- migration de l'environnement de développement vers JS-template [(f77af5b)](https://forge.apps.education.fr/markpage/markpage.forge.apps.education.fr/-/commit/f77af5b569fa41900e646c744712e81bd506435e)

## 4.23.2 (2026-08-18)

### Fix

- **css**: amélioration du thème par défaut (fond très légèrement grisé, et section principale en blanc)

### Chore

- configuration de Stylelint et corrections des erreurs de lint pour la feuille de style principale

## 4.23.1 (2026-08-18)

### Fix

- **html**: correctifs mineurs pour la validation du HTML avec html-validate

### Chore

- passage de ESlint à OXlint et correction des erreurs les plus importantes
- passage de Prettier à Oxfmt

## 4.23.0 (2026-08-18)

### Feat

- gestion des éléments SELECT pour construire des filtres personnalisés dans le bandeau

### Fix

- **css**: amélioration de l'affichage pour le thème par défaut de Markpage
- gestion de la mise à jour des boutons et des éléments SELECT en fonction de ce qui est écrit dans la barre de recherche
- sur mobile, le bandeau (.banner), par défaut, ne doit pas s'afficher dans tous les cas
- amélioration mode "export" pour forcer ouverture des "details"
- en mode singlePage, on ne doit pas déclencher le mode Lightpad
- possibilité d'obtenir un export SinglePage d'un site avec le paramètre "export" dans l'URL
- amélioration de la gestion du paramètre singlePage (styles CSS dédiés)
- pas besoin de 4 espaces pour faire des sous listes indentées
- amélioration de la gestion des liens internes

## 4.22.0 (2026-05-30)

### Feat

- utilisation possible de Markpage pour afficher une seule page

### Fix

- activation possible du mode "singlePage" dans les paramètres URL
- activation possible du mode "singlePage" dans le YAML
- pour les fichiers Docs, ajout du titre du document comme titre de niveau H1 dans le contenu s'il n'y en a pas déjà
- pas utile de lancer un proxy ou bien d'ajouter ".md" à la fin si on avait une URL déjà valide
- changement de proxy CORS
- amélioration de la gestion des liens internes
- gestion de l'élément visible en cas d'URL qui indique la présence d'une sous-section alors qu'il n'y en a pas
- changement d'URL de l'API de Docs de LaSuite

### Chore

- renommage des fonctions pour supprimer des éléments

## 4.21.2 (2026-05-19)

### Fix

- gestion améliorée des erreurs quand on cherche à convertir des codes iframes
- gestion améliorée du retour en arrière quand on avait ouvert une lightbox
- si l'URL est validée, on ne doit pas essayer d'autres moyens de la fetcher
- amélioration récupération et gestion des paramètres dans l'URL
- résolution problème de conversion des codes iframes  qui était incompatible avec le paramètre maths: true dans le YAML

## 4.21.1 (2026-05-13)

### Fix

- amélioration de la gestion des iframes (surtout dans Markpage)
- utilisation du paramètre yaml dans parseMarkdown
- gestion des erreurs dans resizeElements
- utilisation possible de ?raw dans l'URL pour charger comme source un contenu encodé dans le hash

## 4.21.0 (2026-04-02)

### Feat

- gestion des titres h4 avec la classe .menu et éventuellement la classe .groupDisplay
- **plugins**: plugin pour pouvoir utiliser flashMD (insertion de flashcards)

### Fix

- suppression  attribut "disabled" dans les listes de tâches
- prise en compte titres h5 et h6 dans le décalage de niveau des titres en cas d'utilisation de {.menu} dans un titre h4
- **css**: affichage améliorée sur mobile des titres h3
- **css**: affichage amélioré pour lightpad en mode 1 colonne sur mobile
- **lightpad**: amélioration affichage du bandeau et des tags sur petit écran

### Refactor

- déplacement des fonctions de redimensionnement dans un dossier et des fichiers à part

## 4.20.0 (2026-03-14)

### Feat

- **processMarkdown**: gestion des fichiers hébergés sur Docs de La Suite numérique

### Fix

- **yaml**: tailleColonnes pris en compte à partir de 1000px de largeur
- **markdown**: amélioration notes de bas de page
- **css**: padding plutôt que margin pour le titre des admonitions
- **css**: ajustement hauteur editorWrapper
- gestion de tailleColonnes dans le yaml quand on n'a pas de titres h2 dans Lightpad

## 4.19.0 (2025-12-18)

### Feat

- **ui**: regroupement possible des tags pour la barre de recherche avec AND ou OR, grâce à l'attribut "data-logic"
- **ui**: barre de recherche - utilisation possible d'opérateurs logiques AND et OR, avec éventiuellement des parenthèses imbriquées

### Fix

- **css**: affichage multiligne de tags avec data-logic
- **css**: affichage corrigé pour les tags sur petit écran
- **ui**: si on supprime le menu du bas dans le footer, le footer doit être transparent
- pas d'essai d'ajout de l'extension .md si elle existe déjà dans la source
- si on utilise yaml.include et qu'un fichier n'existe pas, on évite une boucle et on renvoie un contenu vide pour ce fichier

### Chore

- refactorisation de la gestion des tags pour la recherche

## 4.18.1 (2025-12-09)

### Fix

- recherche des tags corrigée pour les mots composés
- dans l'éditeur en ligne, highlight pour les propriétés "bandeau" et "autofiltres" dans le YAML
- récupération du yaml dans l'éditeur en ligne également

### Chore

- fonction à part pour tester si on est en mode Lightpad

## 4.18.0 (2025-11-27)

### Feat

- possibilité de partager son site en mode éditable avec editor: true dans le YAML et le paramètre ?editor dans l'URL
- possibilité de personnaliser le favicon dans le YAML

### Fix

- **css**: html pas de max-height, pas d'overflow-y pour lightpad
- documentation de la configuration du favicon dans le YAML

## 4.17.8 (2025-11-18)

### Fix

- **ui**: amélioration affichage (pas de barre de scroll + pas de flèche vers le bas non nécessaires sur la page d'accueil)
- **css**: amélioration footer (taille police selon taille écran)
- **css**: petites améliorations du thème par défaut (liens, taille h3 …)

## 4.17.7 (2025-11-09)

### Fix

- **css**: amélioration CSS footer
- possibilité d'utiliser "include" dans le yaml même dans le fichier index.md
- meilleur affichage du footer et gestion du Latex dans les titres de section ou sous-section

## 4.17.6 (2025-11-06)

### Fix

- **ui**: paramètre "searchbar=0" dans l'URL pour cacher la barre de recherche
- **css**: titre admonitions - petite amélioration
- **css**: style pour les admonitions amélioré (comme pour ChatMD)
- gestion du Latex multilignes

## 4.17.5 (2025-10-22)

### Fix

- gestion du Markdown dans un bloc div => pas pour les balises div dans un bloc de code
- test pour savoir si on est sur le site Lightpad plus précis
- CSS pour les boutons de navigation (pointeur de souris)
- CSS des boutons de navigation dans la feuille générale de style et non pas dans la feuille pour l'option oneByOne
- correction bug en cas de lien au format Markdown dans une note de bas de page

## 4.17.4 (2025-10-01)

### Fix

- refactorisation des événements pour l'éditeur et ajout d'un événement pour détecter si on ferme la fenêtre (afin de ne pas perdre le contenu de l'éditeur par erreur)
- éditeur en ligne - délai plus important pour mettre à jour le contenu (sinon il y a du lag)
- gestion de la propriété YAML "tailleColonnes" dans l'éditeur en ligne
- pour l'éditeur en ligne, pas de réinitialisation du contenu du titre s'il n'a pas changé
- **markpage**: border-radius pour les titres h3 dans le thème de base

## 4.17.3 (2025-09-28)

### Fix

- ajout d'un bouton pour copier le contenu dans l'éditeur en ligne
- suppression  du paramètre "editor" dans l'URL. Permet de sortir du mode édition si on y est arrivé via une URL contenant le paramètre "editor"

## 4.17.2 (2025-09-28)

### Fix

- on ne recrée pas le container pour la lightbox si il existe déjà (fix pour l'éditeur en ligne)
- possibilité d'utiliser "lightpad: true" dans l'éditeur en ligne
- lancement de l'éditeur en ligne également avec le paramètre"editor" dans l'URL
- defaultMD pour l'éditeur en ligne en mode Lightpad

## 4.17.1 (2025-09-28)

### Fix

- reset du YAML aux valeurs par défaut quand on lance l'éditeur en ligne
- vérification du contenu de l'éditeur avant de lancer la conversion en site Markpage
- plugin copycode sous forme de fonction appelée dans handleMarkpage (permet l'utilisation avec l'éditeur en ligne)
- dossier "addOn" renommé en "plugins"
- loadScript & loadCSS : vérification si le script ou le CSS existent avant de le charger
- "addOns" renommé en "plugins" dans le yaml
- coloration syntaxique pour le yaml dans l'éditeur en ligne
- minification style editor.css

## 4.17.0 (2025-09-27)

### Feat

- ajout d'un éditeur en ligne

## 4.16.0 (2025-09-24)

### Feat

- **lightpad**: propriété "tailleColonnes" dans le YAML pour personnaliser la taille de chaque colonne (en pourcentage, pixel, ou autre expression en CSS).

### Fix

- **ui**: résolution du bug de couleur du titre après retour à la page initiale dans certains cas
- ajout de l'option strikethrough pour permettre d'avoir du texte barré en Markdown

## 4.15.1 (2025-09-20)

### Fix

- **processMarkdown**: gestion des erreurs de Katex
- **ui**: gestion du Latex dans le message initial
- **ui**: gestion des attributs génériques dans les titres de niveau 2 et 3

## 4.15.0 (2025-09-16)

### Feat

- addOn "titleLinks" pour pouvoir copier un lien vers une sous-section (titres niveaux 4, 5 et 6)

### Fix

- si on utilise un proxy Cors pour la source, on n'ajoute pas ".md" à la source
- ajout de l'extension .md avant l'utilisation d'un proxy CORS
- addOn titleLinks - résolution du cas où il n'y a pas de préfixe avant le textFragment (pas de contenu avant le titre)
- addOn titleLinks - résolution problème si suffixe ou préfixe textFragment contient "-"
- addOn titleLinks - précision du textFragment avec un préfixe et un suffixe (contenu avant et après le titre)
- addOn titleLinks - message pour prévenir que le lien a été copié
- CSS cursor pointer sur les titres h4, h5, h6 si on utilise l'addOn titleLinks

## 4.14.1 (2025-08-31)

### Fix

- processYAML aussi sur le fichier source par défaut index.md
- processYAML => await setTheme

## 4.14.0 (2025-08-27)

### Feat

- propriété include dans le YAML pour pouvoir répartir la source du site Markpage dans plusieurs fichiers

### Fix

- pas de proxy Cors si on utilise un fichier source sur une forge avec ajout automatique de l'extension ".md"
- refactoring du fetch des données source

## 4.13.0 (2025-07-18)

### Feat

- ajout des tâches en Markdown

### Fix

- possibilité d'utiliser Kroki dans le message initial
- handlClicks doit être relancé pour certains addOns
- paramètres dans l'URL des boutons de navigation
- bouton de navigation maintenant cliquables sur toute la longueur
- lien vers l'exemple Lightpad avec des tags

## 4.12.1 (2025-06-16)

### Fix

- changement de l'historique de l'URL avant de faire changeDisplayBasedOnParams
- gestion de la navigation si on utilise des footnotes

## 4.12.0 (2025-06-16)

### Feat

- gestion des notes de bas de page

### Fix

- classe iframe ChatMD
- adjustHeight amélioré si bandeau + petit écran

### CI

- fix erreur de récursivité dans le template de déploiement
- création d'un template pour déployer Markpage dans un autre dépôt

## 4.11.0 (2025-06-03)

### Feat

- ajout automatique de l'extension .md au nom de fichier si le fetch a échoué une première fois
- **addOn**: addOn pour ChatMD

### Fix

- résolution d'un problème avec adjustHeight en cas d'utilisation d'un bandeau
- **ui**: sur petit écran, le scrollTo après clic ne doit avoir lieu que si on vient de fermer le conteneur des boutons de filtre
- **css**: blocs pre sur petits écrans : white-space = pre-wrap

### CI

- ajout de tous les fichiers du dossier addOn

### Chore

- confiuration commitizen

## 4.10.0 (2025-05-19)

### Feat

- **ui**: addOn "highlight" pour la coloration syntaxique
- **ui**: ajout d'une flèche s'il faut scroller pour afficher la suite

### Fix

- **markdown**: détection des admonitions dans des blocs de code améliorée
- **ui**: détection du swipe améliorée
- **ui**: vérification de l'existence de textFit avant de l'appliquer
- **CSS**: marge verticale pour les boutons sur la page d'accueil
- **CSS**: pre et code pour petits écrans
- URL sécurisée pour redirectToUrl
- fonction pour les redirections : setUpRedirectListener()
- gestion de l'input de redirection vers une URL : plus générale
- source par défaut dans le fichier index.md pour Markpage et indexLightpad.md pour Lightpad
- lightbox plus large et plus haute, croix de fermeture plus grande

### Build

- update package-lock.json
- script de build avec npx

### Chore

- mise à jour version
- .editorconfig et configuration commitizen
- configuration Taskfile

## 4.9.0 (2025-04-18)

### Feat

- feat: lightbox pour des liens en iframe

### Fix

- fix: amélioration affichage recherche notamment avec autofiltres + petits écrans
- fix(lightpad): gestion banner plus universelle  (même si pas d'autofilters)
- fix(lightpad): bandeau en position fixed sur grand écran
- fix(lightpad): tri boutons filtre / sans casse & accents
- fix(lightpad): mots composés dans boutons de filtre
- fix: pas de lightbox pour les images qui renvoient vers un lien
- fix(lightpad): autofilters + beaucoup de filtres
- fix: searchText / recherche dans titre seulement
- fix: conflit entre boutons de filtres et Latex
- fix: test si yaml avant d'utiliser une propriété du yaml
- fix(lightpad): bandeau plus petit sur petit écran
- fix: calcul headerHeight dans adjustHeight
- fix: pas de loading lazy pour l'image dans le titre
- fix: tri des tags en prenant en compte ordre numérique
- fix: effet hover sur bouton de filtre seulement sur grand écran
- fix(lightpad): adjustHeight / prise en compte de la taille du titre de colonne
- fix: petit ajustement pour adjustHeight
- fix(lightpad): adjustHeight si lightpad + bandeau avec bcp de contenu
- fix(lightpad): CSS bandeau / minimum pour marginTop
- fix(lightpad): CSS useBanner avec colonnes dans le contenu
- fix: CSS tags margin-bottom
- fix: calcul textFit pour titre à refaire après chargement images dans header
- fix: interactive-widget=resizes-content
- fix: accès avec tab au champ de recherche
- style: retour à la ligne inutile
- fix(lightpad): CSS si boutons filtres sur plusieurs lignes

## 4.8.0 (2025-03-20)

### Feat

- feat(lightpad): option autofiltres dans le yaml

### Fix

- fix: amélioration barre de recherche petit écran
- fix(lightpad): boutons recherche // searchInput
- fix(lightpad): recherche de termes combinés compatible avec un mode sans colonnes
- fix: conflit admonitions / genericAttributes
- fix: updateTitleVisibility / imageInTitle
- fix(lightpad): utilisation possible de "non" dans yaml.bandeau

## 4.7.0 (2025-03-19)

### Feat

- feat(lightpad): yaml.bandeau pour utiliser initialMessage dans Lightpad (et permettre notamment d'avoir des filtres)

### Fix

- fix: CSS pour les tags
- fix: prettier-ignore pour éviter un bug pour les couleurs avec accents
- fix: CSS pour le fond sur écran de taille moyenne
- fix(lightpad): CSS quand il n'y a pas de colonnes, mais que des capsules

## 4.6.0 (2025-03-19)

### Feat

- feat: gestion des tags avec easyGenericAttributes (--tagColor: text--)

### Fix

- fix: Esc dans searchInput nous fait sortir du champ (blur)
- fix(pad): recherche améliorée (pas d'affichage des capsules si pas de résultat)
- fix: clic en dehors de searchInput nous fait sortir du champ (blur)
- fix: navigation par les flèches désactivée si on est dans un champ texte
- fix: la recherche doit cacher les contenus non pertinents marqués visibles suite à la navigation au clavier
- fix: bug dans getCSScolor (typo + nom de couleur à mettre en minuscules)

## 4.5.0 (2025-03-17)

### Feat

- feat: utilisation des boutons dans #initialMessage pour filtres de recherche

### Fix

- fix: meilleure gestion markdown sans titres h2, ou avec seulement un titre h2
- fix(addOns): setInterval plutôt que setTimeout pour tester si l'addOn existe
- fix: amélioration gestion easyGenericAttributes
- fix: la recherche inclut le ALT des images
- fix(CSS): h4/h5/h6 img
- fix(CSS): compatibilité avec flipbook (hr:last-child/display:none)
- fix(lightpad): attribution des exemples
- fix: removeTagsFromString / ne pas supprimer le contenu dans les balises

## 4.4.0 (2025-03-11)

### Feat

- feat: meilleure gestion corsProxy (ajouté que si échec)

### Fix

- fix: test si input existe avant d'utiliser redirectoToUrl(urlInput)
- fix(lightpad): précisions dans “Comment ça marche ?” / URL fichier
- fix(lightpad): ajout des auteurs pour les exemples
- fix: test isLightpad plus strict
- fix(lightpad): CSS ol & ul / margin-left

### Docs

- docs: précisions fichier README
- docs: fichier CONTRIBUTING.md

## 4.3.0 (2025-03-10)

### Feat

- feat(lightpad)!: nom du thème classique =&gt; digipad
- feat(lightpad): boutons pour appliquer chaque thème au pad par défaut

### Fix

- fix(lightpad): optimisation svg
- fix(lightpad): simplification logo
- fix(markpage): setInterval pour tester window.katex avant  convertLatex
- fix(lightpad): suppression de "br" dans le titre
- fix(lightpad): CSS .textFitted padding-right sur grand écran
- fix(lightpad): textFit minFontSize:16px
- fix(lightpad): CSS .textFitted padding-x
- fix(lightpad): Exemples de pads
- fix(lightpad): liens classiques pour choisir un thème
- fix(lightpad): typos
- fix(lightpad): Liens dans la partie "Crédits"
- fix(lightpad): "Modèle", plutôt que "Exemple"
- fix(lightpad): remove loading "lazy"
- fix(lightpad): image Brigit&Komit: loading Lazy
- fix(lightpad): suppression couleur inutile

## 4.2.1 (2025-03-09)

### Fix

- fix(lightpad): image Brigit et Komit en svg
- theme digipad changé en classique et mis à jour
- style digipad
- chore: suppression ancien thème digipad.css
- feat(pad) affichage de la searchbar même sur petit écran
- style: lint js & CSS
- fix(lightpad): explications pour les encadrés + vidéo dans un encadré (optimisation)
- perf(touchListeners): ajout de l'option passive=false
- fix(lightpad): CSS uniformisés selon les tailles d'écran (titres h2 et h3)
- fix(lightpad): textFit déplacé en fin de handleMarkpage
- fix(lightpad): CSS cursor grab
- fix(lightpad): marges colonnes
- fix(markdownToHTML): pas de soulignement dans le bloc code
- fix(lightpad): CSS colonnes
- mise à jour thème Digipad
- fix: explications pour l'addOn copycode
- fix(HTML): classe plutôt que ID pour subSection-ID
- fix(lightpad): scrollTop toujours à 0 et en mode "instant".
- fix(lightpad): explications pour les thèmes
- fix(lightpad): thème classique =&gt; couleur de fond
- fix(lightpad) scroll dans colonne avec timeout (sinon pas de scroll si on arrive directement avec un lien vers une capsule particulière)
- style digipad
- fix(lightpad): suppression de l'image pour afficher du code (remplacée par du Markdown)
- refactor: ajout d'un trim() pour éviter espaces inutiles
- improvement(lightpad): CSS amélioré pour les images
- feat(images): possibilité de ne pas avoir un loading lazy pour les images si on utilise une balise HTML avec l'attribut src qui n'est pas en premier
- improvement(lightpad): images centrées dans les capsules
- perf(lightpad): optimisation image & iframe page accueil
- fix(lightpad): clearInterval avant d'appliquer textFit
- fix(markpage): CSS pre pour que l'addOn copycode ne crée pas de décalage
- fix(lightpad): h1 height pour petits écrans
- fix(lightpad): searchBard position fixed
- chore: ajout build
- fix(pad): resize event =&gt; test si window.textFit avant de l'utiliser
- fix(lightpad): image en svg plutôt qu'en png
- fix:  CSS input margin-left (sinon débordement outline)
- ci: ajout des images dans assets
- fix(lightpad): typo oubli des majuscules dans nom image
- fix(lightpad): couleur rouge -&gt; contraste meilleur
- fix(addOn) copycode / contraste des couleurs du bouton
- fix: ajout width et height sur image page d'accueil
- fix(lightpad): Message pour copier le lien vers le fichier Markdown
- fix(lightpad): image utilisation CodiMD (réf à Lightpad plutôt que Markpad)
- build
- perf(lightpad): dimensions du logo sur la page d'accueil
- perf(lightpad): dimensions image page d'accueil
- fix(lightpad): alt de l'image sur la page d'accueil
- perf(lightpad): dimensions de l'image
- fix(lightpad): CSS border-radius pour h3
- Acceptation complète des changements de main

## 4.2.0 (2025-02-13)

### Feat

- feat(search): recherche de plusieurs termes possible
- feat(parseMarkdown) : possibilité d'utiliser du Markdown dans des commentaires HTML

### Fix
- refactor(lightpad): styles CSS lightpad dans fichier lightpad.css
- style(lightpad):  CSS .noColumns pour les petits écrans
- fix(lightpad): meilleure gestion du scrollToElement
- fix(search): si pas de sous-section, on utilise le contenu dans .noSubSections et comme titre le titre h2
- fix(lightpad): scrollableElement différent si mode noColumn
- application du ticket : thème Lightpad
- style(lightpad): document.title = Lightpad par défaut si on est dans le mode lightpad
- fix(lightpad) yaml.linkToHomePage désactivé si on est sur lightpad

## 4.1.0 (2025-02-11)

### Feat

- feat(lightpad): noColumns
- feat(search): removeTagsFromString avant de faire la recherche

### Fix

- fix(easyGenericAttributes): pas d'application de la couleur si on est dans un bloc code
- style(lightpad): h1 img nolightbox

## 4.0.0 (2025-02-10)

Montée de version majeure : la fonction pad devient « Lightpad »

### Refactor

- refactor(appName): switch to Lightpad

## 3.2.2 (2025-02-10)

### Fix

- Markpad: ajout redirectToUrl
- Amélioration de la lightbox
- Police de base : Helvetica, Arial, sans-serif
- markpad: fix scroll avec souris
- setInterval pour textFit, pour aller plus vite
- fix(searchResult): cas où le résultat est dans une section où il n'y a pas de sous-section
- pad: CSS grands écrans (police et colonnes + grandes)
- fix: redirect dans markpad
- timeout plus important pour lightbox
- fix: cas où addOns &gt; 2
- perf(markpad-homepage): iframe loading lazy
- remove console.log

## 3.2.1 (2025-02-10)

### Fix

- Contenu par défaut pour Markpad
- fix: gestion classe type display (homepage, section, subsection)
- Markpad: adaptation automatique taille titre h1
- markpad: h1 gestion textFit + logo dans le Markdown
- fix: gestion scroll left si navigation clavier/clic
- CSS: scroll-snap pour petits écrans
- markpad: CSS / image/h1
- markpad: textFit sur title en cas de resize
- fix: gitlab-ci pour addOns

## 3.2.0 (2025-02-09)

### Feat

- Gestion easyGenericAttributes + noms de couleurs FR
- détection isMarkpadWebsite: sur markpad, on utilise le mode pad

### Fix

- markpad: gestion searchBar
- logo markpad
- markpad: search possible sur titre colonne seulement
- markpad: CSS petits écrans
- markpad: police de base plus grande
- fix: search si une seule subsection
- pad: CSS / ul, ol + h1
- pad: fix CSS background
- Lien page d'accueil : aria-label
- markpad: searchBar position fixed
- markpad: always adjustHeight
- markpad: CSS fond petits écrans
- markpad: fix position titres h2
- markpad: h1.textContent par défaut
- fix: copies de tous les fichiers svg

## 3.1.0 (2025-02-07)

### Feat

- pad: gestion scroll avec clic maintenu sur la souris
- propriété yaml.markpad
- lightbox: désactivation possible sur une img avec URL?nolightbox

### Fix

- pad & padscroll =&gt; CSS h1
- pad: suppression style oneByOne
- pad : déplacement autorisé si clic sur "h3 a"
- pad: CSS pre
- pad: CSS .subSection.visible
- img avec ?nolightbox : pas de cursor:pointer
- pad: CSS iframe maxHeight
- pad: CSS h1
- pad: h3 align center

## 3.0.1 (2025-02-07)

### Fix

- option pad : sur petit écran aussi
- Gestion des attributs génériques : pour les éléments inline également
- option padScroll
- pad : resizeSectionContentElements automatique si resize
- fix: markdown dans blocs code
- Amélioration thème colors
- paramètre URL: padscroll
- fix: thème colors / background html & box-shadow main
- CSS pad : font-size, pre …
- fix: resizeContentElements si image initialMessage
- pad: lightbox par défaut
- Paramètre URL : pad=1 pour voir son site avec le thème pad
- fix: border-width h3 si pad & thème color
- fix: params padscroll CSS
- pad: image max-width:100%
- CSS pad : .displayHomepage h2 a:hover
- pad: taille colonnes
- fix: ajout des styles minifiés dans public/css/

## 3.0.0 (2025-02-06)

Montée de version majeure : Markpage intègre la fonction de pad

### Feat

- YAML: option pad

### Fix

- CSS thème colors : 2e version
- fix: 2 élements urlInput + balises dans index.html
- icône pour homepage
- thème CSS colors: .displayHomepage blockquote
- CSS thème colors : h4 (éviter apparence bouton cliquable)
- resetIframe : seulement des iframes de la page précédente
- CSS footer en cas d'overflow
- Input URL : sur page d'accueil
- Plus besoin de la classe isVideo pour arrêter les vidéos dans des iframes
- CSS thème colors : fix background-color h3
- CSS footer: meilleure prise en compte petits écrans
- CSS lightbox : image w&h
- Défilement via swipe : seulement dans innerBox (permet défilement footer)
- fix pour admonitions sans titres
- iframe: max-width
- CSS h3 width
- Suppression des balises HTML dans le titre
- fix admonition : balise "p" vide avant certains encadrés
- CSS img maxWidth
- typo
- eslint-disable-next-line no-unused-vars
- CSS thème colors: footer a color
- fix erreur type NodeList&gt;array

## 2.5.2 (2025-01-16)

### Fix

- suppression regex lookbehind (?&lt;!#) pour plus de compatibilité
- addOn copyCode: zindex footer +  style pre
- openLinksInNewTab : pas pour les liens internes
- explication ?nolightbox pour désactiver lightbox pour un PDF

## 2.5.1 (2025-01-16)

### Fix

- lightbox: amélioration cas PDF + gestion retours en arrière
- Gestion des iframes avec des vidéos
- Ouverture des liens dans nouvel onglet (sauf navigationLink & lightbox)
- ajustement taille lightbox

## 2.5.0 (2025-01-14)

### Feat

- add-on : Copycode
- lightbox : aussi pour les fichiers PDF

### Fix

- fix : addOns dans dossier addOn
- typo copycode
- corsProxy : changement URL

## 2.4.1 (2024-12-15)

### Fix

- CSS pour les tables
- Explications utilisation text2quiz
- shortcut / dossier éthique animale
- cursor: pointer pour details & img avec lightbox
- déplacement dans dossier addOn des scripts addOns
- shortcut dossier ethique environnementale
- intégration text2quiz : fond transparent & taille iframe
- css iframeText2quiz sur petit écran
- Thème colors : background-color
- Ajustements CSS thème colors (heights)
- Thème colors: iframeText2quiz background-color
- CSS overflow-wrap
- typo
- addOn Text2quiz : pas d'affichage du titre de la question
- ajout js/externals/text2quiz.js dans .public

## 2.4.0 (2024-11-03)

### Feat

- addOn : Intégration avec text2quiz
- Gestion du Markdown dans un bloc div
- Input pour entrer URL fichier MD et avoir redirection vers rendu Markpage

### Fix

- fix fonction showdownExtensionAdmonitions
- Meilleure gestion liens internes
- bloc code inutile à la fin
- fix typo boutons navigation
- nouveau logo : dessin plus grand
- fix premier caractère initialMessageContent
- external js dans .public/js/externals
- typo

## 2.3.0 (2024-10-28)

### Feat

- addOn: lightbox
- Gestion addOns + addOn: kroki
- Possibilité d'utiliser des liens relatifs pour les images avec pathImages

### Fix

- Explications addOns
- réorganisation présentation options plus avancées : Thèmes et Styles CSS
- amélioration explications add-ons
- typo & commentaires
- ajout d'exemples d'utilisation de Markpage
- Ajout exemple cahier de textes

## 2.2.0 (2024-10-26)

### Feat

- changement possible du thème dans paramètres URL
- theme: colors
- gestion fichiers hébergés sur pad gouv

### Fix

- CSS : fix sélection section et pas sous-section
- thème colors : généralisation  (nombre de sections &gt;5 OK)
- function setTheme
- variables pour les couleurs
- thème colors : fix css background-color  h3
- suppression commentaires
- CSS pour le fond
- Fix pour l'utilisation de "\\"" en Latex
- explications sous-titres
- admonitions : background-color
- explication paramètre ?theme
- Explications styles CSS personnalisés
- navButtons : remove emojis
- fix supprimé pour conversion tableaux markdown
- explication pour thème personnalisé dans yaml
- thème colors : image homepage CSS
- ajout thèmes dans public
- build / admonitions
- admonitions : margin bottom

## 2.1.0 (2024-10-10)

### Feat

- Gestion thèmes personnalisés (yaml : theme)

### Fix

- prettier showdown
- add emojis
- swipe: toujours activé / remplacé par paramètre oneByOne
- gestion iframes : dans changeDisplayBasedOnParams
- fix handleClicks : gestion params
- Meilleure gestion du scroll automatique
- descriptif "Pour contribuer"
- suppression code inutile : listener popstate
- remove min-height: 90vh pour main
- gestion sous-titres h2
- CSS / sous-titres h2
- meilleure gestion admonitions
- fix navigation vers iframe : force reload
- Fix linkToHomePage (renvoyait à URL générale markpage)
- Explications pour balise span dans h2
- fixImageDimensionsCodiMD
- listener popstate : navigation via historique navigateur
- fix: begin{align*} dans Latex
- click linkToHomePage =&gt; change aussi l'URL affichée
- fix bug retour en arrière page accueil : juxtaposition
- reformulation
- js-yaml: import seulement de "load"
- CSS linkToHomePage
- CSS - footer span caché (précisions ds titres h2)
- fix typo visibleElement
- fix navigation retour vers dernière sous-section de la section précédente
- CSS / h3 a:empty : "…"
- CSS / subSectionContent : top/bottom
- CSS fix .subSectionContent max-height
- CSS: body / margin bottom
- CSS .subSectionContent : padding-top

## 2.0.1 (2024-08-15)

### Fix

- décomposition en modules de handleMarkpage
- fix yaml / swipe
- config rollup pour minifier swipe.css également
- load swipe css : le plus tôt possible
- logo en svg
- markpage-logo.svg &gt; favicon.svg
- prettier : ignore minified files
- markpage-logo.svg en tant que favicon
- swipe minified

## 2.0.0 (2024-08-14)

Montée de version majeure : réécriture importante du code de manière modulaire avec Rollup pour la compilation

### Refactor

- refactoring: modules + Rollup

## 1.9.0 (2024-07-15)

### Feat

- gestion des fichiers hébergés sur codiMD / hedgedoc / digipage
- gestion fichiers sur Framapad
- gestion source sur Digidoc

### Fix

- Amélioration CSS pour mobile
- réorganisation code gestion moveNextOrPrevious
- CSS : amélioration background (tons bleus comme chatMD)
- Amélioration du CSS pour les écrans plus larges
- Changements exemple initial (notamment liens vers la ForgeEdu)
- CSS différent pour h1 & h2 quand noSearchBar et petit écran
- box-shadow CSS + padding noSubsections
- Petites améliorations CSS
- gestion shortcut avant autres traitements URL
- typo
- CSS pour les liens et les blocs de code sur mobile
- CSS background-color : retour à une couleur moins bleue
- CSS: fix bug mode landscape sur portable
- fix bug .subSectionContent calcul max-width
- CSS (écrans larges) si beaucoup de contenu dans une sous-section
- CSS: overflow-x hidden

## 1.8.0 (2024-05-09)

### Feat

- Possibilité de désactiver la navigation par swipe

### Fix
- Sur mobile : seule la sous-section active est visible + boutons de navication + barre de progrès
- Ajout : historique de navigation si moveNextOrPrevious
- ajout de commentaires
- changement sens swipe

## 1.7.0 (2024-05-07)

### Feat

- Ajout navigation avec swipe
- Navigation clavier

### Fix
- fix bug retour page d'accueil

## 1.6.0 (2024-05-06)

### Feat

- Gestion éléments soulignés et surlignés en Markdown
- ajout paramètre menu ds URL pour pouvoir le cacher
- paramètre h3 dans l'URL pour pouvoir cacher les titres h3
- quand ?h3=0, ajouter contenu titre h3 en haut de la page
- Possibilité de mettre du markdown dans le titre et les titres de sections & sous-sections

### Fix

- Explications du fonctionnement de Markpage
- CSS: styles admonitions
- CSS : meilleur gestion petits écrans
- Pas de transformation des admonitions dans un bloc code
- Images dans les titres de sous-sections : classe .large
- définition des variables yaml : avant getMarkdownContent()
- aside dans les titres h2 et les liens dans le footer + max-width footer a
- Pas de generic attributes dans un bloc code
- CSS pour "pre"
- Lien vers la sous-section : inclure l'image
- CSS: pre max-width pour les petits écrans
- CSS: img max width 100% petits écrans
- simpleLineBreaks & gestion tableaux en Markdown
- CSS: img max-width pour petits écrans
- typo
- Pas de split sous-sections si titre h3 dans élément code
- fix showdownExtensionGenericAttributs : regex
- set document.title

## 1.5.0 (2023-12-16)

### Feat

- Affichage possible d'un lien supplémentaire vers la page d'accueil

### Fix

- yaml: dans les styles, fix pour la présence du caractère #

## 1.4.0 (2023-12-16)

### Feat

- yaml: possibilité de désactiver la barre de recherche
- defaultMarkpage : plus besoin de blockquote
- aside pour les sous-titres + aside aside pour les sous-sous-titres
- gestion des admonitions avec collapsible =&gt; balise details

### Fix

- CSS: maxWidth défini dans root
- CSS: h2 & h3
- Ajout classe noSubSections
- CSS: meilleure gestion width/maxWidth
- CSS: #initialMessage padding
- fix: admonition end tag + css admonitionContent
- CSS: ajout classe .center
- CSS: fix footer
- fix scroll automatique pour les sections sans sous-sections
- CSS: h3 img - contain plutôt que cover
- CSS: fix footer position bottom
- typo nom fichier markpage-logo.png
- Si source sur CodiMD : suppression du # à la fin
- CSS: h2 margin-top pour petits écrans

## 1.3.1 (2023-12-13)

### Fix

- extension showdon: gestion des admonitions
- Message initial : pas nécessairement un blockquote
- Amélioration CSS : subSectionContent (max-width)

## 1.3.0 (2023-12-13)

### Feat

- Gestion des generic attributes dans le markdown

### Fix

- Amélioration CSS : h3 (display flex)
- Amélioration styles : h3
- Améliorations CSS : h2, h3, img (+ petits écrans)
- Fix test présence sous-sections dans parseMarkdown & createMarkpage
- Fix affichage par défaut de la première sous-section
- ajustement CSS en cas de sous-section longue

## 1.2.2 (2023-12-11)

### Fix

- displayResults: CSS
- Ajout backgroundInnerBox en cas de dépassement du contenu d'une sous-section
- Escape pour sortir de la barre de recherche
- fix SearchText
- fix changeDisplayBasedOnParams

## 1.2.1 (2023-12-11)

### Fix

- displayResults: HTML+JS
- nommage id html =&gt; initialMessage & searchInput
- constante subSectionsData
- typo label searchInput
- fix affichage par défaut première sous-section

## 1.2.0 (2023-12-10)

### Feat

- gestion yaml + scripts en local
- searchBar : html & CSS
- Affichage par défaut de la première sous-section pour chaque section

### Fix

- fix gestion des maths
- sous-titres sousSections: h3 span
- amélioration css : footer & h1 petits écrans
- CSS petits écrans + windowScroll smooth
- Ajout auto subsec=1 ssi il existe des sousSections
- fix window Scroll quand subsec=1
- Message d'erreur : problème URL ou syntaxe
- fix windowScroll (check params not undefined)
- petits écrans font-size h2
- fix windowScroll petits écrans / linkTo subSection
- fix footer margin-bottom
- petits écrans: height footer

## 1.1.0 (2023-12-10)

### Feat

- Gestion retours en arrière dans l'historique web

### Fix

- page d'accueil
- favicon +  logo

## 1.0.0 (2023-12-10)

- Initial commit
