# 5.20.1 — 13 décembre 2026

- Retrait de France Travail Simulator et de BagaWorld.

# 5.20.0 — 13 décembre 2026

- France Travail Simulator : 24 rendez-vous réécrits, trois objectifs de permanence, conséquences et fins selon vos décisions, objets interactifs, animations et bande-son originale.

# 5.19.0 — 13 décembre 2026

- France Travail Simulator : cinq rendez-vous par permanence, six visiteurs, dix-huit situations, un standard et une bannette de dossiers urgents.

# 5.18.0 — 17 novembre 2026

- BagaWorld, combats :
  - Nouvelle carte de combat tactique, comme dans Dofus : on est transporté sur un plateau au thème de la zone (prairie, plage, bois, collines, trône, ville), en damier, avec son décor autour. 11 × 15 cases, cadré automatiquement entre le haut de l’écran et la barre de sorts. Pincer pour zoomer, glisser pour se déplacer quand on a zoomé.
  - Corrigé : le personnage faisait un aller-retour en se déplaçant.
  - Corrigé : après un premier lancer, toute la barre de sorts restait grisée ; les sorts à 2 ou 3 lancers par tour se relancent bien (le nombre de lancers restants s’affiche sur le bouton).
  - Avec un sort sélectionné, toucher en dehors de la zone de tir annule le sort.
  - Toucher un combattant ouvre sa fiche : PV, PA, PM, résistances, effets en cours, et ses sorts (qu’on peut ouvrir un par un).
  - Les monstres contournent les obstacles au lieu de rester bloqués derrière.
  - Le bouton « Fin du tour » clignote quand il ne reste plus rien à jouer.
- BagaWorld, exploration :
  - Vue moins plongeante, toujours de dessus.
  - Toucher un groupe de monstres affiche sa composition (niveaux, PV, PA, PM, résistances) et sa dangerosité, avec un bouton « Attaquer ».
  - Sac, caractéristiques, métiers, sorts, quêtes, carte et ateliers s’ouvrent en plein écran.
  - Carte du monde avec les points d’intérêt (quêtes à prendre et à rendre, Bagaaps, donjon, boutiques, maîtres de métier, trône, statue, membres du groupe). Toucher un lieu donne son nom, le toucher deux fois y emmène à pied.
  - Les fiches de sorts (onglet Sorts et fiches de combattants) ont un bouton Retour, la zone d’effet et le niveau de déblocage.

# 5.17.0 — 17 novembre 2026

- BagaWorld, étape 3 :
  - 4 métiers à apprendre gratuitement auprès de leur maître, à côté du Bagaap de chaque zone : Bûcheron (Josette, Bois des Champis), Mineur (Gros Léon, Collines), Herboriste (Tata Ortie, Prairie), Pêcheur (Papi Marcel, Plage). Niveaux 1 à 30.
  - Récolte en touchant les ressources dans le monde : arbres (frêne, pin, palmier), rochers (cuivre, fer), buissons, fleurs et champignons, rivière et mer (goujons, sardines). Les ressources repoussent au bout d’une minute ou deux ; les meilleures demandent un niveau de métier.
  - Ateliers chez les maîtres : 17 recettes (planches, lingots, arcs, bâtons, épées, dagues, anneaux, collier, potions, brochettes, soupe, ceinture, et la Clé moisie du donjon). Onglet « Métiers » dans le panneau ⭐.
  - Panoplies : porter plusieurs pièces d’un même ensemble donne un bonus (Moutoufou, et la nouvelle panoplie du Champidou, jusqu’à +1 PM).
  - Donjon : la Grotte du Champidou, au fond du Bois des Champis, gardée par Bernard. Quatre salles à la suite sans repos (Champinous, moustiques et araignées, champignonnière), puis le Grand Champidou, boss niveau 18. Il faut une Clé moisie (fabriquée, gagnée chez Bernard ou trouvée sur les Champi-Champions). En ligne, le groupe a 30 s pour suivre, chacun avec sa clé.
  - 2 nouveaux monstres (Champinou, Grand Champidou) et 9 nouvelles quêtes (bois, cuivre, tisane, goujons, brochettes, défenses de sanglier, araignées, clé et boss de la grotte).

