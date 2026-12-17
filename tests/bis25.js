// v0.77.1 (M1, Tobias: Teststruktur vereinfachen, ohne Abdeckung zu verlieren):
// Die Tests der alten Level prüfen ihre Listen und Zahlen weiter wörtlich, aber
// nur für die Inhalte bis Level 25. Was ein neues Level dazubringt (Gebäude in
// einem Bereich, eine Einstellung in einer alten Maschine, Waren, Aufträge),
// prüft seine eigene Testdatei; Regeln für alle Level stehen in
// tests/regeln.test.js. Ein neues Level ändert die alten Tests deshalb nicht.
// Ändert sich ein alter Inhalt (auch sein Level), schlagen sie weiter an.
import { BUILDINGS, BUILD_TABS } from '../src/core/data/buildings.js';
import { RECIPES } from '../src/core/data/recipes.js';
import { buildingLevel, itemLevel, recipeLevel } from '../src/core/levels.js';

export const BIS = 25;

// Gebäude, Einstellungen (Rezepte) und Waren bis Level 25
export const buildings25 = (types) => types.filter((type) => buildingLevel(type) <= BIS);
export const recipeKeys25 = (keys) => keys.filter((key) => recipeLevel(key) <= BIS);
export const items25 = (types) => types.filter((type) => itemLevel(type) <= BIS);

// die Gebäude eines Bereichs im Katalog bis Level 25
export const tab25 = (id) => buildings25(BUILD_TABS.find((t) => t.id === id).buildings);

// die Einstellungen einer Maschine bis Level 25
export const recipes25 = (type) => recipeKeys25(BUILDINGS[type].production.recipes);

// die Einstellungen bis Level 25, die eine Ware als Zutat nehmen
export const uses25 = (item) => recipeKeys25(Object.keys(RECIPES).filter((key) => RECIPES[key].inputs[item]));

// v0.77.3 (M2 Teil A, Tobias: „Eine reine Anzahl von 92 Waren reicht mir nicht.
// Die Identität der alten Waren muss erhalten bleiben.“): die Waren bis Level 25
// wörtlich, je Zeile ein Level (ohne Rohstoffe, Samen und Pflanzen). Geprüft in
// tests/waren3d.test.js und im Browser-Test (Waren auf dem Band, spiel3d.cjs).
export const WAREN25 = [
  ...['holzblock', 'holzplatte', 'holzstab'],
  ...['steinblock', 'steinplatte', 'steinzahnrad'],
  ...['eisenbarren', 'eisenblech', 'eisenstange'],
  ...['zahnradwelle', 'raederwerk', 'verstaerkteholzplatte'],
  ...['scharnier', 'schluessel', 'zirkel'],
  ...['gewichtstein', 'uhrwerk', 'vorhaengeschloss'],
  ...['flachsfaser', 'verband'],
  ...['ringelbluete', 'heilverband', 'kraeuterkompresse'],
  ...['holzkohle', 'zeichenbrett', 'reisszeug'],
  ...['schafgarbenbluete', 'wundverband'],
  ...['raederuhr', 'kastenschloss', 'sternenuhr'],
  ...['kamillenbluete', 'kraeutermischung', 'kamillenkissen', 'heilpaeckchen', 'reissbrett'],
  ...['glas', 'flaeschchen'],
  ...['moerser', 'tinktur'],
  ...['traumtrank'],
  ...['heilpuder', 'heiltrank'],
  ...['linse', 'kristallsand', 'fernrohr'],
  ...['farnwedel', 'lebenstrank', 'manatrank'],
  ...['astrolabium', 'messtisch', 'lupe', 'heilertasche', 'schatztruhe', 'laterne'],
  ...['standuhr', 'spieluhr', 'gutenachtkorb', 'jugendtrank', 'reiseapotheke', 'tinte', 'landkarte'],
  ...['tonklumpen', 'ziegel', 'tontopf', 'kachel', 'oellampe', 'raeucherwerk'],
  ...['stahlbarren', 'stahldraht', 'klinge', 'messer', 'naehnadeln', 'schere', 'hobel'],
  ...['zwirn', 'salbe', 'naehzeug', 'rasierzeug', 'werkzeugkiste', 'badertasche'],
  ...['federwerk', 'kette', 'schmelztiegel', 'taschenuhr', 'halsuhr'],
  ...['papier', 'buch', 'ratsglocke', 'kettenbuch', 'rathausuhr', 'stadtchronik'],
];
