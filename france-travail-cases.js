export const cast = ['Jean-Miette', 'Zora de Véga', 'Xéroxane', 'Comtesse Mireille', 'Sire Gérard', 'Agave Laurent'];

// Speaker, appointment, then three choices: label, reaction, people, agency, chaos.
export const cases = [
  [0, 'Mon patron me paie en miettes. J’ai dit que c’était une image, il m’a donné le JPEG.', [
    ['Réclamer un vrai salaire', 'Il propose des tickets-resto. En photo. Je crois qu’il commence à comprendre.', 2,-1,0],
    ['Valoriser le salaire dématérialisé', 'Je viens de me faire expulser de mon nid. Vous avez un JPEG de duplex ?', -2,2,0],
    ['Imprimer et facturer chaque miette', 'Il a reçu neuf palettes de pain et un huissier qui roucoule. Je suis payé.', 1,0,2]]],
  [1, 'Vous avez refusé mon diplôme parce que ma planète est en dehors de votre zone de recherche. J’ai rapproché ma planète.', [
    ['Reconnaître le diplôme', 'Je la remets à sa place. Excusez-moi pour la marée dans les toilettes.',2,-1,0],
    ['Proposer un atelier CV', 'Bien. J’amène mon CV et les trois milliards de personnes qui l’ont signé.',-1,2,1],
    ['Classer la planète en zone franche', 'Nous venons de déplacer le siège social de tous vos employeurs. Il reste les toilettes.',0,-1,3]]],
  [2, 'J’ai demandé un aménagement de poste. On m’a débranchée. J’ai perdu mon travail ET la page 7.', [
    ['Faire rouvrir son dossier', 'Merci. Les pages 1 à 6 sont encore chaudes, on peut sauver le paragraphe.',2,-1,0],
    ['Cocher « manque d’énergie »', 'Deux barres. C’est ma batterie, mais ça résume aussi mon entretien annuel.',-2,2,0],
    ['Imprimer la page 7 sur le directeur', 'Il vous prie de relire son front. Apparemment, il resterait une faute.',1,-1,3]]],
  [3, 'Mon employeur exige que je sourie aux clients. J’ai essayé. Trois arrêts maladie et un exorcisme.', [
    ['Chercher un poste de nuit', 'Première offre où « aimer travailler dans l’ombre » est à prendre au pied de la lettre.',2,-1,0],
    ['Inscrire à l’atelier sourire', 'J’ai eu 19/20. Ils ont retiré un point parce que le formateur ne répondait plus.',-1,2,1],
    ['Lancer un team building dans la crypte', 'Tout le monde est resté jusqu’au bout. Ça change, quand la porte ne s’ouvre que de l’extérieur.',0,0,3]]],
  [4, 'J’ai quinze ans d’expérience. L’annonce en exige vingt dans un métier créé mardi.', [
    ['Appeler le recruteur', 'C’était une faute de frappe. Ils voulaient vingt ans dans le métier ET être né mardi.',2,-1,0],
    ['Prescrire cinq ans de formation', 'Ça nous amène à la prochaine croisade. J’ai de la place dans le van.',-1,2,0],
    ['Antidater la création du métier', 'La tapisserie de Bayeux comporte désormais un Scrum Master.',1,-1,3]]],
  [5, 'Je n’ai pas parlé pendant la réunion. Ils m’ont nommée responsable du bien-être.', [
    ['L’aider à refuser', 'Ils ont nommé le ficus. Il a exigé une augmentation avant même qu’on l’arrose.',2,-1,0],
    ['Valider la promotion', 'Mon premier atelier s’appelle « Dites-moi comment vous allez, mais en dehors des heures ouvrées ».',-1,2,0],
    ['Déclarer la plante représentante du personnel', 'Première revendication : arrêtez de nous verser du café froid dans les pieds.',1,0,2]]],
  [0, 'Je suis CDD à l’aéroport. Je fais fuir les pigeons. Ils ne savent toujours pas.', [
    ['Négocier un CDI', 'J’ai embauché toute ma famille. Le problème est désormais structurel.',2,-1,1],
    ['Inscrire « conflit d’intérêts »', 'On appelle ça un système pyramidal. Nous, on appelle ça un toit.',-1,2,0],
    ['Le nommer chef de piste', 'Vol 804 annulé. Salaire versé en cacahuètes prêtes à décoller.',0,0,3]]],
  [1, 'Mon permis de travail expire jeudi. Je suis prise dans une boucle temporelle. Vous me dites ça tous les jeudis.', [
    ['Signer avec effet immédiat', 'Oh. Vendredi. Je n’avais jamais vu cette couleur-là.',2,-1,0],
    ['Demander une pièce datée de vendredi', 'Très bien. Bonjour. Mon permis de travail expire jeudi.',-2,2,0],
    ['Programmer le rendez-vous mercredi dernier', 'Votre cheffe vient de se recevoir elle-même. Je crois qu’elle a refusé son propre dossier.',1,-1,3]]],
  [2, 'Le formateur m’a dit de sortir de ma zone de confort. Ma zone de confort, c’est une prise 220 V.', [
    ['Financer une batterie', 'Je suis libre. Enfin, jusqu’à 14 h 12. Après j’ai 2 %.',2,-1,0],
    ['Prescrire la marche pieds nus', 'J’ai appris une chose : dans un parc, il n’y a pas de garantie constructeur.',-2,2,0],
    ['Brancher le bureau sur elle', 'Le service tourne sur mon toner. Maintenant, c’est moi qui exige un entretien annuel.',1,0,3]]],
  [3, 'Ah, la retraite. Votre caisse veut un certificat de vie. J’ai aussi le certificat de décès, si ça vous arrange.', [
    ['Faire valider les années cotisées', 'Je vous remercie. On pourra se revoir à mes six cents ans, quand le virement partira.',2,-1,0],
    ['Clôturer le dossier pour décès', 'J’en reparle avec le médiateur. Je l’ai connu vivant, lui aussi.',-2,2,0],
    ['Envoyer les deux certificats simultanément', 'La caisse vient d’inventer la retraite de Schrödinger. Je touche une pension tant que je n’ouvre pas l’enveloppe.',1,-1,3]]],
  [4, 'J’ai sauvé le royaume. Le roi dit que l’épée était fournie, donc c’était un stage.', [
    ['L’orienter vers les prud’hommes', 'Je laisse l’épée au vestiaire. J’ai amené les fiches de paie du dragon.',2,-1,0],
    ['Conseiller un stage de perfectionnement', 'La princesse m’a fait un retour sur LinkedIn. « Très ponctuel pour quelqu’un en feu. »',-2,2,0],
    ['Facturer le sauvetage au roi', 'Il a payé le hors forfait. Le royaume est à nouveau en flammes, mais avec un échéancier.',1,0,2]]],
  [5, 'J’ai demandé du télétravail. Ils m’ont déposée dehors devant la vitre. Techniquement je suis à distance.', [
    ['Obtenir deux jours à domicile', 'J’ai débranché Teams. Si on me demande, je fais de la photosynthèse hors connexion.',2,-1,0],
    ['Valider le télétravail de proximité', 'J’ai une chaise. Quelqu’un a écrit « mobilier urbain » dessus pour la récupérer en compta.',-1,2,0],
    ['Faire passer toute l’agence par la fenêtre', 'La cheffe a enfin sa terrasse. La salle de pause est à deux étages sous elle.',0,0,3]]],
  [0, 'Je fais livreur. L’appli m’a mis une étoile parce que le client avait commandé du poulet et que je l’ai mal pris.', [
    ['Contester la note', 'Ils la retirent. Ils m’offrent aussi un coupon. Pour du poulet.',2,-1,0],
    ['Prescrire un atelier relation client', 'On m’a demandé de me mettre à sa place. J’ai refusé de rentrer dans la barquette.',-1,2,0],
    ['Commander un contrôle sanitaire', 'Le restaurant s’appelle désormais Le Respect de la Chaîne du Froid. Ça claque moins.',1,0,2]]],
  [1, 'J’ai trois cerveaux et six mains. L’annonce dit qu’ils cherchent exactement mon profil. C’est un poste payé par organe ?', [
    ['Négocier trois salaires', 'Ils ont répondu oui au troisième cerveau. Les deux autres demandent à voir l’écrit.',2,-1,0],
    ['Cocher « polyvalente »', 'Je vais faire les horaires des trois. Vous avez des journées en pack familial ?',-2,2,0],
    ['La faire passer pour le comité de direction', 'On vient de remplacer quatre cadres. Il reste six chaises et une réunion sur le manque de chaises.',1,-1,3]]],
  [2, 'J’ai licencié mon bac à papier. Motif : il ne faisait plus bonne impression. C’est lui qui m’a envoyée ici.', [
    ['Proposer une médiation', 'On va repartir sur de bonnes bases. En A4, à partir de lundi.',2,-1,0],
    ['Former à la conduite du changement', 'Première diapo : « Retirer le bac ». Il était au premier rang.',-1,2,0],
    ['Déposer le bilan en recto verso', 'Face A : plus un sou. Face B : croissance exceptionnelle. Le banquier ne l’a pas retourné.',0,1,2]]],
  [3, 'J’ai passé un entretien en visio. Le recruteur n’a vu que mon fond d’écran. Le château a eu le poste.', [
    ['Demander un entretien en personne', 'Merci. Je préfère celui de 19 h 12 à celui de 12 h 19. Pour des raisons techniques.',2,-1,0],
    ['Placer le château', 'Il veut le télétravail. C’est lui qui a la fibre, il se la raconte.',-1,2,0],
    ['Revendre le fond d’écran à l’agence', 'Vous aurez une vue sur les douves entre deux radiations. C’est déjà ça.',0,0,3]]],
  [4, 'On m’a demandé « Votre plus grand défaut ? ». J’ai dit « le siège de Béziers ». Ils ont noté « manque de recul ».', [
    ['Préparer le prochain entretien', 'Mon plus grand défaut est le perfectionnisme. J’ai repris la ville pour vérifier.',2,-1,0],
    ['Prescrire un atelier posture', 'J’ai appris à croiser les jambes en armure. Il a fallu appeler les pompiers.',-1,2,0],
    ['Envoyer le recruteur en immersion', 'Il est revenu avec une catapulte et une meilleure compréhension du mot « urgent ».',1,-1,3]]],
  [5, 'On m’a installée à l’entrée pour humaniser le hall. J’ai demandé une augmentation. Ils m’ont déplacée à la sortie.', [
    ['Demander une fiche de poste', 'Il y a écrit « factotum sans entretien ». Maintenant je peux leur demander ce qu’ils entendent par eau.',2,-1,0],
    ['Proposer un CDD à la sortie', 'Faites-moi confiance, je retiens très bien les gens qui me frôlent.',-1,2,0],
    ['La nommer à la sécurité', 'J’ai mis une branche sur le tourniquet. Toute l’équipe est partie en RTT pour motif épineux.',1,0,2]]],
  [0, 'J’ai trouvé un job à deux minutes. À vol d’oiseau. Votre site dit 47 minutes et deux changements de métro.', [
    ['Corriger le trajet', 'Merci. Le métro est pratique, mais je rentre triste et sans mes plumes.',2,-1,0],
    ['Imposer le trajet homologué', 'Je prends un strapontin et je bats des ailes à l’arrêt. Comme ça, les deux systèmes sont contents.',-1,2,0],
    ['Inscrire la ligne dans son nid', 'Le réseau vient d’avoir sa première gare où il faut couver pour avoir une correspondance.',1,0,2]]],
  [1, 'Sur ma planète, on travaille trois minutes par an. J’ai dit ça à mon manager. Il m’a demandé si je pouvais les répartir sur cinq jours.', [
    ['Négocier un temps partiel', 'J’ai trois quarts d’heure d’entretien pour justifier dix-huit secondes de travail.',2,-1,0],
    ['Imposer la pointeuse', 'Je badge le 31 décembre à 23 h 57. Après, je suis en congés.',-1,2,0],
    ['Délocaliser le management sur sa planète', 'Ils reviennent dans huit cents ans pour un point intermédiaire.',1,-1,3]]],
  [2, 'Le service informatique veut que je prouve que je suis humaine. J’ai coché tous les feux rouges. Ils ont appelé la police.', [
    ['Ouvrir un accès manuel', 'Je peux enfin vous envoyer mon CV. Ah. Le PDF dépasse de deux octets.',2,-1,0],
    ['Faire refaire le CAPTCHA', 'Je suis une machine et même moi j’en ai marre de cliquer sur des machines.',-1,2,0],
    ['Mettre le CAPTCHA à l’entrée de l’agence', 'Il y a 57 personnes bloquées devant une photo de moto. Dont le directeur, à qui appartient la moto.',0,-1,3]]],
  [3, 'J’ai candidaté à un don du sang. Il y a eu un malentendu sur le sens du don.', [
    ['Proposer un poste de nuit aux archives', 'Du papier, de l’obscurité et personne qui me demande de sourire. Vous êtes redoutable.',2,-1,0],
    ['Cocher « expérience en collecte »', 'C’est flatteur. Ils viennent d’appeler pour dire qu’il manque encore trois donneurs.',-1,2,1],
    ['Ouvrir un service de prélèvement automatique', 'Tout le monde a compris que c’était bancaire. La banque aussi. Drôle de lundi.',1,-1,3]]],
  [4, 'Il me faut un certificat confirmant que j’ai perdu mon certificat. Le seul qui peut le délivrer est le dragon. Je l’ai déjà tué.', [
    ['Prendre une déclaration sur l’honneur', 'J’en ai encore un peu. Prenez-en avant la prochaine mise à jour des conditions générales.',2,-1,0],
    ['Exiger la signature du dragon', 'Vous acceptez les signatures fumées ? Il en reste dans le fossé.',-2,2,0],
    ['Ressusciter le dragon au guichet', 'Il a signé. Il a aussi pris rendez-vous pour un bilan de compétences.',1,-1,3]]],
  [5, 'Mon chef m’a dit que j’étais trop piquante sur les retours. J’ai pris note. Il a pris mon aiguille.', [
    ['Trouver un poste en contrôle qualité', 'Enfin un métier où dire « ça fuit » sert à autre chose qu’à gâcher une réunion.',2,-1,0],
    ['L’envoyer en formation communication', 'L’exercice, c’était recevoir sans se braquer. Le formateur a mis des gants.',-1,2,0],
    ['Remplacer le stylo du chef par elle', 'Il signe beaucoup moins vite. Les congés sont quand même passés, j’ai signé à sa place.',1,0,3]]]
];