# 5.16.0 — 17 novembre 2026

- BagaWorld en ligne (étape 2 ; nécessite le SQL 5.15 et un pseudo BagaPlay) :
  - Monde partagé : on voit les autres joueurs autour de soi (classe, équipement, niveau), qui marchent ou s’assoient en direct. Bouton 🌐 pour passer en ligne si on n’a pas encore de pseudo.
  - Chat « Autour de moi » et chat de groupe, avec bulles au-dessus des têtes et fil des derniers messages à l’écran.
  - Toucher un joueur : l’inviter dans son groupe (4 au maximum) ou le défier en duel. Panneau 👥 pour voir son groupe (niveau, zone, en combat ou non), le quitter, ou exclure quelqu’un si on est chef.
  - Combats en groupe : quand un membre attaque des monstres, les autres voient un bouton « Rejoindre » et ont 30 s pour entrer dans le combat. Chacun joue son tour sur son téléphone ; l’XP est partagée avec un bonus de groupe et chacun a son propre butin. Les combats en cours sont marqués par des épées dans le monde, et tout joueur proche peut aussi les rejoindre.
  - Duels 1 contre 1, partout, sans rien perdre : les PV reviennent comme avant.
  - Si un joueur ne joue pas pendant 60 s, son tour passe ; s’il quitte le jeu, il abandonne le combat. Après une coupure, on revient automatiquement dans son combat.
- BagaWorld : correction d’un plantage au lancement quand on revenait avec un personnage déjà créé.

# 5.15.0 — 16 novembre 2026

- Nouveau jeu : BagaWorld, un MMO tactique à la Dofus en 3D façon cubes (étape 1, en solo) :
  - Création du personnage : 4 classes (Bourrin, Viseur, Bisouilleur, Fourbe), peau, cheveux, nom.
  - Un monde de 112 × 112 cases qu’on parcourt en continu, sans changement de map : Bagatown (mairie, taverne, forge, boutique, école, fontaine, statue du Bagaphénix), la Prairie des Moutoufous, la Plage de Baga, le Bois des Champis, les Collines Boudeuses et le Trône du Mouton Royal. On touche le sol pour marcher, on glisse pour tourner la vue, on pince pour zoomer (flèches ou ZQSD au clavier).
  - 9 monstres en groupes qui se promènent ; on touche un groupe pour l’attaquer. Les Sangliers Boudeurs et les Araknées attaquent d’eux-mêmes si on passe trop près. Le Mouton Royal (niveau 20) est fait pour être affronté en groupe.
  - Combats au tour par tour sur une grille découpée dans le décor : phase de placement, ordre d’initiative, PA et PM, portée, ligne de vue, sorts en ligne, tacle et fuite, poussée contre les murs, pièges, poisons, soins, invisibilité, bonus et malus, coups critiques. 6 sorts par classe débloqués du niveau 1 au 15, plus l’arme équipée.
  - Progression : XP et niveaux jusqu’à 50, 5 points de caractéristiques par niveau (Vitalité, Sagesse, Force, Intelligence, Chance, Agilité), réinitialisation gratuite chez Maître Bagaclasse.
  - Équipement sur 7 emplacements (coiffe, cape, amulette, anneau, ceinture, bottes, arme) visible sur le personnage, butin sur les monstres, kamas, boutiques de Mamie Kamas (potions) et du Forgeron Momo (équipement), revente.
  - 6 quêtes chez les PNJ de Bagatown, Bagaaps pour voyager entre les zones déjà découvertes, carte du monde, PV qui remontent hors combat (plus vite assis).
  - Musiques par zone et en combat, bruitages, vibrations. Défaite : on se réveille à la statue du Bagaphénix.
  - Prochaines étapes : le multijoueur (voir les autres joueurs, groupes jusqu’à 4, combats en groupe, duels), puis les métiers, un donjon et d’autres quêtes.

# 5.14.0 — 16 novembre 2026

