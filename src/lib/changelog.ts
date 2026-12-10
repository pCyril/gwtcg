/**
 * Hand-curated, player-facing changelog - newest first. Grounded in real
 * commits but written for players, not verbatim commit messages (internal-only
 * changes like CI/CD plumbing or dependency fixes are left out).
 */
export interface ChangelogEntry {
  date: string; // YYYY-MM-DD
  fr: string[];
  en: string[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2026-12-10",
    fr: [
      "Nouveau type de carte : les armures ! Chaque style d'armure de chaque profession (Armure d'Ascalon du Guerrier, Armure élite des Lanciers du Soleil du Moine...) devient une carte, qui peut sortir des boosters standard. Un filtre « Armure » est disponible dans la collection, et les armures élites/de prestige sont plus rares. Les armures des Fissures sont toujours Mythiques.",
    ],
    en: [
      "New card type: armor! Every armor style of every profession (Warrior Ascalon armor, Monk Elite Sunspear armor...) is now a card that can drop from standard boosters. An \"Armor\" filter is available in the collection, and elite/prestige armor is rarer. Fissure armor is always Mythic.",
    ],
  },
  {
    date: "2026-11-21",
    fr: [
      "Les illustrations envoyées par les joueurs sont maintenant allégées automatiquement : les cartes s'affichent plus vite, sans différence visible. Les GIF animés ne sont pas touchés.",
    ],
    en: [
      "Player-submitted illustrations are now automatically made lighter: cards load faster, with no visible difference. Animated GIFs are left untouched.",
    ],
  },
  {
    date: "2026-11-19",
    fr: [
      "Les cartes mythiques peuvent maintenant recevoir une illustration animée : pour elles, les GIF sont acceptés à l'envoi (20 Mo maximum), en plus des JPEG, PNG et WebP. Avec les effets visuels coupés, les illustrations animées restent figées.",
      "Accessibilité : un bouton « Effets visuels » en bas de chaque page permet de couper les animations décoratives. Ton choix est mémorisé sur cet appareil.",
    ],
    en: [
      "Mythic cards can now get an animated illustration: for them, GIFs are accepted on upload (20 MB max), alongside JPEG, PNG and WebP. With visual effects turned off, animated illustrations stay still.",
      "Accessibility: a \"Visual effects\" button at the bottom of every page turns off decorative animations. Your choice is remembered on this device.",
    ],
  },
  {
    date: "2026-11-03",
    fr: [
      "Accessibilité : le site se parcourt entièrement au clavier, avec un lien « Aller au contenu », des fenêtres (détail de carte, ouverture de booster) qui se ferment avec Échap, et des boutons pour tourner ou retourner une carte sans souris.",
      "Les lecteurs d'écran annoncent maintenant les chargements, les erreurs, les résultats et les cartes révélées dans un booster, et chaque onglet du navigateur porte le titre de sa page.",
      "Les formulaires (connexion, inscription, pseudo, échange, mise en vente, enchère) ont des libellés visibles, indiquent les champs obligatoires et les formats attendus, se valident avec Entrée et donnent des messages d'erreur plus clairs.",
      "Avant d'enchérir, d'acheter immédiatement, d'annuler une enchère ou de confirmer une remise, le Kamadan te demande une confirmation. Dans « Mes enchères », chaque ligne affiche le nom de la carte.",
      "Textes gris et boutons verts plus contrastés pour être lisibles par tous, et nouvelle page « Plan du site » accessible depuis le pied de page.",
      "Si ton système demande de réduire les animations, l'ouverture de booster révèle les cartes directement, sans animation.",
      "Nouvelles pages « Contact » et « Mentions légales » (éditeur, hébergeur, données personnelles, cookies), accessibles depuis le pied de page, le menu Infos et le plan du site, ainsi qu'une « Déclaration d'accessibilité » qui indique où en est le site et comment signaler un problème.",
      "Nouveau : dans « Ma collection », le bouton « Échanger des doublons » te permet de donner 10 doublons d'une même rareté contre une carte de cette rareté que tu n'as pas encore, tirée au hasard. Tu gardes toujours au moins un exemplaire de chaque carte, et c'est limité à 5 échanges par jour.",
    ],
    en: [
      "Accessibility: the whole site can be used with the keyboard, with a \"Skip to content\" link, dialogs (card details, booster opening) that close with Escape, and buttons to rotate or flip a card without a mouse.",
      "Screen readers now announce loading states, errors, results and the cards revealed in a booster, and each browser tab shows its page title.",
      "Forms (login, sign-up, pseudo, trade, listing, bid) have visible labels, mark required fields and expected formats, submit with Enter and show clearer error messages.",
      "Before bidding, buying out, cancelling an auction or confirming a hand-off, the Kamadan asks for confirmation. In \"My auctions\", each row shows the card name.",
      "Higher-contrast gray text and green buttons so everyone can read them, and a new \"Sitemap\" page linked from the footer.",
      "If your system asks to reduce motion, opening a booster reveals the cards straight away, without animation.",
      "New \"Contact\" and \"Legal notice\" pages (publisher, hosting, personal data, cookies), linked from the footer, the Info menu and the sitemap, plus an \"Accessibility statement\" page explaining where the site stands and how to report a problem.",
      "New: in \"My collection\", the \"Exchange duplicates\" button lets you give 10 duplicates of the same rarity for a random card of that rarity you don't have yet. You always keep at least one copy of each card, and it's limited to 5 exchanges per day.",
    ],
  },
  {
    date: "2026-10-24",
    fr: ["Quand le wiki Guild Wars est en maintenance, les liens « wiki » des cartes peuvent renvoyer vers sa dernière copie archivée sur archive.org."],
    en: ["When the Guild Wars wiki is down for maintenance, card \"wiki\" links can point to its latest archived copy on archive.org."],
  },
  {
    date: "2026-10-17",
    fr: [
      "Dans un échange, tu peux maintenant demander des cartes à l'autre joueur depuis la liste de celles que tu n'as pas, et les cartes que tu peux proposer sont uniquement celles que l'autre joueur n'a pas, avec ton nombre d'exemplaires, sur deux colonnes sur mobile.","Sur la collection d'un autre joueur, chaque carte indique si tu la possèdes (et en combien d'exemplaires) ou non, et tu peux n'afficher que celles que tu n'as pas."],
    en: [
      "In a trade, you can now request cards from the other player from the list of those you don't own, and the cards you can offer are only those the other player doesn't own, with how many copies you have, in two columns on mobile.",
      "On another player's collection, each card shows whether you own it (and how many copies) or not, and you can filter to only the cards you don't own."],
  },
  {
    date: "2026-10-12",
    fr: ["Les administrateurs peuvent retirer une illustration d'une carte (par exemple une image inappropriée)."],
    en: ["Administrators can remove an illustration from a card (for example an inappropriate image)."],
  },
  {
    date: "2026-10-11",
    fr: [
      "Les armes PvP (celles dont le nom commence par « PvP ») sont retirées du jeu : elles ne sortent plus en booster et celles que tu possédais ont été supprimées de ta collection.",
      "Les armes n'existent plus en 4 versions de couleur : chaque arme est maintenant une seule carte, avec une seule rareté (de Commune à Légendaire, selon la popularité de l'arme sur le wiki). Tu ne perds aucune carte : tes exemplaires des anciennes versions deviennent des exemplaires de la carte unique.",
    ],
    en: [
      "PvP weapons (those whose name starts with \"PvP\") are removed from the game: they no longer drop from boosters, and the ones you owned were removed from your collection.",
      "Weapons no longer come in 4 color versions: each weapon is now a single card with a single rarity (Common to Legendary, based on how popular the weapon is on the wiki). You don't lose any card: your copies of the old versions become copies of the single card.",
    ],
  },
  {
    date: "2026-10-04",
    fr: [
      "Les liens « ← Accueil », « ← Mes échanges » et « ← Le Kamadan » en haut des pages sont supprimés : le menu du haut permet de naviguer partout.",
      "Le lien « Se déconnecter » est maintenant dans le menu du haut (et n'est plus sur la page d'accueil).",
      "Un badge sur « Échanges » dans le menu indique combien d'échanges sont en cours.",
      "Nouveau menu de navigation en haut de chaque page (Ma collection, Échanges, Kamadan, Infos), avec un bouton menu sur téléphone. Les liens du bas de l'accueil y sont regroupés.",
      "Nouvelle page « Comment ça drop ? » : elle explique le contenu d'un booster, les chances par rareté et par famille de cartes (calculées en direct), et comment la rareté de chaque carte est décidée.",
      "Échanges : ton offre s'enregistre maintenant automatiquement à chaque carte ajoutée ou retirée, sans bouton « Mettre à jour mon offre ». Tu peux aussi retirer une carte de ton offre avec la croix rouge, ou en recliquant dessus dans ta liste.",
    ],
    en: [
      "The \"← Home\", \"← My trades\" and \"← The Kamadan\" links at the top of pages are gone: the top menu lets you navigate everywhere.",
      "The \"Sign out\" link is now in the top menu (and no longer on the home page).",
      "A badge on \"Trades\" in the menu shows how many trades are in progress.",
      "New navigation menu at the top of every page (My collection, Trades, Kamadan, Info), with a menu button on phones. The links at the bottom of the home page are now grouped there.",
      "New \"How do drops work?\" page: it explains what's in a booster, the odds by rarity and by card family (computed live), and how each card's rarity is decided.",
      "Trades: your offer now saves automatically each time you add or remove a card, with no \"Update my offer\" button. You can also take a card back with the red cross, or by clicking it again in your list.",
    ],
  },
  {
    date: "2026-10-02",
    fr: [
      "Le prompt d'illustration des armes demande maintenant de refaire l'arme en version moderne et détaillée (gravures, textures, reflets) en respectant strictement sa forme d'origine, et de la représenter seule, sans main ni personnage.",
      "Pour une compétence qui vise des ennemis, le prompt d'illustration demande de montrer à la fois le lanceur et l'ennemi qui subit l'effet.",
    ],
    en: [
      "The weapon illustration prompt now asks for a modern, detailed remaster of the weapon (engravings, textures, reflections) that strictly keeps its original shape, shown alone with no hands or character.",
      "For a skill that targets enemies, the illustration prompt now asks to show both the caster and the enemy suffering the effect.",
    ],
  },
  {
    date: "2026-10-01",
    fr: [
      "Un champ de recherche par nom a été ajouté dans ton classeur et dans les collections partagées, sous la légende des raretés.",
      "Le prompt d'illustration est bien plus précis : pour une compétence, il demande un personnage de la bonne profession avec son équipement (arc, bâton, hache/épée et bouclier, marteau, faux, javelot et bouclier...), et pour une arme, il demande de respecter au plus près la forme de l'arme de l'image.",
    ],
    en: [
      "A name search box was added to your binder and to shared collections, below the rarity legend.",
      "The illustration prompt is much more precise: for a skill it asks for a character of the right profession with their gear (bow, staff, axe/sword and shield, hammer, scythe, javelin and shield...), and for a weapon it asks to follow the weapon's shape in the image as closely as possible.",
    ],
  },
  {
    date: "2026-09-30",
    fr: [
      "Tu peux maintenant partager une carte en particulier : un bouton « Partager la carte » dans la fiche de la carte copie (ou envoie) un lien public vers sa page, avec un aperçu dans les messageries.",
      "À l'ouverture d'un booster, les cartes sont maintenant révélées de la plus commune à la plus rare, pour garder le meilleur tirage pour la fin.",
      "Dans un échange, tu peux maintenant rechercher tes cartes par leur nom pour les ajouter à ton offre, et charger la suite de ta collection au-delà des premières cartes.",
      "Le projet est désormais open source : un lien vers le code source sur GitHub a été ajouté dans le pied de page.",
      "Ta collection (et celles des autres joueurs) peut maintenant être triée par taux de rareté, les cartes les moins tirées en premier.",
      "En ouvrant une carte, on voit maintenant son taux de rareté : combien d'exemplaires ont été tirés, sur l'ensemble des cartes tirées par les joueurs.",
      "Ajout d'un top 10 des collections les plus complètes sur l'accueil (réservé aux comptes inscrits, les invités sont invités à s'inscrire pour y figurer).",
    ],
    en: [
      "You can now share a specific card: a \"Share card\" button in the card view copies (or sends) a public link to its page, with a preview in chat apps.",
      "When opening a booster, cards are now revealed from most common to rarest, saving the best pull for last.",
      "In a trade, you can now search your cards by name to add them to your offer, and load more of your collection beyond the first cards.",
      "The project is now open source: a link to the source code on GitHub was added to the footer.",
      "Collections can now be sorted by rarity rate, with the least-dropped cards first.",
      "Opening a card now shows its rarity rate: how many copies have dropped, out of all the cards players have drawn.",
      "Added a top 10 of the most complete collections to the home page (registered accounts only - guests are prompted to sign up to appear).",
    ],
  },
  {
    date: "2026-09-29",
    fr: [
      "Un compte invité n'est désormais créé qu'à l'ouverture de ton premier booster, plutôt qu'à ta simple arrivée sur le site.",
      "En filtrant le classeur par « Compétence », tu peux maintenant affiner par profession grâce à des chips multi-sélection.",
      "Le compteur du classeur (X / Y cartes uniques) tient maintenant compte des filtres actifs pour le total, pas seulement pour ce que tu possèdes.",
      "Tu peux désormais partager ta collection : un bouton « Partager ma collection » copie un lien public en lecture seule vers ton classeur.",
      "Le classeur (et sa version partagée) chargent maintenant les cartes par pages de 100 au défilement, avec le numéro de page conservé dans l'URL.",
      "Les cartes s'affichent maintenant sur 2 colonnes sur mobile au lieu d'une seule, pour éviter qu'elles ne soient trop larges.",
      "Corrigé : les boosters standard ne tiraient jamais de cartes Lieu ou Héros/PNJ, elles sont maintenant bien dans le pool.",
      "Ajout des familles de cartes Objet (377 cartes : matériaux, miniatures, objets de quête, clés, monnaies, consommables) et Lore (16 cartes), synchronisées depuis le wiki.",
      "En consultant la collection partagée de quelqu'un, un bouton « Proposer un échange » apparaît maintenant sur chaque carte, et pré-remplit directement l'offre de cette personne avec la carte souhaitée.",
      "Les comptes invités ne peuvent plus proposer ni recevoir d'échanges - il faut créer un compte pour échanger des cartes.",
      "La jauge d'illustrations de la communauté se déplie maintenant au clic pour montrer le détail par famille de carte.",
      "Les pseudos des classements (illustrateurs, collections) sont maintenant cliquables et mènent vers la collection du joueur.",
    ],
    en: [
      "A guest account is now only created when you open your first booster, rather than the moment you land on the site.",
      "When filtering the binder by \"Skill\", you can now further narrow it down by profession using multi-select chips.",
      "The binder's counter (X / Y unique cards) now applies active filters to the total too, not just to what you own.",
      "You can now share your collection: a \"Share my collection\" button copies a public, read-only link to your binder.",
      "The binder (and its shared view) now load cards in pages of 100 as you scroll, with the page number kept in the URL.",
      "Cards now display in 2 columns on mobile instead of 1, so they no longer look oversized.",
      "Fixed: standard boosters never drew Location or Hero/NPC cards - they're now properly in the pool.",
      "Added the Item (377 cards: materials, miniatures, quest items, keys, currencies, consumables) and Lore (16 cards) card families, synced from the wiki.",
      "When browsing someone else's shared collection, a \"Propose a trade\" button now appears on each card, and pre-fills their offer with the exact card you wanted.",
      "Guest accounts can no longer propose or receive trades - you need an account to trade cards.",
      "The community illustrations gauge now expands on click to show a breakdown by card family.",
      "Leaderboard handles (illustrators, collections) are now clickable and link to that player's collection.",
    ],
  },
  {
    date: "2026-09-28",
    fr: [
      "Ajout de cette page pour suivre publiquement l'évolution du projet.",
      "Le classeur regroupe désormais chaque carte en une seule tuile, avec un badge indiquant le nombre d'exemplaires possédés, et peut être trié par famille, rareté ou nombre d'exemplaires.",
      "Les cartes tout juste tirées d'un booster sont mises en évidence quand elles sont nouvelles pour toi.",
      "Ajout d'une jauge de complétion des illustrations communautaires et d'un classement des meilleurs illustrateurs sur l'accueil.",
      "Ajout de la famille de cartes « Lieu », synchronisée depuis le wiki.",
      "Les filtres du classeur (famille, rareté) restent maintenant dans l'URL.",
      "Les comptes invités sont invités à créer un compte juste après l'ouverture d'un booster, pour sécuriser leur collection.",
      "Le Kamadan (marché entre joueurs) est temporairement masqué, le temps d'en retravailler le fonctionnement.",
      "Les boosters se rechargent maintenant toutes les heures (au lieu de 12h).",
      "Ajout d'une page de statistiques pour les administrateurs.",
      "Les illustrations proposées par un administrateur sont désormais approuvées automatiquement.",
      "Nettoyage de textes de cartes encore partiellement en français (armes, boss, héros, compétences).",
    ],
    en: [
      "Added this page to publicly track the project's progress.",
      "The binder now groups each card into a single tile, with a badge showing how many copies you own, and can be sorted by family, rarity, or number of copies.",
      "Cards you just pulled from a booster are now highlighted when they're new to you.",
      "Added a community-illustration completion gauge and a top-illustrators leaderboard to the home page.",
      "Added the Location card family, synced from the wiki.",
      "Collection filters (family, rarity) now stay in the URL.",
      "Guest accounts are now prompted to create an account right after opening a booster, to secure their collection.",
      "The Kamadan (player marketplace) is temporarily hidden while its design gets rethought.",
      "Boosters now refill every hour (instead of every 12h).",
      "Added a stats page for admins.",
      "Illustrations submitted by an admin are now auto-approved.",
      "Cleaned up card text that was still partly in French (weapons, bosses, heroes, skills).",
    ],
  },
  {
    date: "2026-09-27",
    fr: [
      "Lancement de GWTCG : ouverture de boosters, classeur, échanges et enchères entre joueurs.",
      "Rebranding du projet en GWTCG (auparavant GuildMasters).",
      "Le nom des cartes n'affiche plus le niveau de qualité de l'arme en double, la couleur de la carte le montre déjà.",
      "Ajout du support PWA (installable sur mobile et bureau).",
    ],
    en: [
      "GWTCG launches: booster openings, a binder, trading, and player auctions.",
      "Rebranded the project to GWTCG (previously GuildMasters).",
      "Card titles no longer repeat the weapon's quality tier - the card's color already shows it.",
      "Added PWA support (installable on mobile and desktop).",
    ],
  },
];