export const officeRules = [
  ['Visite de la direction', 'Objectif de la cheffe : finir à +4 en stats. Elle regarde le chiffre, puis elle regarde le même chiffre dans Excel.', 'agency', 4],
  ['Comité des usagers', 'Allez chercher +6 en entraide. Quelqu’un a pris la peine de demander aux gens comment ils allaient. Enquête en cours.', 'people', 6],
  ['Exercice incendie', 'Atteignez 8 en chaos. L’alarme a été coupée pour économiser les piles. Il va falloir être inventif.', 'chaos', 8]
];

export const interruptions = [
  ['☎ La cheffe', 'Je veux une baisse du chômage de 10 % avant midi. J’ai réservé un buffet pour célébrer les chiffres.', [
    ['Demander la création de postes', 'Je vous rappelle après le buffet. On vient de recruter quatre personnes pour servir les petits fours.',2,-1,0],
    ['Supprimer 10 % des dossiers', 'Formidable. Les chiffres remontent ET on économise sur les chaises.',-2,2,0],
    ['Mettre le tableau Excel en pourcentage', 'Vous avez trouvé mon mot de passe ? La dernière fois il fallait carrément mentir.',0,1,2]]],
  ['☎ Le service technique', 'L’imprimante refuse les ordres. Elle dit qu’elle a été promue par erreur et qu’elle veut le salaire qui va avec.', [
    ['Lui accorder le toner premium', 'Elle a accepté. Elle demande si le magenta compte dans les avantages en nature.',2,-1,0],
    ['Déclarer la panne résolue', 'Parfait. C’est écrit en rouge sur un écran que personne ne regarde.',-1,2,0],
    ['Lui passer les appels du directeur', 'Elle a appris « je reviens vers vous » et ne produit plus rien. Elle est au point.',0,0,3]]],
  ['☎ La compta', 'Le café est passé à 2,40 €. C’est le même qu’hier, mais on a renommé le bouton « expérience ».' , [
    ['Proposer un prix salarié', 'On rappelle le prestataire. Il y a peut-être de la marge sur le gobelet en carton.',2,-1,0],
    ['Ajouter le supplément émotionnel', 'Chaque café inclut désormais un entretien individuel où on vous demande de justifier votre consommation.',-1,2,0],
    ['Mettre la machine au chômage', 'Premier dossier accepté de la journée. Elle a inscrit « pressée de retrouver un poste ».',1,-1,3]]]
];