- BagaCooker :
  - Tout est plus gros : en portrait, la cuisine est vue de côté (son petit côté prend la largeur de l’écran), les ingrédients sur les plans de travail, dans les mains et dans les assiettes sont nettement plus grands, chaque caisse montre une pile de son ingrédient.
  - Une étiquette au-dessus de chaque poste (🥬 🍅 🥩 🍞 🧀 🥔, 🔪 planche, 🍳 poêle, 🍟 friteuse, 🧽 évier, 🍽️ assiettes, 🗑️ poubelle, 🛎️ Service). Les endroits où l’on peut poser ce qu’on tient s’allument, et le passe devient vert quand l’assiette en main correspond à une commande.
  - Les bras du chef sont dans le bon sens (vers l’avant quand il porte, coupe ou lave).
  - Animations : les objets font un petit « pop » quand on les pose ou qu’ils changent d’état, la caisse rebondit quand on y pioche, l’ingrédient tressaute pendant la découpe, l’assiette servie s’envole par le passe, le chef se penche en marchant.
  - Tuto au premier lancement du premier resto : on prépare une salade pas à pas (flèche au-dessus du bon poste, consigne en haut), sans chrono, puis le vrai service commence. On peut le passer, et le refaire depuis la carte des restos.
- Massilia Biz :
  - En ligne, celui qui invite choisit la durée : partie rapide en 20 tours ou jusqu’à la faillite (nécessite le SQL 5.14).
  - Échanges : le plateau reste visible au-dessus, vu de dessus ; les propriétés de chacun y sont entourées de sa couleur, celles de l’échange clignotent. En bas, toutes les cartes des deux joueurs (groupe, prix ou loyer actuel, maisons, hypothèque), y compris celles qu’on ne peut pas échanger à cause des maisons. Le joueur qui reçoit la proposition voit la même chose.
- Éclate-Bulles :
  - La bulle lancée ne s’arrête qu’en touchant 20 % plus près que ce qu’on voit : elle se faufile mieux entre deux bulles. Une fois arrêtée, elle se recule au contact pour ne pas chevaucher ses voisines.
  - Les poussins sont remplacés par de petites étoiles mignonnes (thème spatial) : « Libère toutes les étoiles ».
- Mots croisés et fléchés : 948 mots au lieu de 443.

# 5.13.0 — 15 novembre 2026

- Nouveau jeu : **BagaCooker**, un petit resto en 3D vue de 3/4.
  - On dirige le chef (toque, foulard rouge, grosse moustache) au joystick du pouce gauche ; au pouce droit, ✋ prendre / poser / dresser / servir / jeter, et 🔪 couper ou laver (maintenu) ou sprinter (appui). Les boutons affichent ce qu’ils vont faire. Au clavier : flèches ou ZQSD, Espace, Maj.
  - Ingrédients : pain, fromage, salade et tomate à couper, steak à la poêle (il cuit tout seul… et brûle si on traîne), pommes de terre à couper puis à frire. On monte les assiettes et on sert au passe ; à partir du 3e resto, les assiettes reviennent sales et se lavent à l’évier.
  - Six restos (du food truck au Palace de la Corniche), sept recettes jusqu’au Royal Baga à cinq ingrédients, tickets de commande avec minuteur, pourboire selon la rapidité, combo, clients qui partent fâchés (« Kevin est parti manger un kebab »), trois étoiles par resto.
  - Animations et effets : chef qui marche, coupe et frotte, vapeur, fumée du cramé, alarme, éclats de légumes, gouttes, confettis au service, secousses, vibrations ; musique de bistrot qui accélère au dernier rush.
- Massilia Biz :
  - Dans « Mes biens », toucher une propriété ouvre sa fiche (construire, hypothéquer…), puis on revient à la liste.
  - Les dés en 3D attendent au milieu de l’écran : on les attrape et on les lance d’un geste (plus le geste est rapide, plus ils tournent). Un petit bouton « Lancer » reste disponible.
  - Sur une case Coup de Mistral ou Tchatche, un paquet de cartes apparaît : on glisse la carte du dessus pour la tirer.
  - La vue du plateau se manipule aux doigts : glisser pour tourner et incliner, pincer pour zoomer, deux doigts pour déplacer. Le bouton 🗺️ remet la vue d’origine.
  - Paiements animés : celui qui paie a le seum (nuage de pluie, il tremble, « Mon PEL ! »), celui qui reçoit kiffe (il saute, ça brille, « Ça paie le pastis ! »), les pièces volent de l’un à l’autre. Aussi pour le fisc, la banque et le passage par la case Départ.

