const jsonSingles = `{
  "titre": "Top 3 des singles les plus vendus en France",
  "source": "Wikipédia",
  "classements": [
    {
      "annee": 2010,
      "top3": [
        { "rang": 1, "titre": "WAKA WAKA (This Time for Africa)", "artiste": "Shakira",       "album": "WAKA WAKA (This Time for Africa)" },
        { "rang": 2, "titre": "Alors on danse",                   "artiste": "Stromae",       "album": "Cheese" },
        { "rang": 3, "titre": "Mignon, Mignon",                   "artiste": "René la Taupe", "album": "Mignon, Mignon" }
      ]
    },
    {
      "annee": 2011,
      "top3": [
        { "rang": 1, "titre": "Party Rock Anthem",   "artiste": "LMFAO",                 "album": "Sorry for Party Rocking" },
        { "rang": 2, "titre": "Rolling in the Deep", "artiste": "Adele",                 "album": "21" },
        { "rang": 3, "titre": "Over the Rainbow",    "artiste": "Israel Kamakawiwo'ole", "album": "Facing Future" }
      ]
    },
    {
      "annee": 2012,
      "top3": [
        { "rang": 1, "titre": "Ai se eu te pego",             "artiste": "Michel Teló",        "album": "Ai se eu te pego" },
        { "rang": 2, "titre": "Somebody That I Used to Know", "artiste": "Gotye feat. Kimbra", "album": "Making Mirrors" },
        { "rang": 3, "titre": "Call Me Maybe",                "artiste": "Carly Rae Jepsen",   "album": "Kiss" }
      ]
    },
    {
      "annee": 2013,
      "top3": [
        { "rang": 1, "titre": "Get Lucky",     "artiste": "Daft Punk feat. Pharrell Williams",  "album": "Random Access Memories" },
        { "rang": 2, "titre": "Blurred Lines", "artiste": "Robin Thicke feat. T.I. & Pharrell", "album": "Blurred Lines" },
        { "rang": 3, "titre": "Papaoutai",     "artiste": "Stromae",                            "album": "Racine Carrée" }
      ]
    },
    {
      "annee": 2014,
      "top3": [
        { "rang": 1, "titre": "Happy",          "artiste": "Pharrell Williams",                       "album": "G I R L" },
        { "rang": 2, "titre": "Prayer in C",    "artiste": "Lilly Wood & The Prick and Robin Schulz", "album": "Prayer in C" },
        { "rang": 3, "titre": "Dernière danse", "artiste": "Indila",                                  "album": "Mini World" }
      ]
    },
    {
      "annee": 2015,
      "top3": [
        { "rang": 1, "titre": "Lean On",     "artiste": "Major Lazer & DJ Snake feat. MØ", "album": "Lean On" },
        { "rang": 2, "titre": "Cheerleader", "artiste": "OMI",                             "album": "Cheerleader" },
        { "rang": 3, "titre": "Uptown Funk", "artiste": "Mark Ronson feat. Bruno Mars",    "album": "Uptown Special" }
      ]
    },
    {
      "annee": 2016,
      "top3": [
        { "rang": 1, "titre": "Cheap Thrills", "artiste": "Sia feat. Sean Paul",           "album": "This Is Acting" },
        { "rang": 2, "titre": "One Dance",     "artiste": "Drake feat. Wizkid & Kyla",     "album": "Views" },
        { "rang": 3, "titre": "This Girl",     "artiste": "Kungs vs Cookin' on 3 Burners", "album": "This" }
      ]
    },
    {
      "annee": 2017,
      "top3": [
        { "rang": 1, "titre": "Shape of You", "artiste": "Ed Sheeran",                    "album": "÷ (Divide)" },
        { "rang": 2, "titre": "Despacito",    "artiste": "Luis Fonsi feat. Daddy Yankee", "album": "Vida" },
        { "rang": 3, "titre": "Réseaux",      "artiste": "Niska",                         "album": "Commando" }
      ]
    },
    {
      "annee": 2018,
      "top3": [
        { "rang": 1, "titre": "Mafiosa",    "artiste": "Lartiste feat. Caroliina",    "album": "Clandestino" },
        { "rang": 2, "titre": "La même",    "artiste": "Maître Gims feat. Vianney",   "album": "La même" },
        { "rang": 3, "titre": "Désaccordé", "artiste": "Vald feat. Heuss l'Enfoiré", "album": "XEU" }
      ]
    },
    {
      "annee": 2019,
      "top3": [
        { "rang": 1, "titre": "Old Town Road",    "artiste": "Lil Nas X feat. Billy Ray Cyrus", "album": "7 EP" },
        { "rang": 2, "titre": "Au DD",            "artiste": "PNL",                             "album": "Deux Frères" },
        { "rang": 3, "titre": "Balance ton quoi", "artiste": "Angèle",                          "album": "Brol" }
      ]
    }
  ]
}`;
 
// Chaîne JSON → objet JavaScript

const singles = JSON.parse(jsonSingles);
 
// Exemples d'utilisation
console.log(singles.titre);
console.log(singles.classements[0].annee);           
console.log(singles.classements[0].top3[0].titre);  
console.log(singles.classements[3].top3[0].artiste); 
 
// Objet JavaScript → chaîne JSON (régénération)

const jsonRegenere = JSON.stringify(singles, null, 2);
console.log(jsonRegenere);

