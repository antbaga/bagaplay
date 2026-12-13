// Each brief pairs a visitor's opening line and two clues with one placement.
export const visitors = [
  {
    name: 'Jean-Miette', role: 'Pigeon territorial', jobs: ['Coursier de quartier', 'Inspecteur de statues', 'Testeur de croûtons'],
    reactions: ['Je livre dans l’heure. Les lettres au pain mettent un peu plus longtemps.', 'Enfin un poste où viser le sommet est une compétence.', 'Le jury est unanime. Enfin, on est quarante pigeons, mais on pense pareil.'],
    briefs: [
      ['Je connais Marseille toit par toit. Les rues, par contre, vous m’en demandez beaucoup.', 'Record personnel : trois cartes postales livrées avant le passage du facteur.', 'Son ancien patron lui confiait les plis urgents. Il fallait juste éviter le papier graine.'],
      ['J’ai eu un différend avec un bronze équestre. Depuis, je veux faire ça dans les règles.', 'Portfolio : 64 socles photographiés. Une annotation par centimètre de rebord.', 'Le musée cherche un expert des monuments vus du dessus. Il apporte son propre escabeau, enfin ses ailes.'],
      ['Je ne mange plus gratuitement. À un moment, c’est de l’expertise.', 'Distingue la baguette tradition du pain décongelé les yeux fermés.', 'La cantine a gardé son rapport : « Soupe correcte. Élément flottant décevant. »']
    ]
  },
  {
    name: 'Zora de Véga', role: 'En mobilité interplanétaire', jobs: ['Guide de planétarium', 'Doublure de GPS', 'Standard de nuit'],
    reactions: ['Je retire mon cousin de la Grande Ourse. Il n’avait rien à faire sur la diapo.', 'Au rond-point, troisième sortie. Pour une fois, personne ne finit sur Saturne.', 'Votre appel est important pour nous. Sur ma planète ça se dit en neuf heures.'],
    briefs: [
      ['J’ai apporté mes photos de vacances. Chez vous, apparemment, on appelle ça un cours de physique.', 'A déjà animé trois sorties scolaires dans les anneaux de sa belle-mère.', 'Le musée a besoin de quelqu’un capable de montrer le ciel même quand il pleut.'],
      ['Tournez à gauche après la Lune. Pardon. Réflexe professionnel.', 'Sa voix reste calme après quatorze demi-tours consécutifs.', 'Le studio veut enregistrer « recalcul en cours » sans qu’on sente de jugement.'],
      ['Votre journée commence pile quand je vais me coucher. On peut en tirer quelque chose ?', 'Disponible de 22 h à 6 h. Six oreilles, chacune avec son casque.', 'L’hôtel cherche quelqu’un pour décrocher à trois heures du matin. La dernière fois, c’était un fax.']
    ]
  },
  {
    name: 'Xéroxane', role: 'Photocopieuse en reconversion', jobs: ['Archiviste municipale', 'Sérigraphe', 'Broyeuse de secrets'],
    reactions: ['J’ai classé les archives par ordre alphabétique, puis par odeur. Pour moi.', 'Premier tirage : un portrait du maire en magenta. Il était juste à court de cyan.', 'Votre dossier de recrutement ? Quel dossier de recrutement ? Exactement.'],
    briefs: [
      ['Je rêve d’un endroit calme. Des cartons. Des dates. Personne qui tape sur mon capot.', 'Retrouve un arrêté de 1987 au bruit du classeur.', 'La mairie a perdu le registre des registres. Il faudrait commencer par là.'],
      ['Une panne ? Non monsieur, ces rayures sont numérotées et signées.', 'Portfolio : affiches de concerts en trois encres, dont deux autorisées.', 'L’atelier imprime sur du tissu. Elle demande déjà si les rideaux du bureau sont libres.'],
      ['Je veux un poste à responsabilités. Quelque chose d’irréversible, si possible.', 'Transforme un bilan annuel en confettis de moins de deux millimètres.', 'Le cabinet réclame une destruction confidentielle. Elle a déjà mangé l’accord de confidentialité.']
    ]
  },
  {
    name: 'Comtesse Mireille', role: 'Disponible depuis 1642', jobs: ['Gardienne de nuit', 'Costumière de théâtre', 'Caviste'],
    reactions: ['Un CDI de nuit ! On reparle de la retraite dans deux siècles ?', 'J’ai rhabillé toute la troupe. Le metteur en scène aussi. Il dépassait.', 'Robe rubis, nez de mûre. Vous voyez que je peux parler d’autre chose.'],
    briefs: [
      ['Je peux tenir debout huit heures dans un couloir noir. C’est même là que je dors le mieux.', 'Expérience : surveillance de crypte. Zéro intrusion. Deux témoins introuvables.', 'Le musée ferme à 19 h. Son seul souci, c’est le badge avec photo.'],
      ['Tout le monde regarde mes dents. C’est vexant, j’ai cousu cette cape à la main.', 'Ajuste un ourlet pendant un changement de décor de douze secondes.', 'La troupe présente Dracula. Mireille exige un droit de regard sur le col.'],
      ['J’aimerais travailler mon nez. Mon palais aussi. Les gens ont beaucoup de préjugés.', 'Reconnaît un millésime au bruit du bouchon. Préfère les rouges de garde.', 'La boutique a un sous-sol frais et trois cents bouteilles à conseiller. Elle a déjà signé.']
    ]
  },
  {
    name: 'Sire Gérard', role: 'Chevalier sans quête', jobs: ['Agent de déchetterie', 'Cascadeur médiéval', 'Médiateur de voisinage'],
    reactions: ['Le bac à métaux, je sais. J’ai juste demandé si je pouvais garder mes bottes.', 'J’ai bien compris : la chute est payée, le cri est en option.', 'Ils se reparlent. J’ai quand même laissé le pont-levis entre les deux jardins.'],
    briefs: [
      ['J’ai terrassé le dragon du tri. C’était une benne. Je présente encore mes excuses.', 'Identifie six alliages à l’oreille. Son casque sert de diapason.', 'Le centre cherche quelqu’un au quai des encombrants. Sa cotte passe en équipement de protection.'],
      ['J’ai chu du pont-levis. On m’a applaudi. J’ignorais qu’on pouvait facturer ça.', 'Tombe de cheval à gauche, à droite, et sur demande du réalisateur.', 'Le tournage fournit le cheval et le matelas. Il demande si le matelas est un titre de noblesse.'],
      ['Deux seigneurs se disputaient un fossé. Je les ai mis autour d’une table. Ça a marché, je suis furieux.', 'A négocié une trêve de cent ans pour une histoire de haie.', 'La résidence cherche quelqu’un pour faire dialoguer deux voisins au sujet d’un nain de jardin.']
    ]
  },
  {
    name: 'Agave Laurent', role: 'Cactus de bureau', jobs: ['Veilleur de serre', 'Mannequin de vitrine', 'Acupuncteur sur peluches'],
    reactions: ['Enfin les clés de la serre. Cette fougère et moi avons des choses à nous dire.', 'Je pose huit heures. Pause arrosage toutes les trois semaines.', 'Premier patient : un ours en mousse qui ne sentait plus son bras. C’était une couture.'],
    briefs: [
      ['Les plantes parlent. Surtout le ficus de la compta. Celui-là parle trop.', 'A repéré un puceron sur une fougère à quatorze mètres.', 'Les jardiniers cherchent des yeux pour la serre tropicale pendant la fermeture.'],
      ['Une fois, j’ai posé si longtemps que quelqu’un a vérifié le prix sous mon pot.', 'Peut porter une veste entière sans cintre ni mouvement.', 'La boutique change sa vitrine vendredi. Le précédent candidat avait éternué.'],
      ['Je voudrais faire quelque chose de mes mains. Enfin, de mes pointes.', 'Pratique exclusivement sur jouets rembourrés. Apporte ses propres aiguilles.', 'La clinique du doudou ouvre un service de relaxation. La clientèle est déjà molle.']
    ]
  }
];