# 5.12.0 — 15 novembre 2026

- Nouveau jeu : **BagaGuesser**, dans l’esprit de GeoGuessr, ouvert en permanence (pas de parties à lancer).
  - Ajouter une photo : elle se prend avec la caméra de l’app (impossible d’envoyer une photo déjà dans le téléphone), la position GPS est enregistrée au moment de la photo, indice facultatif (60 caractères).
  - Localiser une photo : on choisit une photo dans la galerie publique, une carte du monde (OpenStreetMap) s’ouvre, on pose son point et on valide. Le trait entre sa réponse et la vraie position se dessine, avec la distance et les points (5 000 au mieux).
  - Une photo devinée sort de la galerie ; son auteur reçoit une notification et voit sur une carte la réponse du joueur. Les photos de plus de 48 h sont supprimées.
  - La vraie position n’est jamais envoyée avant la réponse, et elle est arrondie à environ 1 km. Une photo ouverte est réservée au joueur ; abandonner la remet dans la galerie (mais plus pour lui) ; une photo signalée deux fois est retirée. 10 photos par jour au maximum.
- Massilia Biz en ligne, comme la pétanque : on invite 2 à 5 autres joueurs depuis le salon, chacun joue son tour sur son téléphone et voit les dés, les pions et les loyers des autres en direct. Notification quand c’est son tour. Quitter une partie en cours l’arrête pour tout le monde. Les échanges entre joueurs ne sont pas encore disponibles en ligne.
- Éclate-Bulles :
  - Plus de nouvelles rangées : tous les X tirs, c’est le plafond qui descend d’un cran en poussant toutes les bulles (animation, bruitage, vibration). Les grilles de départ sont un peu plus hautes ; descente et étoiles recalibrées niveau par niveau.
  - Pointillés de visée deux fois plus longs.
  - Plus d’impact : vibrations quand une bulle se colle, quand des bulles éclatent (plus fortes avec la taille du groupe), pour les bombes, les avalanches, la descente, la victoire et la défaite ; ondes de choc, plus de particules, flash et secousse de l’écran, bulles voisines bousculées.
- Android : autorisations caméra et localisation (demandées seulement à l’ouverture de la caméra de BagaGuesser). Il faut réinstaller l’APK.

# 5.11.0 — 14 novembre 2026

- Éclate-Bulles, refonte du tir et de la difficulté :
  - Plus de calage automatique ni de bulle fantôme : la bulle se fige exactement là où elle touche une autre bulle (ou le plafond). Deux bulles qui se touchent comptent pour les groupes de 3.
  - La visée n’est plus qu’une amorce de pointillés (environ 200 px), sans point d’arrivée.
  - Tous les X tirs, tout descend d’un cran et une nouvelle rangée arrive en haut, tant qu’il en reste en réserve ; si les bulles franchissent la ligne rouge, c’est perdu. Le compte à rebours est affiché sur la ligne.
  - Plus de limite de tirs : les étoiles dépendent du nombre de tirs utilisés. Grappes de couleurs plus petites, 4 couleurs dès le niveau 4, bulles spéciales plus tôt.
  - Le booster « +5 bulles » devient « Retarder la descente » (+5 tirs avant la prochaine descente) ; les boosters déjà gagnés sont conservés.
  - Vitesse de descente et seuils d’étoiles recalibrés niveau par niveau avec le robot.
  - Musique sur mesure, ambiance galaxie : nappes, arpèges qui scintillent, écho spatial.

# 5.10.0 — 14 novembre 2026

