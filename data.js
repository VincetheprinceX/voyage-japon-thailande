/*
  ============================================================
  DONNÉES DU VOYAGE: le seul fichier à modifier pour le contenu.
  ============================================================
  - Dates au format "AAAA-MM-JJ", heures au format "HH:MM".
  - pays: "japon" ou "thailande".
  - Ne mets PAS de numéros de passeport ni de données bancaires ici:
    le site est public (voir README.md).
*/

const TRIP = {
  titre: "Japon & Thaïlande",
  sousTitre: "Notre carnet de voyage",
  // Bandeau affiché en haut des pages tant que le programme n'est pas complet (mettre "" pour le retirer)
  bandeau: "",

  voyageurs: ["Marine the Queen", "Vince the Prince"],
  debut: "2026-12-25",
  fin: "2027-01-10",

  // Taux de secours du convertisseur (1 € = ...) : l'app prend le taux du jour toute seule (voir app.js)
  taux: { JPY: 172, THB: 36 },
  tauxDate: "2026-12-30",

  // Grandes étapes (une par hébergement). "au" = jour du départ.
  etapes: [
    // photo : image dans le dossier img/ (photos Unsplash)
    { pays: "japon", ville: "Tokyo · Yanaka", du: "2026-12-27", au: "2026-12-28", photo: "img/tokyo-yanaka.jpg", gps: [35.725613, 139.768851] },
    { pays: "japon", ville: "Hakone", du: "2026-12-28", au: "2026-12-29", photo: "img/hakone.jpg", gps: [35.229797, 139.105904] },
    { pays: "japon", ville: "Kamakura", du: "2026-12-29", au: "2026-12-31", photo: "img/kamakura.jpg", gps: [35.3191, 139.5526] },
    { pays: "japon", ville: "Tokyo · Asakusa", du: "2026-12-31", au: "2027-01-02", photo: "img/tokyo-asakusa.jpg", gps: [35.718265, 139.799973] },
    { pays: "thailande", ville: "Bangkok", du: "2027-01-03", au: "2027-01-04", photo: "img/bangkok.jpg", gps: [13.7499, 100.5043] },
    { pays: "thailande", ville: "Koh Kood", du: "2027-01-04", au: "2027-01-09", photo: "img/koh-kood.jpg", gps: [11.603993, 102.540181] },
  ],

  // Programme jour par jour
  // type (pour l'icône) : vol, train, transport, hotel, temple, sanctuaire, visite, nature, onsen, spa,
  //                       bateau, plage, the, repas, shopping, velo, bagages, fete, autre
  jours: [
    {
      date: "2026-12-25",
      ville: "Paris",
      titre: "Marine rejoint Paris · nuit à Roissy",
      activites: [
        { heure: "16:30", titre: "Départ de Salon-de-Provence pour l'aéroport Marseille Provence", type: "transport", note: "Environ 30 min de route. Départ conseillé vers 16:30 pour déposer la valise en soute bien avant 17:50" },
        { heure: "17:50", titre: "Heure limite d'enregistrement et de dépôt de la valise", type: "bagages", note: "Aéroport Marseille Provence (MRS), terminal 1" },
        { heure: "18:20", titre: "Vol AF7341 Marseille → Paris CDG", type: "vol", note: "Air France · environ 1 h 35 de vol" },
        { heure: "19:55", titre: "Arrivée à Paris CDG, terminal 2F", type: "vol", note: "Récupérer la valise en soute" },
        { logement: "citizenM Paris Charles de Gaulle Airport", titre: "Nuit au citizenM Paris Charles de Gaulle Airport, avec Vince", type: "hotel", note: "On y dort tous les deux. Arrivée à partir de 14:00. À Roissypole, à 5 min à pied du terminal 3. En RER B : descendre à Aéroport Charles de Gaulle 1, pas à CDG 2. Depuis le terminal 2 : navette CDGVAL gratuite", lieu: "citizenM Paris Charles de Gaulle Airport, 7 Rue de Rome, Roissy-en-France", gps: [49.0095, 2.5563] },
      ],
    },
    {
      date: "2026-12-26",
      ville: "Paris",
      titre: "Départ !",
      activites: [
        { titre: "Check-out du citizenM et CDGVAL jusqu'au terminal 1", type: "hotel", note: "Départ jusqu'à 11:00, mais il faut être au terminal 1 à 07:40" },
        { heure: "07:40", titre: "Arrivée à l'aéroport CDG, terminal 1", type: "transport", note: "3 h avant le vol international" },
        { titre: "Enregistrement et dépôt des valises au comptoir China Southern", type: "bagages", note: "Comptoirs T1-5, fermeture à 09:40. Pas d'enregistrement en ligne pour ce vol : on reçoit nos cartes d'embarquement ici. Passeports à la main. Demander si les valises sont étiquetées jusqu'à Tokyo Haneda (HND)." },
        { heure: "10:40", titre: "Vol CZ348 Paris → Canton", type: "vol", note: "Porte 16, terminal 1 · embarquement 09:40, fermeture de la porte 10:20 · sièges 58A / 58B · China Southern, 11 h 45 de vol. Porte à revérifier sur les écrans." },
      ],
    },
    {
      date: "2026-12-27",
      ville: "Tokyo",
      titre: "Arrivée à Tokyo",
      activites: [
        { heure: "05:25", titre: "Arrivée à Canton (CAN), terminal 2", type: "vol", note: "Correspondance de 3 h 25" },
        { heure: "08:50", titre: "Vol CZ385 Canton → Tokyo Haneda", type: "vol", note: "Embarquement 08:10 · carte d'embarquement déjà reçue à Paris, porte exacte à lire sur les écrans à Canton · siège de Vince : 74E · China Southern, environ 3 h 45 de vol" },
        { heure: "13:35", titre: "Arrivée à Tokyo Haneda (HND), terminal 3", type: "vol", note: "Visit Japan Web fait pour nous deux (immigration et douane) : à l'immigration puis à la douane, chacun montre son QR code. Dans Visit Japan Web, voyage « Japon dec 2026 » > Display QR Code, en changeant le demandeur (Applicant) pour l'autre. Avoir une capture d'écran des 2 QR codes au cas où il n'y aurait pas de réseau" },
        { titre: "Envoi des deux grandes valises à Kamakura avec Yamato", type: "bagages", note: "Après l'immigration et les bagages. Comptoir Yamato Transport du terminal 3 : 2e étage (2F), hall des arrivées internationales, à droite en sortant de la zone des arrivées (5:00 – 23:00, tél. +81 3-6428-0661). Adresse : Hotel Metropolitan Kamakura, 1-8-1 Komachi, Kamakura, Kanagawa. Service Airport TA-Q-BIN, livraison en 2 jours minimum : envoi le 27 pour le 29, c'est dans les délais (l'heure limite pour un envoi le jour même dépend du comptoir). Demander une livraison le mardi 29 déc., créneau 14:00 – 16:00, et faire confirmer la date et le créneau. Service client Yamato en anglais : +81 3-6834-7503 (8:00 – 21:00). Environ 5 780 ¥ par valise de 160 cm / 25 kg max vers Kanagawa, la 2e selon ses dimensions et son poids. Puis transfert vers Yanaka", lieu: "Haneda Airport Terminal 3", gps: [35.5437, 139.7684] },
        { logement: "Airbnb à Yanaka", heure: "15:00", titre: "Installation à l'Airbnb de Yanaka", type: "hotel", note: "Arrivée possible à partir de 15 h", lieu: "7-chōme-17-7 Yanaka, Taitō-ku, Tokyo", gps: [35.725613, 139.768851] },
        { heure: "15:10", titre: "Balade dans les ruelles de Yanaka", type: "visite", note: "Jusqu'à 16:30, tant qu'il fait encore jour", lieu: "Yanaka, Taitō-ku, Tokyo", gps: [35.7277, 139.7653] },
        { heure: "16:30", titre: "Retour à l'Airbnb, sieste et repos", type: "hotel", note: "Jusqu'à 17:45" },
        { heure: "18:00", titre: "Taxi vers Ueno", type: "transport" },
        { heure: "18:30", titre: "Head spa chez Riraspa à Ueno Okachimachi", type: "spa", note: "Jusqu'à 19:50 (80 min) · Hayama Building, 3e étage · 2 min à pied de la gare d'Okachimachi, 4 min de la gare d'Ueno", lieu: "東京都台東区上野6-5-1 羽山ビル3F", adresse: "6-5-1 Ueno, Taito-ku, Tokyo 110-0005, Japan", nom: "Riraspa", gps: [35.708751, 139.775608] },
        { heure: "20:00", titre: "Retour en taxi à Yanaka", type: "transport", note: "Vers 20:00–20:30, puis soirée tranquille" },
      ],
    },
    {
      date: "2026-12-28",
      ville: "Hakone",
      titre: "Hakone-jinja, bateau pirate et onsen",
      activites: [
        { titre: "Check-out de l'Airbnb Yanaka", type: "hotel", note: "À 10:00 au plus tard. En pratique, partir vers 9:00 – 9:15 pour le Romancecar de 10:00 à Shinjuku" },
        { titre: "Airbnb → Nippori, puis train jusqu'à Shinjuku", type: "train" },
        { titre: "Activer le pass Hakone dans l'appli EMot", type: "train", note: "Avant les portiques Odakyu de Shinjuku. Ouvrir l'appli EMot (ou emot-tickets.jp), connecté avec la même méthode qu'à l'achat, puis My Page > List of owned tickets > Activate. Le pass n'existe que dans l'espace EMot, pas par e-mail, et les captures d'écran ne sont pas acceptées : garder du réseau et de la batterie. Un seul téléphone pour nous deux (pass « pour groupe ») : on passe les portiques ensemble" },
        { heure: "10:00", titre: "Romancecar Hakone 3 (GSE) : Shinjuku → Hakone-Yumoto", type: "train", note: "Arrivée 11:27 · voiture 05, places 4A et 4B · 2 adultes · supplément express déjà payé (2 300 ¥ au total) · le trajet de base est couvert par notre pass Hakone : présenter son QR code aux portiques" },
        { heure: "11:27", titre: "Dépôt des sacs à l'Odakyu Sightseeing Service Center", type: "bagages", note: "Les grandes valises sont parties à Kamakura avec Yamato : il ne reste que nos petits bagages pour Hakone. Jusqu'à 11:50. Descendre du train, suivre les panneaux de sortie jusqu'au hall principal au 2e étage, repérer l'Odakyu Sightseeing Service Center (dans la gare, ouvert 9:00 – 19:00) et laisser les sacs à la consigne temporaire. Ne garder que le nécessaire pour la journée", lieu: "Gare de Hakone-Yumoto", gps: [35.2332, 139.1035] },
        { heure: "11:50", titre: "Déjeuner rapide à la gare", type: "repas", note: "Sandwichs et boissons achetés dans la gare, mangés vite (jusqu'à 12:05)" },
        { heure: "12:13", titre: "Bus Hakone Tozan vers Moto-Hakone-ko, quai n° 2", type: "transport", note: "Vers 12:05 : passer les portillons de sortie, suivre « Bus for Hakone » / 箱根方面, prendre la passerelle vers les arrêts de bus de l'autre côté de la gare, descendre jusqu'au quai n° 2. Sur le panneau : ligne H ou R, destination 元箱根港 (Moto-Hakone-ko) ; le R passe par le Hakone-Shindo. Horaire de 12:13 à confirmer sur le tableau du jour. Trajet de 25 à 40 min, environ 1 210 ¥ par personne" },
        { heure: "12:45", titre: "Sanctuaire Hakone-jinja", type: "sanctuaire", note: "Arrivée à Moto-Hakone-ko vers 12:45 – 12:50, puis 10 à 15 min à pied en suivant Hakone Shrine / 箱根神社. Visite de 13:00 à 14:00 : allées de cèdres, escaliers de pierre, lanternes, bâtiments du sanctuaire, ambiance de forêt. Le Heiwa no Torii au bord du lac : photos depuis les abords, sans faire la longue file pour la photo au pied du portail", lieu: "Hakone Shrine", gps: [35.204, 139.0256] },
        { heure: "14:00", titre: "Retour au port de Moto-Hakone et temps de marge", type: "nature", note: "Suivre Moto-Hakone-ko / Sightseeing Cruise jusqu'au terminal des bateaux (vers 14:15), préparer les billets ou le Hakone Freepass. Jusqu'à 15:00 : profiter du lac et faire des photos. Être à l'embarquement quelques minutes avant le départ", lieu: "Hakone Sightseeing Cruise Motohakone-ko", gps: [35.2009, 139.0305] },
        { heure: "15:10", titre: "Bateau pirate Moto-Hakone-ko → Togendai-ko", type: "bateau", note: "Arrivée prévue 15:35 (environ 25 min). Horaire du tableau officiel d'hiver (1er déc. – 19 mars). Selon la météo et les conditions de navigation", lieu: "Togendai-ko, Hakone", bouton: "Arrivée à Togendai", gps: [35.237556, 138.994573] },
        { heure: "16:00", titre: "Bus Hakone Tozan ligne T : Togendai → Hakone-Yumoto, quai n° 1", type: "transport", note: "En descendant du bateau : sortir du terminal, rejoindre le bâtiment principal de Togendai, suivre « Hakone Tozan Bus » jusqu'au niveau 1F, quai n° 1. Sur le panneau : ligne T (桃源台線), direction Odawara. Descendre à 箱根湯本駅 (Hakone-Yumoto Station), arrivée vers 16:36. Le bus de 15:36 part trop tôt après le bateau. Vérifier le service du lundi 28 sur le tableau du jour" },
        { heure: "16:36", titre: "Récupérer nos sacs à la consigne de la gare", type: "bagages", note: "Nos sacs Longchamp, laissés le matin à l'Odakyu Sightseeing Service Center (hall principal, 2e étage, ouvert jusqu'à 19:00). On les garde avec nous pour l'onsen : pas de passage au logement. Si le bus a du retard, on a de la marge jusqu'à la navette de 17:00", lieu: "Gare de Hakone-Yumoto", gps: [35.2332, 139.1035] },
        { heure: "17:00", titre: "Navette gratuite de Hakone Yuryo, quai n° 7", type: "transport", note: "Devant la gare de Hakone-Yumoto, suivre « Hakone Yuryo Shuttle Bus ». Quelques minutes de trajet. Plan B : taxi (environ 3 min)" },
        { heure: "17:30", titre: "Onsen privé à Hakone Yuryo, bain Yamazakura", type: "onsen", note: "Jusqu'à 19:30 · 2 personnes · réservé, paiement sur place. Notre soirée détente après la journée à Hakone !", lieu: "Hakone Yuryo", gps: [35.233833, 139.095833] },
        { logement: "Kōgō Hakone-Yumoto 101", heure: "19:30", titre: "Arrivée au Kōgō Hakone-Yumoto 101 et nuit", type: "hotel", note: "Arrivée annoncée au logement vers 19:30 (accueil jusqu'à 23:00). Retour de l'onsen en navette jusqu'à la gare puis 8 à 12 min à pied, ou en taxi (environ 3 min). À garder quoi qu'il arrive : le sanctuaire, le bateau et l'onsen. Le reste s'adapte à la météo", lieu: "神奈川県足柄下郡箱根町湯本386-38", gps: [35.229797, 139.105904] },
      ],
    },
    {
      date: "2026-12-29",
      ville: "Hakone → Kamakura",
      titre: "Téléphérique, volcan puis Kamakura",
      activites: [
        { heure: "10:00", titre: "Check-out du Kōgō Hakone-Yumoto 101", type: "bagages", note: "Au plus tard, et vers 9:50 pour le train de 10:11 (10 min à pied jusqu'à la gare). Sacs à l'Odakyu Sightseeing Service Center comme hier, au 2e étage de la gare. Les grandes valises nous attendent à Kamakura" },
        { heure: "10:11", titre: "Train de Hakone-Yumoto à Gora", type: "train", note: "Arrivée 10:48, puis funiculaire 11:03 → Sounzan 11:14. Train suivant : 10:38, arrivée 11:18, funiculaire 11:30 → Sounzan 11:41. Compris dans le Hakone Freepass, aucun bus" },
        { heure: "11:15", titre: "Téléphérique de Sounzan à Owakudani", type: "nature", note: "Une cabine par minute environ, 10 min de trajet, au-dessus de la vallée volcanique. Ouvert de 9:00 à 16:15. Compris dans le Hakone Freepass" },
        { heure: "11:30", titre: "Owakudani : le volcan et le mont Fuji", type: "nature", note: "Environ 1 h sur place, fumerolles et œufs noirs. Il fait 3 °C avec du vent : bien se couvrir. Une partie des terrasses peut être fermée à cause du gel", lieu: "Owakudani, Hakone", gps: [35.244418, 139.019576] },
        { heure: "12:25", titre: "Redescente vers Hakone-Yumoto", type: "train", note: "Téléphérique vers Sounzan vers 12:25, funiculaire 12:46 → Gora 12:57, train 13:08 → Hakone-Yumoto 13:45. Récupérer les sacs" },
        { heure: "14:10", titre: "Train pour Kamakura", type: "train", note: "Hakone-Yumoto 14:10 → Odawara 14:24, JR 14:36 → Ofuna 15:12, JR 15:19 → Kamakura 15:25. Hors Freepass après Odawara : payer avec Suica. Train suivant : 14:34, arrivée 15:54" },
        { logement: "Hotel Metropolitan Kamakura", heure: "15:30", titre: "Installation à l'Hotel Metropolitan Kamakura", type: "hotel", note: "Nos deux grandes valises envoyées de Haneda par Yamato doivent y être livrées entre 14:00 et 16:00 : l'hôtel a confirmé qu'il les réceptionne et les garde pour nous", lieu: "Hotel Metropolitan Kamakura, 1-8-1 Komachi, Kamakura", gps: [35.3191, 139.5526] },
        { titre: "Komachi-dori", type: "shopping", lieu: "Komachi-dori, Kamakura", gps: [35.3232, 139.5532] },
        { titre: "Sanctuaire Tsurugaoka Hachimangu", type: "sanctuaire", lieu: "Tsurugaoka Hachimangu, Kamakura", gps: [35.3252, 139.5562] },
      ],
    },
    {
      date: "2026-12-30",
      ville: "Kamakura",
      titre: "Kamakura",
      activites: [
        { titre: "Temple Hase-dera", type: "temple", lieu: "Hasedera, Kamakura", gps: [35.3123, 139.5333] },
        { titre: "Sanctuaire Sasuke Inari", type: "sanctuaire", lieu: "Sasuke Inari Shrine, Kamakura", gps: [35.3244, 139.5393] },
        { titre: "Balade avec le train Enoden", type: "train" },
        { titre: "Plage de Yuigahama", type: "plage", lieu: "Yuigahama Beach, Kamakura", gps: [35.30912, 139.542211] },
        { titre: "Temple Engaku-ji", type: "temple", lieu: "Engaku-ji, Kamakura", gps: [35.3379, 139.5478] },
        { titre: "Petites rues et shopping", type: "shopping" },
      ],
    },
    {
      date: "2026-12-31",
      ville: "Tokyo",
      titre: "Kamakura → Asakusa → Skytree · Réveillon",
      activites: [
        { titre: "Balade dans Kamakura", type: "visite", note: "Récupérer les valises à l'hôtel vers 12:00, la gare est tout près" },
        { heure: "12:16", titre: "Train Kamakura → Asakusa avec les valises", type: "train", note: "Ligne Yokosuka, quai 2, direction Narita Airport, jusqu'à Shimbashi (13:09). Puis ligne Toei Asakusa à 13:19, arrivée à 13:33. Un seul changement, 1 122 ¥ chacun avec la Suica. Ensuite 20 min à pied ou un taxi. Train suivant avec un seul changement : 13:16, arrivée à 14:34" },
        { logement: "Airbnb à Asakusa", heure: "13:55", titre: "Installation à l'Airbnb d'Asakusa", type: "hotel", note: "L'hôte est d'accord : on peut entrer dès 12:30", lieu: "6-chōme-31-4 Asakusa, Taitō-ku, Tokyo", gps: [35.718265, 139.799973] },
        { heure: "15:41", titre: "Vincent : récupérer l'adaptateur à Yanaka", type: "transport", note: "Métro Ginza à Asakusa, un changement, arrivée à Nippori à 15:57, puis environ 5 min à pied. Même trajet au retour", lieu: "7-chōme-17-7 Yanaka, Taitō-ku, Tokyo", adresse: "7-17-7 Yanaka, Taito, Tokyo 110-0001, Japan", nom: "Airbnb à Yanaka", gps: [35.725613, 139.768851] },
        { heure: "15:42", titre: "Marine : Uniqlo à Skytree", type: "shopping", note: "Train Tobu à Asakusa, direct, 3 min, 157 ¥. Uniqlo : Tokyo Solamachi, niveau 3. Train retour à 16:28 ou 16:38", lieu: "Tokyo Solamachi, Skytree", adresse: "1-1-2 Oshiage, Sumida-ku, Tokyo 131-0045, Japan", nom: "Tokyo Solamachi", gps: [35.710353, 139.811396] },
        { heure: "16:45", titre: "On se retrouve au Matsuya pour les courses du réveillon", type: "shopping", note: "Dans la gare Tobu d'Asakusa, sous-sol B1. Ferme à 18:00. D'abord les poissons et les sushis, puis les tempuras. Vente spéciale du 31 devant l'ascenseur : soba faites main de Towada à 1 500 ¥", lieu: "Matsuya Asakusa, 1-4-1 Hanakawado, Taitō-ku, Tokyo", adresse: "1-4-1 Hanakawado, Taito-ku, Tokyo 111-0033, Japan", nom: "Matsuya Asakusa", gps: [35.711686, 139.798134] },
        { titre: "Pokémon Center de Skytree", type: "shopping", note: "Tokyo Solamachi, East Yard, niveau 4. Pas de cartes à l'unité ici : pour celles de Charles, direction Akihabara demain", lieu: "Tokyo Solamachi, Skytree", adresse: "1-1-2 Oshiage, Sumida-ku, Tokyo 131-0045, Japan", nom: "Tokyo Solamachi", gps: [35.710345, 139.812612] },
        { titre: "Grand repas japonais à l'Airbnb", type: "repas", note: "Le panier pour deux : sashimis (thon, saumon, sériole), sushis, tempuras de crevettes et légumes, petits plats traditionnels, quelques spécialités osechi du Nouvel An, toshikoshi soba (les nouilles du 31), mochi ou daifuku en dessert, boissons japonaises" },
        { heure: "23:15", titre: "Départ à pied vers le temple Sensō-ji", type: "visite", note: "Environ 10 min. Parapluies et vêtements chauds : 4 °C, petite pluie qui devrait s'arrêter vers minuit. Passer par la porte est, Nitenmon" },
        { heure: "23:50", titre: "Sensō-ji : le cortège part vers la cloche", type: "fete", note: "Se placer près de la petite colline Bentenyama, au sud-est du temple", lieu: "Senso-ji, Asakusa, Tokyo", gps: [35.7148, 139.7967] },
        { heure: "00:00", titre: "Bonne année ! Les 108 coups de cloche", type: "fete", note: "3 coups, puis 108, environ 40 min. Ils chassent les 108 passions humaines. Première prière de l'année à la même heure dans le hall principal, mais la file part de la porte Kaminarimon et elle est très longue. Fin de la cérémonie vers 01:30" },
      ],
    },
    {
      date: "2027-01-01",
      ville: "Tokyo",
      titre: "Nouvel An à Tokyo",
      activites: [
        { titre: "Prière du Nouvel An au Sensō-ji, si envie", type: "temple", note: "Le plus calme : entre 6:30 et 8:30. Hall principal ouvert jusqu'à 20:30", lieu: "Senso-ji, Asakusa, Tokyo", gps: [35.7148, 139.7967] },
        { heure: "12:00", titre: "Sanctuaire Imado, celui des chats porte-bonheur", type: "temple", note: "À moins de 10 min à pied de l'appartement. Il se présente comme le lieu de naissance du maneki-neko. Guichet ouvert de 9:00 à 16:00. Un peu de queue possible le 1er janvier", lieu: "Imado Shrine, Asakusa, Tokyo", adresse: "1-5-22 Imado, Taito-ku, Tokyo 111-0024, Japan", nom: "Imado Shrine", gps: [35.718929, 139.80397] },
        { heure: "13:15", titre: "Akihabara : les cartes Pokémon de Charles", type: "shopping", note: "Depuis Imado : départ vers 12:45, 19 min à pied puis Tsukuba Express d'Asakusa (13:09), direct, 5 min. Déjeuner sur place. Card Rush, à la sortie de la gare, 7e étage : ouvert de 11:00 à 19:00 le 1er janvier. Sinon Hareruya 2, à quelques minutes à pied (1-2-13 Sotokanda), 10:00 – 22:00. Dernier jour avant le départ", lieu: "Card Rush, Akihabara, Tokyo", adresse: "1-18-18 Sotokanda, Chiyoda-ku, Tokyo 101-0021, Japan", nom: "Card Rush Akihabara", gps: [35.69876, 139.772277] },
        { heure: "15:01", titre: "Train Akihabara → Shinjuku", type: "train", note: "Ligne JR Chūō-Sōbu, quai 5, direction Mitaka. Direct, arrivée à 15:20, 209 ¥ chacun. Puis environ 10 min à pied, sortie ouest" },
        { heure: "15:30", titre: "Mairie de Tokyo : le mont Fuji au coucher du soleil", type: "visite", note: "Observatoire gratuit au 45e étage, sans réservation. File d'attente possible. Dernière entrée à 17:00. Coucher du soleil à 16:38. Fuji visible seulement si les nuages se lèvent", lieu: "Tokyo Metropolitan Government Building, Shinjuku", adresse: "2-8-1 Nishi-Shinjuku, Shinjuku-ku, Tokyo 163-8001, Japan", nom: "Tokyo Metropolitan Government Building", gps: [35.689496, 139.691709] },
        { titre: "Vélo possible", type: "velo", note: "Si le temps le permet" },
      ],
    },
    {
      date: "2027-01-02",
      ville: "Tokyo",
      titre: "Tokyo → Bangkok",
      activites: [
        { heure: "09:50", titre: "Check-out de l'Airbnb d'Asakusa", type: "hotel", note: "À 10:00 au plus tard. Environ 20 min à pied avec les valises jusqu'à la station Asakusa de la ligne Toei Asakusa (pas celle de la ligne Ginza)" },
        { heure: "10:21", titre: "Train direct Asakusa → aéroport de Narita, terminal 2", type: "train", note: "Ligne Toei Asakusa, quai 2, direction Narita Airport. Direct, arrivée à 11:29 à la gare Narita Airport Terminal 2·3. 1 372 ¥ chacun avec la Suica, rien à réserver. Ne pas le rater : les suivants arrivent à 12:05" },
        { heure: "11:40", titre: "AirAsia : dépôt des valises", type: "bagages", note: "Enregistrement en ligne déjà fait. Le comptoir ferme en général 1 h avant le départ, donc vers 12:30. Terminal 2, comptoir à vérifier sur les écrans. Faire vérifier les passeports au comptoir : c'est demandé sur les cartes d'embarquement. 20 kg en soute chacun, et 7 kg en cabine au total, sac à main compris. Passeports et confirmation TDAC à la main. Manger un morceau après les contrôles, si le temps le permet" },
        { heure: "12:50", titre: "Embarquement du vol FD235", type: "vol", note: "Être à la porte à 12:50 au plus tard. Numéro de porte à lire sur les écrans" },
        { heure: "13:30", titre: "Vol FD235 Tokyo Narita → Bangkok Don Mueang, via Kaohsiung", type: "vol", note: "✅ Enregistrés. AirAsia · sièges 18B (Vincent) et 18C (Marine) · une carte d'embarquement par étape, donc deux chacun · arrêt technique d'1 h à Kaohsiung (Taïwan), de 17:00 à 18:00, sans changer d'avion · environ 9 h de voyage" },
        { heure: "20:35", titre: "Arrivée à Bangkok Don Mueang (DMK)", type: "vol", note: "2 h de moins qu'à Tokyo : 20:35 à Bangkok, 22:35 à Tokyo" },
        { logement: "Villa De Pranakorn", titre: "Transfert de l'hôtel jusqu'à Villa De Pranakorn", type: "transport", note: "Payé : berline de l'hôtel pour 2 avec bagages (1 700 THB). Le chauffeur attend dans le terminal à la sortie (Exit Gate) 11, avec une pancarte de l'hôtel. L'hôtel a confirmé le nouvel horaire : vol FD235, 20:35" },
      ],
    },
    {
      date: "2027-01-03",
      ville: "Bangkok",
      titre: "Vieux Bangkok et Chinatown",
      activites: [
        { heure: "10:30", titre: "Réveil tranquille et petit-déjeuner à l'hôtel", type: "repas", note: "On est arrivés la veille au soir : on peut commencer plus tôt. Piscine si l'envie, puis on se prépare sans se presser" },
        { heure: "12:00", titre: "Marché aux fleurs Pak Khlong Talat", type: "visite", note: "Orchidées, roses, lotus et guirlandes de jasmin, fleuristes et compositions traditionnelles. Ambiance locale et photos", lieu: "Pak Khlong Talat, Bangkok", gps: [13.7417, 100.4963] },
        { heure: "13:00", titre: "Déjeuner thaï dans le quartier", type: "repas", note: "Un petit restaurant autour du marché aux fleurs" },
        { heure: "14:00", titre: "Talat Noi, le vieux quartier chinois", type: "visite", note: "Petites ruelles historiques, anciennes maisons chinoises, street art, vieux ateliers, petits cafés et coins photo", lieu: "Talat Noi, Bangkok", gps: [13.7335, 100.5130] },
        { heure: "15:15", titre: "Song Wat Road", type: "visite", note: "Ancienne rue commerçante : façades historiques, vieilles boutiques, pause dans un café", lieu: "Song Wat Road, Bangkok", gps: [13.7376, 100.5085] },
        { heure: "16:00", titre: "Wat Traimit, le temple du Bouddha d'or", type: "temple", note: "Le Bouddha en or massif de 5,5 tonnes. Horaires à vérifier : le temple ferme en général vers 17:00, ne pas arriver plus tard. Épaules et genoux couverts", lieu: "Wat Traimit, Bangkok", gps: [13.7380, 100.5137] },
        { heure: "17:30", titre: "Yaowarat, la grande rue de Chinatown", type: "visite", note: "Enseignes lumineuses, lanternes, petites ruelles et ambiance animée", lieu: "Yaowarat Road, Bangkok", gps: [13.7412, 100.5083] },
        { heure: "18:30", titre: "Dîner street food à Chinatown", type: "repas", note: "Spécialités chinoises et thaïes, plusieurs petites adresses au fil de la balade" },
        { titre: "Retour à l'hôtel en Grab ou en taxi", type: "transport", note: "Tout est modulable selon la météo et la fatigue. Priorités : marché aux fleurs, Talat Noi, Wat Traimit et Chinatown. Pour se déplacer : Grab ou les bateaux. On ne cherche pas à tout faire" },
      ],
    },
    {
      date: "2027-01-04",
      ville: "Koh Kood",
      titre: "Bangkok → Trat → Koh Kood",
      activites: [
        { heure: "10:00", titre: "Check-out et taxi vers l'aéroport Suvarnabhumi", type: "hotel", note: "Compter 45 min à 1 h depuis la vieille ville" },
        { heure: "11:15", titre: "Arrivée à l'aéroport Suvarnabhumi (BKK)", type: "transport", note: "⚠️ Suvarnabhumi, pas Don Mueang où on a atterri le 3" },
        { heure: "12:45", titre: "Vol PG305 Bangkok → Trat", type: "vol", note: "Bangkok Airways · environ 1 h de vol" },
        { heure: "13:45", titre: "Arrivée à Trat (TDX)", type: "vol" },
        { titre: "Taxi de l'aéroport de Trat à l'embarcadère de Laem Sok", type: "transport", note: "Être à l'embarcadère à 15:30 au plus tard", lieu: "Laem Sok Pier, Koh Kood Express, Trat", gps: [12.0404, 102.5861] },
        { heure: "16:00", titre: "Catamaran Koh Kood Express : Laem Sok → Koh Kood", type: "bateau", note: "Arrivée à l'embarcadère d'Ao Salad · billets réservés" },
        { heure: "17:00", titre: "Navette jusqu'à l'Ajinta Resort", type: "transport", note: "Depuis l'embarcadère d'Ao Salad, comprise dans le billet" },
        { logement: "Ajinta Resort", titre: "Installation à l'Ajinta Resort, villa avec piscine", type: "hotel", note: "Arrivée possible 15:00 – 22:00", lieu: "Ajinta Resort, Koh Kood", gps: [11.603993, 102.540181] },
        { titre: "Plage de l'hôtel, baignade et coucher de soleil", type: "plage" },
        { titre: "Dîner au resort ou à proximité", type: "repas" },
      ],
    },
    {
      date: "2027-01-05",
      ville: "Koh Kood",
      titre: "Découverte des plages",
      activites: [
        { titre: "Matin : plage de Klong Chao", type: "plage", note: "Baignade et découverte de la plage", lieu: "Klong Chao Beach, Koh Kood", gps: [11.634, 102.5449] },
        { titre: "Déjeuner dans un restaurant en bord de mer", type: "repas" },
        { titre: "Après-midi : Bang Bao Beach ou Ao Tapao Beach", type: "plage", lieu: "Ao Tapao Beach, Koh Kood", gps: [11.65119, 102.534273] },
        { titre: "Retour à l'hôtel, piscine et détente", type: "hotel" },
        { titre: "Dîner libre", type: "repas" },
      ],
    },
    {
      date: "2027-01-06",
      ville: "Koh Kood",
      titre: "Nature et cascade",
      activites: [
        { titre: "Matin : cascade de Khlong Chao", type: "nature", note: "Petite randonnée dans la végétation tropicale, baignade dans le bassin naturel si possible", lieu: "Khlong Chao Waterfall, Koh Kood", gps: [11.6465, 102.5562] },
        { titre: "Déjeuner", type: "repas" },
        { titre: "Après-midi : kayak sur la rivière Khlong Chao", type: "bateau", note: "Si les conditions le permettent" },
        { titre: "Retour à l'hôtel et soirée tranquille", type: "hotel" },
      ],
    },
    {
      date: "2027-01-07",
      ville: "Koh Kood",
      titre: "Snorkeling et excursion en bateau",
      activites: [
        { titre: "Matin : excursion en bateau et snorkeling", type: "bateau", note: "⚠️ Pas encore réservée : réserver avant ou sur place. Koh Rang ou Koh Raet selon l'excursion et l'état de la mer. Journée prioritaire, à déplacer selon la météo" },
        { titre: "Déjeuner", type: "repas" },
        { titre: "Après-midi : retour à l'hôtel et détente", type: "hotel" },
        { titre: "Soirée libre", type: "autre" },
      ],
    },
    {
      date: "2027-01-08",
      ville: "Koh Kood",
      titre: "Village de pêcheurs · changement de chambre",
      activites: [
        { titre: "Matin : village de pêcheurs d'Ao Yai", type: "visite", note: "Promenade sur les pontons. Faire les valises avant de partir (check-out à 12:00)", lieu: "Ao Yai Fishing Village, Koh Kood", gps: [11.6072, 102.5935] },
        { heure: "12:00", titre: "Check-out de la villa avec piscine", type: "hotel", note: "Au plus tard. Demander à la réception de garder ou de déplacer les bagages" },
        { titre: "Déjeuner de fruits de mer", type: "repas" },
        { titre: "Après-midi : une dernière plage ou détente à l'hôtel", type: "plage" },
        { logement: "Ajinta Resort, 2e chambre", heure: "15:00", titre: "Installation dans la chambre Grand Deluxe Jacuzzi vue mer", type: "hotel" },
        { titre: "Dernière soirée à Koh Kood", type: "fete" },
      ],
    },
    {
      date: "2027-01-09",
      ville: "Koh Kood → Bangkok",
      titre: "Trat → Bangkok → retour",
      activites: [
        { titre: "Petit-déjeuner, dernière baignade et valises", type: "plage" },
        { heure: "12:00", titre: "Check-out de l'Ajinta Resort", type: "hotel", note: "Au plus tard (départ tardif possible jusqu'à 18:00, avec un supplément de 50 %)" },
        { heure: "14:00", titre: "Navette de l'Ajinta Resort à l'embarcadère d'Ao Salad", type: "transport", note: "Comprise dans le billet. Le billet indique 14:00 pour la navette comme pour le bateau : confirmer l'heure de prise en charge avec l'hôtel" },
        { heure: "14:00", titre: "Catamaran Koh Kood Express : Koh Kood → Laem Sok", type: "bateau", note: "Billets réservés" },
        { titre: "Taxi de l'embarcadère de Laem Sok à l'aéroport de Trat", type: "transport", note: "Pour le vol de 17:45", lieu: "Trat Airport", gps: [12.2808, 102.3236] },
        { heure: "17:45", titre: "Vol PG308 Trat → Bangkok Suvarnabhumi", type: "vol", note: "Bangkok Airways · environ 1 h de vol" },
        { heure: "18:45", titre: "Arrivée à Bangkok Suvarnabhumi (BKK)", type: "vol", note: "Billets séparés : récupérer les bagages et les ré-enregistrer chez British Airways" },
        { heure: "23:05", titre: "Vol BA2230 Bangkok → Londres Gatwick", type: "vol", note: "British Airways · environ 13 h 20 de vol" },
      ],
    },
    {
      date: "2027-01-10",
      ville: "Genève",
      titre: "Retour à la maison",
      activites: [
        { heure: "05:25", titre: "Arrivée à Londres Gatwick, terminal Sud", type: "vol", note: "Correspondance de 2 h 20, même terminal" },
        { heure: "07:45", titre: "Vol BA2550 Londres Gatwick → Genève", type: "vol", note: "British Airways · environ 1 h 45 de vol" },
        { heure: "10:30", titre: "Arrivée à Genève, terminal 1", type: "vol" },
      ],
    },
  ],

  // =====================================================================
  // CARNET PHOTO : nos nouvelles du jour, affichées dans le programme et sur l'accueil.
  //   { date: "AAAA-MM-JJ", texte: "Petit mot du jour", photos: [{ src: "photos/AAAA-MM-JJ/01.jpg", legende: "..." }] }
  //   Photos préparées avec : python outils/ajouter_photos.py AAAA-MM-JJ fichiers...
  //   (redimensionnées, GPS retiré). Le site est public : tout le monde avec le lien les voit.
  // =====================================================================
  journal: [
    {
      date: "2026-12-25",
      texte: "C'est parti ! Marine est en route pour l'aéroport CDG ✈️",
      photos: [
        { src: "photos/2026-12-25/01.jpg", legende: "Départ de la maison, avec Poppy" },
        { src: "photos/2026-12-25/02.jpg", legende: "À l'aéroport, carte d'embarquement en main" },
      ],
    },
    {
      date: "2026-12-26",
      texte: "Enregistrés, à bord, et c'est parti pour Tokyo via Canton ! Vincent ouvre la marche, Marine fait le selfie 🤳",
      photos: [
        { src: "photos/2026-12-26/01.jpg", legende: "CDG terminal 1 : sac orange sur le dos, carte d'embarquement en main, direction la porte 16" },
        { src: "photos/2026-12-26/02.jpg", legende: "Installés à bord, prochain arrêt : Canton ✈️" },
        { src: "photos/2026-12-26/03.jpg", legende: "Une paire d'écouteurs pour deux : l'amour, c'est aussi négocier la playlist 🎧✌️" },
      ],
    },
    {
      date: "2026-12-27",
      texte: "Transit en Chine, puis Tokyo, enfin ! 🇨🇳 → 🇯🇵 Première balade dans Yanaka au soleil couchant, premiers sushis (les assiettes parlent d'elles-mêmes 🍣) et Ueno de nuit 🏮",
      photos: [
        { src: "photos/2026-12-27/01.jpg", legende: "Escale à Canton : le bonnet et le sourire tiennent bon, la doudoune derrière est déjà passée en mode avion 😴✈️" },
        { src: "photos/2026-12-27/02.jpg", legende: "Bienvenue à Yanaka : une façade rose, des petits pains en vitrine et un vélo qui passe pile au bon moment 🚲" },
        { src: "photos/2026-12-27/04.jpg", legende: "Marine inspecte le poste de police du quartier. Rien à signaler 👮" },
        { src: "photos/2026-12-27/05.jpg", legende: "Le grand Bouddha du temple Tennō-ji : lui, le décalage horaire ne l'atteint pas 🧘" },
        { src: "photos/2026-12-27/06.jpg", legende: "Le soleil pile dans l'axe de la porte : Marine avait commandé la lumière ✨" },
        { src: "photos/2026-12-27/08.jpg", legende: "Vincent, sac orange et regard au loin : très zen, ou complètement perdu 🎒" },
        { src: "photos/2026-12-27/09.jpg", legende: "Yanaka Ginza à la tombée du jour : visiblement, tout Tokyo a eu la même idée que nous 🏮" },
        { src: "photos/2026-12-27/10.jpg", legende: "On a arrêté de compter les assiettes à la dixième 🍣" },
        { src: "photos/2026-12-27/11.jpg", legende: "Ameyoko, à Ueno : marché noir d'après-guerre où l'on vendait des bonbons (ame) quand le sucre manquait. Aujourd'hui, on y vend de tout, surtout à ceux qui n'avaient besoin de rien 🍬" },
        { src: "photos/2026-12-27/12.jpg", legende: "Un bar où l'on boit debout, tachinomi en japonais : pas de chaise, donc on sait tout de suite quand il faut rentrer 🏮" },
      ],
    },
    {
      date: "2026-12-28",
      texte: "Hakone en un jour : Romancecar, sanctuaire, bateau pirate, onsen et udon. Et le mont Fuji, sans un nuage, qui a posé toute la journée 🗻",
      photos: [
        { src: "photos/2026-12-28/01.jpg", legende: "Le dragon du sanctuaire de Hakone, préposé au lavage des mains. Il prend son travail très au sérieux 🐉" },
        { src: "photos/2026-12-28/02.jpg", legende: "Vincent devant l'anneau de paille qui purifie des malheurs de l'année. Le sac de courses, lui, attend toujours sa bénédiction 🛍️" },
        { src: "photos/2026-12-28/03.jpg", legende: "Le torii rouge les pieds dans l'eau, vu entre les cèdres : la même vue, sans la file d'attente 😎" },
        { src: "photos/2026-12-28/04.jpg", legende: "Bonnet, gants, lunettes de soleil et le mont Fuji en invité d'honneur 🗻" },
        { src: "photos/2026-12-28/05.jpg", legende: "Marine sourit, Vincent a sorti la capuche : au bord du lac Ashi, chacun gère le vent à sa façon 🌬️" },
        { src: "photos/2026-12-28/06.jpg", legende: "Un bateau pirate, le mont Fuji et un torii sur la même photo : le Japon n'a pas lésiné 🏴‍☠️" },
        { src: "photos/2026-12-28/07.jpg", legende: "Le mont Fuji sort de derrière sa colline. On ne s'en lasse pas, la preuve : c'est la troisième photo 📷" },
        { src: "photos/2026-12-28/08.jpg", legende: "L'onsen privé à la nuit tombée : après les bus et les bouchons, on l'avait bien mérité ♨️" },
        { src: "photos/2026-12-28/09.jpg", legende: "Vincent a commandé d'abord et demandé les avis du restaurant ensuite. Le tofu grillé, lui, reste très calme 🥢" },
        { src: "photos/2026-12-28/10.jpg", legende: "Udon à la viande pour Marine : une nouille à la fois, mais avec le sourire 🍜" },
      ],
    },
    {
      date: "2026-12-29",
      texte: "De Hakone à Kamakura : un volcan qui fume, des files d'attente qui n'en finissent pas, un supplément 1re classe pas vraiment prévu… et le mont Fuji au coucher du soleil pour tout faire oublier 🌅",
      photos: [
        { src: "photos/2026-12-29/01.jpg", legende: "Réveil sur les tatamis à Hakone. L'alcôve s'appelle un tokonoma : on y expose le plus bel objet de la pièce. Nous, on a mis un cabas à côté 🛍️" },
        { src: "photos/2026-12-29/02.jpg", legende: "Des cloches de vache offertes par la Suisse ! Le train de Hakone est jumelé avec les Chemins de fer rhétiques depuis 1979 : la ligne de la Bernina lui a servi de modèle. 10 000 km pour se sentir chez soi 🇨🇭" },
        { src: "photos/2026-12-29/03.jpg", legende: "Le téléphérique d'Owakudani, avec la mer tout au fond. La vue se mérite : la file d'attente avait presque la même altitude 🚡" },
        { src: "photos/2026-12-29/04.jpg", legende: "Owakudani, cratère né il y a environ 3 000 ans, et toujours de mauvaise humeur. Le jaune, c'est du soufre. L'odeur d'œuf pourri n'est pas fournie avec la photo 🌋" },
        { src: "photos/2026-12-29/11.jpg", legende: "Les œufs noirs d'Owakudani, format dégustation et format XXL. Le fer et le soufre de la source chaude noircissent la coquille, et la légende promet 7 ans de vie en plus par œuf. Marine a ADORÉ : à ce rythme, elle fêtera ses 150 ans 🥚" },
        { src: "photos/2026-12-29/06.jpg", legende: "L'Enoden, le petit train de Kamakura : en service depuis 1902, 10 km, 15 gares, et il passe à deux doigts des maisons 🚃" },
        { src: "photos/2026-12-29/12.jpg", legende: "Coucher de soleil à Inamuragasaki : le mont Fuji est à plus de 70 km et il arrive quand même à voler la vedette. La grue, elle, n'était pas invitée 🌅" },
        { src: "photos/2026-12-29/07.jpg", legende: "Inamuragasaki, un des lieux officiels pour admirer le mont Fuji. Le milan, lui, surveille surtout les goûters : ici, il les vole en plein vol 🦅" },
        { src: "photos/2026-12-29/09.jpg", legende: "Marine avait très faim. Marine a de nouveau le sourire. Mission accomplie 🥢" },
        { src: "photos/2026-12-29/10.jpg", legende: "À gauche, crevette et viande hachée au fromage coulant ; à droite, le tonkatsu, porc pané né à Tokyo vers 1899. Le sésame, on l'écrase soi-même : même au restaurant, on nous fait travailler 🐷" },
      ],
    },
    {
      date: "2026-12-30",
      texte: "Kamakura sous un ciel parfait : le mont Fuji les pieds dans l'eau, des surfeurs en plein hiver, un sanctuaire, un temple, une grande chance et une malchance. On vous laisse deviner qui a tiré quoi 🍀",
      photos: [
        { src: "photos/2026-12-30/01.jpg", legende: "Pancakes, œufs, bacon et même de la salade, pour l'équilibre. Marine a sorti le couteau et la fourchette : les baguettes ont droit à une pause 🥞" },
        { src: "photos/2026-12-30/02.jpg", legende: "Kamakura, fin décembre, moins de 10 °C : ici, on traverse la voie ferrée en combinaison et en tongs, la planche sur la tête. Le passage à niveau n'a même pas l'air surpris 🏄" },
        { src: "photos/2026-12-30/03.jpg", legende: "Le mont Fuji, à environ 70 km, et pas un nuage. Marine, elle, surveille surtout la vague qui vise ses baskets 🌊" },
        { src: "photos/2026-12-30/04.jpg", legende: "3 776 m de neige en arrière-plan, et aucun des deux ne le regarde 😘" },
        { src: "photos/2026-12-30/05.jpg", legende: "Le grand sanctuaire de Kamakura, prêt pour le Nouvel An : les deux panneaux disent « bienvenue au printemps ». Sur la plaque noire, le premier caractère est dessiné avec deux colombes, les messagères du dieu Hachiman 🕊️" },
        { src: "photos/2026-12-30/06.jpg", legende: "L'omikuji, la prédiction du sanctuaire. Marine a tiré « grande chance ». Vincent a tiré ça : « malchance ». Le papier précise qu'il ferait mieux d'écouter ce qu'on lui dit. Marine a adoré ce passage 😂" },
        { src: "photos/2026-12-30/07.jpg", legende: "L'Enoden se faufile entre les maisons et tout le monde s'arrête pour le regarder. Il a l'air centenaire, mais ce modèle rétro date de 1997 🚃" },
        { src: "photos/2026-12-30/08.jpg", legende: "Au temple Hase-dera, des centaines de petits Jizō, protecteurs des enfants et des voyageurs. Les familles les déposent en mémoire de leurs proches. On a baissé la voix 🙏" },
        { src: "photos/2026-12-30/09.jpg", legende: "La baie de Kamakura vue des hauteurs du Hase-dera, juste avant le soir. La vue se paie en marches d'escalier, mais elle les vaut 🌇" },
        { src: "photos/2026-12-30/10.jpg", legende: "Okonomiyaki : « okonomi », ce qu'on aime, et « yaki », grillé. Les copeaux de bonite dansent avec la chaleur. Vincent, lui, reste très sage : il attend le signal 🥢" },
      ],
    },
    {
      date: "2026-12-31",
      texte: "Dernier jour de 2026, et il commence par un coup de théâtre ✈️\n\nRésumé du feuilleton : on avait un vol pour Bangkok le 2 janvier. En juillet, la compagnie l'annule et nous glisse sur celui du 3, dans un e-mail que personne n'a remarqué. Trois jours avant le départ, rebondissement : le vol du 3 est surréservé ! Un site nous voyait partir le 2, un autre le 3, et l'avion, lui, ne nous voyait pas du tout. Quelques appels, beaucoup de tchats et deux ou trois cheveux blancs plus tard, on demande un vol le 2… et ce matin, c'est oui ! Bilan de l'opération : on part le 2 janvier. Comme prévu 😂\n\nLe soir, réveillon à l'appartement et nuit du Nouvel An au temple Sensō-ji. Bonne année 2027 ! 🎉",
      photos: [
        { src: "photos/2026-12-31/01.jpg", legende: "Kamakura, 31 décembre au matin : la réponse vient de tomber, on a nos places pour Bangkok ! Un poing levé chacun, et trois jours de suspense qui retombent d'un coup ✊" },
        { src: "photos/2026-12-31/02.jpg", legende: "Vincent épluche les annonces immobilières, au cas où l'avion partirait sans nous. À droite, un kadomatsu : du pin et du bambou devant l'entrée, pour que la divinité du Nouvel An trouve la bonne porte 🎍" },
        { src: "photos/2026-12-31/03.jpg", legende: "Le pousse-pousse est né au Japon vers 1869. Moteur : deux jambes. Sièges chauffants : trois couvertures rouges. Et jamais de panne de batterie 🔋" },
        { src: "photos/2026-12-31/04.jpg", legende: "L'Airbnb d'Asakusa. On est deux, Marine a réservé quatre lits. Elle s'est trompée, mais elle présente ça comme une option de luxe : un lit chacun, et un de rechange 🛏️" },
        { src: "photos/2026-12-31/05.jpg", legende: "Livraison du Nouvel An à la japonaise. Ces baies rouges ressemblent au senryō, « mille pièces d'or », un porte-bonheur des bouquets de janvier. Une fortune, posée sur un porte-bagages et sans antivol 🚲" },
        { src: "photos/2026-12-31/06.jpg", legende: "Tokyo, un soir de pluie : un convoi de mini-décapotables passe, ailes en néon et conducteurs déguisés. Personne ne se retourne. Enfin si, nous 🏎️" },
        { src: "photos/2026-12-31/07.jpg", legende: "Réveillon maison : gyozas et sushis. Devant, un kagami mochi, deux gâteaux de riz empilés en offrande à la divinité de l'année. On ne le casse que vers le 11 janvier, pour le manger. Vincent le surveille déjà 🍊" },
        { src: "photos/2026-12-31/08.jpg", legende: "Le Sensō-ji, le plus vieux temple de Tokyo : fondé en 628, dit la tradition. Un arbre en fleurs en plein hiver, des stands de bonbons et une foule sous les parapluies. Même la file d'attente est zen 🏮" },
        { src: "photos/2026-12-31/09.jpg", legende: "La porte Hōzōmon et sa pagode à cinq étages. Leurs tuiles sont en titane, bien plus léger que l'argile : mieux vaut, en cas de séisme. Juste en dessous, l'autre attraction spirituelle du quartier : la banane au chocolat 🍌" },
        { src: "photos/2026-12-31/10.jpg", legende: "Bonne année 2027 depuis le Sensō-ji ! Vincent sourit : sa « malchance » tirée à Kamakura, il a décidé qu'elle ne valait que pour 2026 🎉" },
      ],
    },
  ],

  // =====================================================================
  // À FAIRE (onglet "À faire"), séparé par pays : seul le pays affiché est montré.
  //   titre  : court, en gras          detail : précision (facultatif)
  //   icone  : emoji                   date   : jour concerné ("AAAA-MM-JJ", facultatif)
  //   pays   : "japon" ou "thailande"  fait   : true = réglé (n'est plus affiché)
  // =====================================================================

  // Checklist du départ (page "Checklist", ouverte depuis "À faire") : on touche, ça disparaît.
  // Les coches restent sur le téléphone. Garder les "id" : c'est eux qui sont mémorisés.
  //   fait : true = déjà coché au départ
  checklist: [
    { titre: "Voiture", icone: "🚗", items: [
      { id: "v1", texte: "Terminer de ranger tous les cadeaux de Noël dans la voiture" },
      { id: "v2", texte: "Prendre les chocolats posés sur le bar pour la famille" },
      { id: "v3", texte: "Prendre la tablette de chocolat" },
      { id: "v4", texte: "Ne pas oublier mon sandwich" },
    ] },
    { titre: "Poppy", icone: "🐕", items: [
      { id: "p1", texte: "Prendre des croquettes supplémentaires" },
      { id: "p2", texte: "Mettre des croquettes en plus dans un Tupperware" },
      { id: "p3", texte: "Prendre ses bonbons" },
      { id: "p4", texte: "Prendre son os" },
    ] },
    { titre: "Valise", icone: "🧳", items: [
      { id: "b1", texte: "Terminer de ranger les habits d'hiver" },
      { id: "b2", texte: "Mettre les habits qui ont séché sur l'étendoir" },
      { id: "b3", texte: "Terminer de ranger tous mes sous-vêtements" },
      { id: "b4", texte: "Tout remettre correctement dans la valise" },
      { id: "b5", texte: "Faire un dernier check-up de la valise" },
      { id: "b6", texte: "Prendre ma brosse à dents" },
      { id: "b7", texte: "Prendre mon pyjama" },
      { id: "b8", texte: "Prendre mon chargeur" },
      { id: "b9", texte: "Prendre ma tablette pour regarder des films 🎬" },
      { id: "b10", texte: "Récupérer tous les petits sacs à côté de l'étendoir" },
      { id: "b11", texte: "Ajouter les affaires qui sont actuellement sur le bureau" },
    ] },
    { titre: "Avant de partir", icone: "🏠", items: [
      { id: "m1", texte: "Arroser les plantes" },
      { id: "m2", texte: "Vérifier une dernière fois toute la maison" },
      { id: "m3", texte: "Dernier coup d'œil pour ne rien oublier" },
    ] },
    { titre: "Dernière vérification", icone: "🔑", items: [
      { id: "k1", texte: "Téléphone" },
      { id: "k2", texte: "Portefeuille" },
      { id: "k3", texte: "Clés" },
      { id: "k4", texte: "Sandwich" },
    ] },
    { titre: "Déjà fait", icone: "✅", items: [
      { id: "d1", texte: "Passeport", fait: true },
      { id: "d2", texte: "Yens japonais", fait: true },
      { id: "d3", texte: "Affaires déjà préparées sur le bureau", fait: true },
    ] },
  ],

  // Points à vérifier / questions en suspens
  aVerifier: [
    { pays: "thailande", icone: "🛥️", date: "2027-01-09", titre: "Retour de Koh Kood le 9", detail: "Le billet indique 14:00 pour la navette et pour le bateau : confirmer avec l'Ajinta l'heure de prise en charge, et vérifier que la traversée + le taxi laissent assez de marge pour le vol de 17:45." },
  ],

  // Choses à faire avant ou pendant le voyage
  aFaire: [
    { pays: "japon", icone: "🚲", date: "2026-12-31", titre: "Appli de vélos en libre-service", detail: "HELLO CYCLING ou une autre, pour le 31 déc. et le 1er janv." },
    { pays: "japon", icone: "✈️", date: "2027-01-01", titre: "Enregistrement en ligne AirAsia", fait: true, detail: "Pour le vol FD235 du 2 janv., sur airasia.com ou dans l'appli AirAsia MOVE, avec la référence reçue par e-mail. À faire au plus tard la veille." },
    { pays: "thailande", icone: "🛂", date: "2027-01-02", titre: "Carte d'arrivée en Thaïlande (TDAC)", fait: true, detail: "Obligatoire et gratuite, une par personne, uniquement sur le site officiel tdac.immigration.go.th (les autres sites font payer : ce sont des arnaques). Se remplit dans les 3 jours avant l'arrivée : à faire entre le 31 déc. et le 2 janv. au matin. Date d'arrivée : le 2 janv. (on atterrit à 20:35), vol FD235, à Don Mueang. Adresse : Villa De Pranakorn, 543 Maha Chai Road, Bangkok 10200. Départ de Thaïlande le 9 janv., vol BA2230. Garder la confirmation reçue par e-mail sur le téléphone." },
    { pays: "thailande", icone: "🚘", date: "2027-01-02", titre: "Prévenir Villa De Pranakorn du nouvel horaire", fait: true, detail: "Billets confirmés : arrivée le 2 janv. à 20:35 avec le vol FD235, au lieu de 00:15. À envoyer sur leur WhatsApp, au moins 24 h avant, pour que le chauffeur soit là." },
    { pays: "thailande", icone: "🤿", date: "2027-01-07", titre: "Excursion bateau + snorkeling du jeudi 7", detail: "Pas encore réservée : décider si on réserve avant ou sur place (Koh Rang ou Koh Raet selon la mer)." },
    { pays: "thailande", icone: "🛵", date: "2027-01-04", titre: "Scooter à Koh Kood", detail: "À réserver pour le séjour du 4 au 9 janv." },
    { pays: "thailande", icone: "🛂", date: "2027-01-09", titre: "Infos passeport sur ba.com", detail: "À renseigner dans « Gérer ma réservation » avant le vol retour." },
  ],

  // Réservations, affichées dans l'onglet "Réservations"
  // ref : seule la fin est affichée (le site est public). Les références complètes sont dans les e-mails.
  reservations: {
    vols: [
      {
        titre: "Marseille → Paris (Marine)",
        pays: ["japon"],
        compagnie: "Air France",
        segments: [
          { vol: "AF7341", de: "Marseille MRS", deTerm: "T1", depart: "2026-12-25 18:20", a: "Paris CDG", aTerm: "T2F", arrivee: "2026-12-25 19:55" },
        ],
        bagages: "Avec une valise en soute",
        note: "Heure limite d'enregistrement : 17:50.",
      },
      {
        titre: "Paris → Tokyo",
        pays: ["japon"],
        compagnie: "China Southern Airlines",
        agence: "lastminute.com",
        ref: "•••053",
        segments: [
          { vol: "CZ348", de: "Paris CDG", deTerm: "T1", depart: "2026-12-26 10:40", a: "Canton CAN", aTerm: "T2", arrivee: "2026-12-27 05:25" },
          { vol: "CZ385", de: "Canton CAN", deTerm: "T2", depart: "2026-12-27 08:50", a: "Tokyo Haneda HND", aTerm: "T3", arrivee: "2026-12-27 13:35" },
        ],
        bagages: "Par personne : 2 bagages en soute, 1 bagage cabine, 1 petit sac (40 × 30 × 15 cm)",
        note: "Enregistrement fait à CDG. Paris → Canton : porte 16, embarquement 09:40, sièges 58A / 58B. Canton → Tokyo : embarquement 08:10, siège de Vince 74E.",
      },
      {
        titre: "Tokyo → Bangkok",
        pays: ["japon", "thailande"],
        compagnie: "AirAsia",
        agence: "via Thai Lion Air",
        ref: "•••Z6U",
        segments: [
          { vol: "FD235", de: "Tokyo Narita NRT", deTerm: "T2", depart: "2027-01-02 13:30", a: "Kaohsiung KHH", arrivee: "2027-01-02 17:00" },
          { vol: "FD235", de: "Kaohsiung KHH", depart: "2027-01-02 18:00", a: "Bangkok Don Mueang DMK", aTerm: "T1", arrivee: "2027-01-02 20:35" },
        ],
        bagages: "Par personne : 1 bagage en soute de 20 kg, 1 bagage cabine de 7 kg",
        note: "Remplace le vol Thai Lion Air SL395, annulé. Enregistrement fait : sièges 18B (Vincent) et 18C (Marine). Arrêt technique à Kaohsiung : on ne change pas d'avion.",
      },
      {
        titre: "Bangkok ⇄ Trat",
        pays: ["thailande"],
        compagnie: "Bangkok Airways",
        agence: "Gotogate",
        ref: "•••136",
        segments: [
          { vol: "PG305", de: "Bangkok Suvarnabhumi BKK", depart: "2027-01-04 12:45", a: "Trat TDX", arrivee: "2027-01-04 13:45" },
          { vol: "PG308", de: "Trat TDX", depart: "2027-01-09 17:45", a: "Bangkok Suvarnabhumi BKK", arrivee: "2027-01-09 18:45" },
        ],
        bagages: "Par personne : 1 bagage en soute de 20 kg, 1 bagage cabine de 7 kg (50 × 36 × 23 cm)",
        note: "Références compagnie pour l'enregistrement : •••HGX (aller) et •••T2R (retour).",
      },
      {
        titre: "Bangkok → Genève",
        pays: ["thailande"],
        compagnie: "British Airways",
        agence: "ba.com",
        ref: "•••Z5D",
        segments: [
          { vol: "BA2230", de: "Bangkok BKK", depart: "2027-01-09 23:05", a: "Londres Gatwick LGW", aTerm: "Sud", arrivee: "2027-01-10 05:25" },
          { vol: "BA2550", de: "Londres Gatwick LGW", deTerm: "Sud", depart: "2027-01-10 07:45", a: "Genève GVA", aTerm: "T1", arrivee: "2027-01-10 10:30" },
        ],
        bagages: "Par personne : 1 bagage en soute de 23 kg, 1 bagage cabine et 1 sac à main / sacoche",
        note: "Renseigner les infos passeport (API) dans « Gérer ma réservation » sur ba.com.",
      },
    ],
    hebergements: [
      {
        titre: "citizenM Paris Charles de Gaulle Airport",
        sousTitre: "Roissy · la veille du départ, pour nous deux",
        du: "2026-12-25", au: "2026-12-26",
        adresse: "7 Rue de Rome, Roissypole, 93290 Tremblay-en-France",
        plans: { adresse: "7 Rue de Rome, 93290 Tremblay-en-France, France", gps: [49.009521, 2.556734] },
        maps: "citizenM Paris Charles de Gaulle Airport",
        detail: "Arrivée à partir de 14:00 · départ jusqu'à 11:00 · à la gare CDG terminal 3, navette CDGVAL vers les terminaux 1 et 2",
        tel: "+33178902653",
        statut: "Confirmé",
      },
      {
        titre: "Airbnb à Yanaka",
        du: "2026-12-27", au: "2026-12-28",
        adresse: "7-chōme-17-7 Yanaka, Taitō-ku, Tokyo",
        plans: { adresse: "7-17-7 Yanaka, Taito, Tokyo 110-0001, Japan", gps: [35.725613, 139.768851] },
        detail: "Arrivée après 15:00 · départ avant 10:00",
      },
      {
        titre: "Kōgō Hakone-Yumoto 101",
        sousTitre: "康郷 箱根湯本101",
        du: "2026-12-28", au: "2026-12-29",
        adresse: "神奈川県足柄下郡箱根町湯本386-38",
        plans: { adresse: "386-38 Yumoto, Hakone, Ashigarashimo, Kanagawa 250-0311, Japan", gps: [35.229797, 139.105904] },
        detail: "Arrivée 15:00 – 23:00 · départ 8:00 – 10:00",
        statut: "Confirmé",
        note: "À Hakone-Yumoto, comme l'onsen Hakone Yuryo.",
      },
      {
        titre: "Hotel Metropolitan Kamakura",
        du: "2026-12-29", au: "2026-12-31",
        adresse: "1-8-1 Komachi, Kamakura, Kanagawa",
        plans: { adresse: "1-8-1 Komachi, Kamakura, Kanagawa 248-0006, Japan", gps: [35.319069, 139.552594] },
        maps: "Hotel Metropolitan Kamakura",
        detail: "Arrivée 15:00 – minuit · départ jusqu'à 11:00",
        tel: "+81467601111",
        statut: "Confirmé",
        note: "Nos deux grandes valises y sont livrées par Yamato le 29 déc. entre 14:00 et 16:00 (envoyées de Haneda le 27).",
      },
      {
        titre: "Airbnb à Asakusa",
        du: "2026-12-31", au: "2027-01-02",
        adresse: "6-chōme-31-4 Asakusa, Taitō-ku, Tokyo",
        plans: { adresse: "6-31-4 Asakusa, Taito, Tokyo 111-0032, Japan", gps: [35.718265, 139.799973] },
        detail: "Arrivée dès 12:30 le 31 (accord de l'hôte) · départ avant 10:00",
      },
      {
        titre: "Villa De Pranakorn",
        sousTitre: "Bangkok · chambre Deluxe",
        du: "2027-01-02", au: "2027-01-04",
        adresse: "543 Maha Chai Road, Bangkok 10200",
        plans: { adresse: "543 Maha Chai Road, Samran Rat, Phra Nakhon, Bangkok 10200, Thailand", gps: [13.749992, 100.504186] },
        maps: "Villa De Pranakorn, Bangkok",
        detail: "Arrivée 14:00 – minuit · départ jusqu'à 12:00",
        tel: "+6622211122",
        statut: "Confirmé",
        whatsapp: "+66 86 337 9543",
        note: "Arrivée le 2 janv. vers 22:00 (vol FD235, atterrissage à 20:35). Transfert depuis Don Mueang payé (voir Transports).",
      },
      {
        titre: "Ajinta Resort",
        sousTitre: "Koh Kood · villa avec piscine tropicale",
        du: "2027-01-04", au: "2027-01-08",
        adresse: "5 Moo 5, Klong Hin Beach, Koh Kood, Trat 23000",
        plans: { adresse: "5 Moo 5, Klong Hin Beach, Ko Kut, Trat 23000, Thailand", gps: [11.603993, 102.540181] },
        maps: "Ajinta Resort, Koh Kood",
        detail: "Petit-déjeuner compris · arrivée 15:00 – 22:00 · départ jusqu'à 12:00",
        tel: "+66816514744",
        statut: "Confirmé",
      },
      {
        titre: "Ajinta Resort, 2e chambre",
        sousTitre: "Koh Kood · Grand Deluxe Jacuzzi vue mer",
        du: "2027-01-08", au: "2027-01-09",
        adresse: "5 Moo 5, Klong Hin Beach, Koh Kood, Trat 23000",
        plans: { adresse: "5 Moo 5, Klong Hin Beach, Ko Kut, Trat 23000, Thailand", gps: [11.603993, 102.540181] },
        maps: "Ajinta Resort, Koh Kood",
        detail: "Arrivée 15:00 · départ 12:00 (départ tardif jusqu'à 18:00, avec un supplément de 50 %) · payé",
        tel: "+66948291965",
        statut: "Confirmé",
        note: "Même hôtel, autre chambre : on change de chambre le 8.",
      },
    ],
    transports: [
      {
        titre: "Romancecar Hakone 3",
        statut: "Payé",
        date: "2026-12-28", heure: "10:00",
        detail: "Shinjuku 10:00 → Hakone-Yumoto 11:27 · voiture 05, places 4A et 4B · supplément de 2 300 ¥ payé pour 2",
        note: "Le trajet de base est couvert par notre pass Hakone : passer les portiques avec son QR code. Le billet Romancecar a été acheté par Marine sur e-Romancecar, le site de réservation d'Odakyu : rien à montrer pour monter, on s'assoit à nos places. Si le contrôleur demande, Marine montre l'e-mail de confirmation d'Odakyu (« e-Romancecar: Notifying purchase completion ») ou le billet dans son espace e-Romancecar. Elle garde aussi sur elle la carte bancaire qui a servi à payer.",
      },
      {
        titre: "Pass Hakone numérique « pour groupe »",
        statut: "Payé",
        date: "2026-12-28",
        detail: "2 jours, valable les 28 et 29 déc. · 2 adultes, 14 200 ¥ · aller-retour Odakyu Shinjuku ↔ Odawara + tous les transports de la zone de Hakone (train de montagne, téléphérique, bateau pirate, bus)",
        note: "Un seul pass sur un téléphone pour nous deux : on reste ensemble. Dans l'appli ou le site EMot, se connecter avec la même méthode qu'à l'achat, puis My Page > List of owned tickets > Activate le 28. Il faut du réseau et de la batterie : les captures d'écran ne sont pas acceptées. Ne couvre pas Odawara → Kamakura (JR, avec la Suica).",
      },
      {
        titre: "Transfert Don Mueang → hôtel",
        statut: "Payé",
        pays: "thailande",
        date: "2027-01-02", heure: "20:35",
        detail: "Transfert privé de l'hôtel · Toyota Camry pour 2 avec bagages · 1 700 THB l'aller · prise en charge à l'arrivée du vol, nouvel horaire à communiquer à l'hôtel",
        lieu: "Don Mueang International Airport, Bangkok",
        note: "Le chauffeur attend dans le terminal à la sortie (Exit Gate) 11, avec une pancarte de l'hôtel. Il nous contacte sur WhatsApp. Annulation moins de 24 h avant ou absence : tout est facturé.",
      },
      {
        titre: "Koh Kood Express · aller",
        statut: "Réservé",
        date: "2027-01-04", heure: "16:00",
        detail: "Catamaran Laem Sok → Koh Kood (embarcadère d'Ao Salad), puis navette à 17:00 jusqu'à l'Ajinta Resort · 2 personnes",
        lieu: "Laem Sok Pier, Koh Kood Express, Trat",
        gps: [12.0404, 102.5861],
        note: "Être à l'embarcadère 30 min avant le départ. Billets électroniques sur busx.me.",
        ref: "•••6417",
      },
      {
        titre: "Koh Kood Express · retour",
        statut: "Réservé",
        date: "2027-01-09", heure: "14:00",
        detail: "Navette depuis l'Ajinta Resort, puis catamaran Koh Kood (Ao Salad) → Laem Sok · 2 personnes",
        alerte: "Le billet indique 14:00 pour la navette comme pour le bateau : confirmer l'heure de prise en charge avec l'hôtel.",
        ref: "•••6417",
      },
    ],
    activites: [
      {
        titre: "Head spa chez Riraspa à Ueno",
        statut: "Confirmé",
        date: "2026-12-27", heure: "18:30",
        detail: "80 min · Hayama Building, 3e étage · 2 min à pied de la gare d'Okachimachi",
        lieu: "東京都台東区上野6-5-1 羽山ビル3F",
        adresse: "6-5-1 Ueno, Taito-ku, Tokyo 110-0005, Japan", nom: "Riraspa", gps: [35.708751, 139.775608],
      },
      {
        titre: "Onsen privé à Hakone Yuryo",
        statut: "Confirmé",
        date: "2026-12-28", heure: "17:30",
        detail: "Bain privé Yamazakura · 120 min pour 2 · paiement sur place",
        lieu: "Hakone Yuryo",
        gps: [35.233833, 139.095833],
      },
    ],
  },

  // Infos pratiques par pays (onglet "Infos")
  infos: {
    japon: {
      nom: "Japon",
      nomLocal: "日本",
      photo: "img/japon.jpg",
      drapeau: "🇯🇵",
      fuseau: "Asia/Tokyo",
      monnaie: "Yen (JPY)",
      fiches: [
        { titre: "Urgences", lignes: ["Police : 110", "Ambulance / pompiers : 119"] },
        { titre: "Électricité", lignes: ["Prises type A (2 fiches plates), 100 V", "Adaptateur nécessaire"] },
        { titre: "Argent", lignes: ["Le liquide reste très utilisé", "Retrait aux distributeurs des 7-Eleven et des bureaux de poste", "Pas de pourboire"] },
        { titre: "Savoir-vivre", lignes: ["Retirer ses chaussures dans les maisons, ryokans et certains temples", "Pas de téléphone à voix haute dans les trains", "On ne mange pas en marchant"] },
        { titre: "Nos téléphones", lignes: [
          "Pas besoin de carte SIM : nos deux forfaits sont les mêmes", "Internet inclus au Japon et en Thaïlande : 40 Go par mois chacun à pleine vitesse, puis débit très lent. Le compteur repart le 1er janv.",
          "300 min d'appels par mois chacun : appels locaux, entre le Japon et la Thaïlande, et vers la Suisse",
          "Appels vers la France non inclus : passer par WhatsApp",
          "Activer l'itinérance des données sur le téléphone en arrivant",
          "Ce qui n'est pas inclus est bloqué (plafond de frais à 0 CHF) : pas de mauvaise surprise sur la facture",
        ] },
        { titre: "Bateau pirate du lac Ashi", lignes: [
          "Une boucle : Togendai → Hakonemachi (25 min) → Moto-Hakone (10 min) → Togendai (25 min)",
          "Le 28 déc., on prend le bateau de 15:10 à Moto-Hakone-ko, arrivée à Togendai à 15:35 (tableau officiel d'hiver, du 1er déc. au 19 mars)",
          "Puis bus ligne T de 16:00 au quai n° 1 de Togendai, arrivée à Hakone-Yumoto vers 16:36",
          "Autres départs de Moto-Hakone-ko vers Togendai relevés sur hakonenavi.jp : 10:45, 11:30, 12:45, 13:25, 14:00, 15:45 (pas sûr que ce soit le tableau d'hiver)",
          "Le pont du bateau donne sur le torii de Hakone-jinja et, par temps clair, sur le mont Fuji",
        ] },
      ],
      phrases: [
        { fr: "Bonjour", local: "Konnichiwa" },
        { fr: "Merci (beaucoup)", local: "Arigatō (gozaimasu)" },
        { fr: "Excusez-moi / pardon", local: "Sumimasen" },
        { fr: "Oui / non", local: "Hai / Iie" },
        { fr: "Combien ça coûte ?", local: "Ikura desu ka ?" },
        { fr: "L'addition, s'il vous plaît", local: "Okaikei onegaishimasu" },
        { fr: "Parlez-vous anglais ?", local: "Eigo o hanasemasu ka ?" },
      ],
    },
    thailande: {
      nom: "Thaïlande",
      nomLocal: "ประเทศไทย",
      photo: "img/thailande.jpg",
      drapeau: "🇹🇭",
      fuseau: "Asia/Bangkok",
      monnaie: "Baht (THB)",
      fiches: [
        { titre: "Urgences", lignes: ["Police touristique : 1155 (anglais)", "Police : 191", "Urgences médicales : 1669"] },
        { titre: "Électricité", lignes: ["Prises types A, B, C et O, 220 V", "Les prises françaises passent souvent, adaptateur conseillé"] },
        { titre: "Argent", lignes: ["Frais fixes à chaque retrait (environ 220 THB)", "Négocier dans les marchés et les tuk-tuks", "Pourboire apprécié mais pas obligatoire"] },
        { titre: "Savoir-vivre", lignes: ["Épaules et genoux couverts dans les temples", "Ne jamais critiquer la famille royale", "Ne pas toucher la tête des gens"] },
        { titre: "Nos téléphones", lignes: [
          "Pas besoin de carte SIM : nos deux forfaits sont les mêmes", "Internet inclus au Japon et en Thaïlande : 40 Go par mois chacun à pleine vitesse, puis débit très lent. Le compteur repart le 1er janv.",
          "300 min d'appels par mois chacun : appels locaux, entre le Japon et la Thaïlande, et vers la Suisse",
          "Appels vers la France non inclus : passer par WhatsApp",
          "Activer l'itinérance des données sur le téléphone en arrivant",
          "Ce qui n'est pas inclus est bloqué (plafond de frais à 0 CHF) : pas de mauvaise surprise sur la facture",
        ] },
        { titre: "Koh Kood selon la météo", lignes: ["☀️ Beau temps : snorkeling et bateau, plages, kayak, couchers de soleil", "⛅ Temps variable : cascade de Khlong Chao, village de pêcheurs d'Ao Yai, balades sur l'île", "🌧️ Pluie : massage thaï, restaurant, piscine, villa et jacuzzi", "Programme flexible : plages et snorkeling en priorité quand la mer est belle"] },
        { titre: "Koh Kood : lieux à découvrir", lignes: ["Klong Chao Beach", "Bang Bao Beach", "Ao Tapao Beach", "Khlong Chao Waterfall", "Village de pêcheurs d'Ao Yai", "Koh Raet", "Koh Rang"] },
      ],
      phrases: [
        { fr: "Bonjour", local: "Sawasdee khrap (homme) / kha (femme)" },
        { fr: "Merci", local: "Khop khun khrap / kha" },
        { fr: "Pas de souci", local: "Mai pen rai" },
        { fr: "Combien ?", local: "Tao rai ?" },
        { fr: "Pas épicé, s'il vous plaît", local: "Mai phet" },
        { fr: "Délicieux", local: "Aroi" },
      ],
    },
  },
};
