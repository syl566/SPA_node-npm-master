const fs = require('fs');

// Chargement du fichier villes.json
const contenu = fs.readFileSync('./villes.json', 'utf-8');

// Conversion de la chaîne JSON en objet JavaScript
const data = JSON.parse(contenu);

// Affichage des 10 villes
console.log("=== Top 10 des villes les plus peuplées du monde ===\n");

data.villes.forEach((ville, index) => {
  console.log(
    `${index + 1}. ${ville.nom} (${ville.pays}) : ${ville.population} millions d'habitants`
  );
});