- Nouveau jeu : **Massilia Biz**, un jeu de plateau immobilier à Marseille, plein de clichés et d’autodérision.
  - Plateau de 40 cases en 3D (Noailles, Le Panier, la Canebière, le Vélodrome, la Corniche, les Goudes, Sormiou, le Vieux-Port, la Bonne Mère…), gares (Saint-Charles, métro ligne 2, Ferry-Boat, navette de Marignane), la Savonnerie et le Mistral, Pause pastis, Garde à vue et les Baumettes.
  - Caméra qui suit les pions et tourne le plateau vers le joueur, vue d’ensemble à la demande ; pions (sardine, pastis, boule, scooter, pointu, savon) qui sautent de case en case ; dés en 3D ; cabanons et villas en 3D.
  - Cartes « Coup de Mistral » et « Tchatche » (32 cartes), fiches de propriété, constructions à égalité, hypothèques, prison, faillite, échanges entre joueurs.
  - Contre l’ordinateur (1 à 5 adversaires avec chacun son caractère et ses répliques : Momo du Panier, Tatie Josette, Kevin le Minot, Fanny la poissonnière, le Grand Robert) ou à plusieurs sur le même téléphone (2 à 6 joueurs, humains et ordinateurs mélangés). L’ordinateur propose aussi des échanges.
  - Partie rapide (20 tours, le plus riche gagne) ou classique (jusqu’à la faillite). Partie sauvegardée à chaque tour et reprise à la réouverture.
  - Bruitages (dés, caisse enregistreuse, pièces, mistral, prison…) et musique de fête provençale (galoubet et tambourin) pendant la partie.
  - Textes du jeu en français et en anglais.
- Les jeux peuvent désormais avoir leur propre musique de fond (elle reprend la musique habituelle en quittant le jeu).
- Tests : plateau et cartes complets, parties entre ordinateurs qui se terminent toujours (rapides et classiques), loyers, doubles et prison, constructions, dettes et faillite, échanges.

# 5.9.0 — 14 novembre 2026

- Nouveau jeu : **Éclate-Bulles**, un jeu de tir de bulles avec 150 niveaux.
  - Carte des niveaux en 6 mondes de 25 niveaux (Forêt de nuit, Lagon, Cimes enneigées, Désert doré, Fête foraine, Espace), jusqu’à 3 étoiles par niveau, progression sauvegardée.
  - On glisse pour viser (pointillés qui rebondissent sur les murs et bulle fantôme à l’arrivée), on relâche pour tirer ; toucher la bulle suivante l’échange.
  - Trois objectifs : éclater toutes les bulles, libérer les poussins, dégager la rangée du haut. Certains niveaux font descendre le plafond tous les quelques tirs.
  - Bulles spéciales introduites au fil des niveaux : pierre (ne tombe que décrochée), glace (fond quand on éclate à côté), bombe, éclair (vide la rangée), étoile (éclate toute une couleur).
  - Boosters : arc-en-ciel, bombe, boule de feu (traverse tout), +5 bulles ; on en gagne en finissant les niveaux.
  - Bulles restantes en fin de niveau transformées en bonus de points. En fin de niveau : « Niveau suivant » ou « Réessayer », et retour à la carte.
  - Nombre de tirs et seuils d’étoiles calibrés niveau par niveau avec un robot de test.
- Casse-briques : la balle de feu dure 3 secondes (au lieu de 1,5).
- Tests : 150 niveaux valides, robot qui gagne un échantillon de niveaux avec les tirs donnés, éclatement et chute, bulles spéciales, plafond qui descend.

# 5.8.1 — 14 novembre 2026

- Fuis l’URSSAF : le virage part dès qu’on entre dans le carrefour (avant, il attendait d’en atteindre le centre, d’où une petite latence) et la caméra suit plus vite.
- Sauts plus hauts (+30 %) et plus longs (+20 % de temps en l’air).
- Un seul geste par appui : il faut relever le doigt pour enchaîner un deuxième déplacement, et le geste doit être un peu plus long (36 px au lieu de 26). Fini les décalages de deux couloirs d’un coup quand on veut se recentrer.

# 5.8.0 — 14 novembre 2026

- Nouveau jeu : **Fuis l’URSSAF**, une course sans fin façon Temple Run, en 3D voxel et en miniature sur un bureau.
  - Intro animée (les agents de l’URSSAF arrivent pour un contrôle, on prend la fuite), passable d’un toucher ; plus courte quand on rejoue dans la même session.
  - On court sur des ramettes de papier (feuille Seyès, marge rouge) : 3 couloirs, virages au bout des feuilles, trous entre les ramettes et trous de perforatrice.
  - Obstacles : crayon et trombones (sauter), agrafeuse posée sur deux piles de post-it (glisser dessous), règle sur des gommes (sauter ou glisser), agrafeuse, paquet de chewing-gum, taille-crayon, pile de post-it, calculatrice, tasse de café (esquiver), tampon « REFUSÉ » qui tape, post-it, chewing-gum mâché et tache d’encre (on trébuche : au deuxième faux pas rapproché, les agents nous attrapent).
  - Bonus « paradis fiscal » : Îles Caïmans (aimant à pièces), lingot suisse (points ×2), société écran (encaisse un choc), jet privé (on survole tout), valise de billets (+25 pièces). Les vies sont des subventions de l’État : 3 au départ, 5 au maximum.
  - Contrôles : glisser ← → (couloir ou virage), ↑ (sauter), ↓ (glisser) ; flèches et espace au clavier. Conseils affichés pendant les 3 premières parties.
  - La vitesse augmente avec la distance ; la définition baisse toute seule si l’appareil peine.
- Tests : génération de la piste (jamais de croisement, abords des virages dégagés, trous toujours franchissables), un robot qui court 3 km sur plusieurs graines, virage raté, fin de partie, bonus.

# 5.7.5 — 13 novembre 2026

- 2048 : la partie en cours est sauvegardée à chaque coup. Si on quitte le jeu (retour aux jeux, bouton d'accueil du téléphone, app fermée par le système), on la retrouve en revenant : reprise automatique à la réouverture de l'app, sinon la carte du jeu propose « Reprendre » ou « Nouvelle partie ». La sauvegarde est effacée en fin de partie (2048 atteint ou plateau bloqué) ; « Recommencer » repart d'une partie neuve.

# 5.7.4 — 11 novembre 2026

- Correction d'un blocage définitif des camions près du parking : une voiture qui attend pour sortir de sa place fait s'arrêter la circulation, mais elle mesurait le semi-remorque arrêté pour la laisser passer comme s'il était plus long vers l'avant (calcul resté sur l'ancien camion). Elle croyait la voie occupée et ne sortait jamais, le camion l'attendait, et toute la file derrière restait bloquée.
- Test : journée chargée (réputation maximale, camions toutes les 2 h pour tous les rayons), avec et sans zone de retournement : aucun véhicule n'attend plus de 90 s (avant : plus de 300 s, jusqu'à la fin de la partie).

# 5.7.3 — 11 novembre 2026

- Correction des va-et-vient sans fin sur le parking : l'agent d'entretien qui rééquilibre les abris à caddies annulait son trajet dès qu'un client prenait ou rendait un caddie, puis repartait dans l'autre sens. Source et destination sont maintenant fixées au départ ; il ne rééquilibre que si un abri se vide (5 caddies ou moins) ou déborde (plus de 15), avec un vrai écart, et souffle 10 s entre deux trajets.
- Les clients gardent l'abri à caddies choisi jusqu'à l'arrivée (ils n'en changent que s'il disparaît ou s'il est vide/plein une fois sur place).
- Sélection d'un client ou d'un véhicule (voiture, camion, bus) en le touchant : un losange jaune le suit et un panneau permet de le supprimer pour débloquer une situation. Client : articles non payés rendus à la réserve, caddie rendu aux abris, sa voiture repart. Camion : commande non payée remise en file, sinon reste remboursé.
- Tests : rééquilibrage des caddies sous un flux de clients, sélection et suppression d'un client, d'une voiture et d'un camion.

# 5.7.2 — 11 novembre 2026

- Casse-briques : la zone tactile de la raquette va du haut du plateau jusqu'en bas de l'écran (on peut guider la raquette avec le pouce sous le plateau, sans masquer le jeu).

# 5.7.1 — 11 novembre 2026

- Correction d'un plantage de la circulation : après une modification des routes, une voiture garée dont la place n'avait plus d'accès faisait planter toute la circulation à son départ (véhicules figés, puis jeu bloqué même en supprimant la route).
- Garde-fou : une erreur dans la circulation ne fige plus jamais la partie (itinéraires recalculés, et en dernier recours les véhicules repartent de zéro, commandes non livrées remises en file).
- Test : modifications de routes au hasard sous les voitures et les camions pendant plusieurs jours de jeu.

# 5.7.0 — 10 novembre 2026

- Circulation refaite aux zones de conflit : priorité à droite aux croisements (sauf cédez-le-passage), priorité à l'anneau dans les ronds-points. On s'insère dès qu'il y a juste la place de sa carrosserie ; les véhicules déjà engagés finissent de passer.
- Plus d'interblocage : on ne s'engage pas sans pouvoir ressortir du carrefour, on n'entre plus dans un rond-point plein, chaque entrée passe à son tour en cas d'attente, et les blocages en boucle sont détectés et dénoués.
- Les voies d'entrée et de sortie d'une même branche ne se gênent plus, et les zones à cheval sur le point 0 d'un rond-point sont recollées.
- Semi-remorques articulées (tracteur + remorque qui pivote, y compris en marche arrière vers le quai) et bus de ville plus courts (8,4 m).
- Routes : le début et la fin d'une voie se déplacent en les tirant ; toucher une voie la coupe en deux à cet endroit.
- Tests de circulation continue sur les ronds-points de 3, 4 et 5 m (voitures, bus, camions), croisements chargés, articulation, coupe et déplacement des bouts de voie.

# 5.6.0 — 8 novembre 2026

- Priorité à droite aux intersections, sauf cédez-le-passage explicite. Passage par zone de conflit et récupération des blocages existants.
- Plusieurs véhicules peuvent circuler simultanément dans un rond-point si l'espace le permet. Contrôle des carrosseries dans les virages, distances de sécurité et priorité aux véhicules engagés et sortants.
- Les employés remplissent les rayons avant de décharger les camions ; un carton déjà transporté termine son trajet.
- Chaque dépôt possède son propre stock de caddies : 15 à l'installation, 25 maximum, avec dépassement visible au-delà de 15.
- Les clients chargent leurs courses dans leur voiture puis rendent leur caddie au dépôt accessible le plus proche ayant de la place.
- Les agents d'entretien transportent des groupes de caddies pour équilibrer les dépôts. Stocks et transports conservés dans les sauvegardes, migration des anciennes parties.
- Tests de priorité, circulation simultanée, chargement, restitution, redistribution et reprise de sauvegarde, en plus des scénarios bus/camion et des tests précédents.

# 5.5.0 — 8 novembre 2026

- Plus de faillite, même à découvert. Les anciennes sauvegardes marquées en faillite peuvent reprendre ; les salaires, charges et échéances continuent à être débités.
- Commandes quotidiennes et express réduites proportionnellement au solde disponible, après prise en compte des livraisons impayées. Nouvelle vérification du solde au quai pour tenir compte des charges intervenues pendant le trajet.
- Construction et achats restent interdits sans argent suffisant ; publicité soumise au même contrôle.
- Priorité à la circulation et aux sorties des ronds-points, suppression du faux croisement à la jonction d'une boucle et occupation basée sur la voie présente.
- Régulation de l'entrée des petits ronds-points jusqu'au dégagement de l'arrière du véhicule. Recul lent d'un véhicule trop avancé si l'arrière est libre, sans supprimer les véhicules.
- Tests : 768 combinaisons bus/camion, récupération d'un blocage existant, piétons, finances négatives et paiements à la livraison, plus les tests 5.4.0.

# 5.4.0 — 8 novembre 2026

- Les employés de rayon et de ménage restent présents et travaillent après la fermeture et minuit. Récupération automatique des employés manquants dans les anciennes parties.
- Suppression du double retrait des clients qui supprimait aussi des employés, et des purges de voitures à la fermeture ou après un délai dans un embouteillage.
- Bilan quotidien à minuit sans réinitialiser les personnages, voitures, files ou caddies. Les clients terminent leur sortie normalement.
- Transport réel des cartons du quai vers les racks, réservation du volume transporté, plusieurs employés par camion. Le camion attend le dépôt du dernier carton.
- Un salarié automatiquement inclus par caisse, comptoir et boutique. Salaire inclus dans les charges mensuelles et affiché avant l'achat et dans le détail du poste ; aucun double comptage des anciens employés manuels.
- APK autonome séparé « BagaPlay Continu » et sources Android reproductibles.
