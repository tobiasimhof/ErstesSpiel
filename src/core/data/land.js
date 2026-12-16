// Fläche kaufen (v0.9.0): Das Grundstück wächst in Streifen an einer Seite.
// Alle Zahlen sind Platzhalter.
//
// v0.10.2 (Tobias): Jeder Kauf kostet gleich viel und bringt 4 Reihen, schon
// ab Level 1 – wer seine Fabrik ausbauen möchte, soll nicht am Platz
// scheitern. Jede Seite lässt sich 2× erweitern; die Welt ist genau so groß,
// dass auf jeder Seite 2 Streifen Platz haben (siehe WORLD in state.js).
//
// depth:   So viele Felder tief ist ein Streifen.
// perSide: So oft lässt sich jede Seite erweitern (ohne LAND_MORE).
// prices:  Gold für den 1., 2. … dieser Streifen an einer Seite. Ein
//          Rest-Streifen (nur in Spielständen von vor v0.10.2 möglich) kostet
//          anteilig weniger.
// roundTo: Preise werden auf so viel Gold gerundet.
//
// Beispiel: Der erste Streifen rechts (4 × 14 = 56 Felder) kostet 170 Gold
// (v0.23.0: durch 3 wie alle Preise, vorher 500), der zweite seit v0.42.0
// 500 Gold (Tobias, Chat 26: „eine schöne Steigerung von 170 auf 500“, der
// dritte ab Level 10 bleibt bei 2.000).

export const LAND = {
  depth: 4,
  perSide: 2,
  prices: [170, 500],
  roundTo: 10,
};

// v0.27.0 (Tobias, Chat 20): „Aktuell wird es mit dem Platz ein wenig eng,
// deswegen würde ich vorschlagen, dass man auf Level 10 zusätzlich auch noch
// neuen Platz kaufen kann.“ – „Ein Streifen gerne 2000 Gold, weil man hier
// als Spieler schon sehr reich sein kann.“
//
// Ab diesem Level lässt sich jede Seite noch so oft mehr erweitern (strips),
// jeder dieser Streifen kostet price. Beim Aufstieg rückt der Rand der Welt
// an jeder Seite nach außen. Weitere Zeilen (z. B. Level 12) gehen genauso.
// Level 10: bis 46 × 38 Felder.
// v0.55.0: Ab Level 15 je Seite ein 4. Streifen für 10.000 Gold (Tobias, Chat 31:
// „10.000 Gold ist super“) – das Grundstück wächst bis 54 × 46.
// v0.64.0: Ab Level 20 je Seite ein 5. Streifen für 25.000 Gold (Tobias, Chat 34:
// „so langsam wird es ziemlich eng in der Produktion“; Chat 35: „die 25.000
// passen so“) – das Grundstück wächst bis 62 × 54.
// v0.69.0: Ab Level 21 je Seite ein 6. Streifen für 50.000 Gold (Tobias, Chat 38:
// „Ich denke der größte Anreiz für mehr Gold ist Platz“; Chat 40: „50.000
// passen“) – das Grundstück wächst bis 70 × 62. Bis Level 25 soll jedes neue
// Level einen weiteren Streifen bringen (Chat 40: „damit wir ein Ventil für viel
// Gold haben“); die Zeilen kommen mit dem jeweiligen Level dazu.
// v0.70.0: Ab Level 22 je Seite ein 7. Streifen für 75.000 Gold (Tobias, Chat 41:
// „75K passen auch, können gerne bis level 25 auf jeder Stufe mit 25k+
// steigen“) – das Grundstück wächst bis 78 × 70. Level 23–25: 100.000 /
// 125.000 / 150.000, die Zeilen kommen mit dem jeweiligen Level.
// v0.73.0: Ab Level 23 je Seite ein 8. Streifen für 100.000 Gold – das
// Grundstück wächst bis 86 × 78.
// v0.76.0: Ab Level 24 je Seite ein 9. Streifen für 125.000 Gold – das
// Grundstück wächst bis 94 × 86.
// v0.77.0: Ab Level 25 je Seite ein 10. Streifen für 150.000 Gold (Tobias,
// Chat 46: „Ja, passt alles so“) – das Grundstück wächst bis 102 × 94.
export const LAND_MORE = [
  { level: 10, strips: 1, price: 2000 },
  { level: 15, strips: 1, price: 10000 },
  { level: 20, strips: 1, price: 25000 },
  { level: 21, strips: 1, price: 50000 },
  { level: 22, strips: 1, price: 75000 },
  { level: 23, strips: 1, price: 100000 },
  { level: 24, strips: 1, price: 125000 },
  { level: 25, strips: 1, price: 150000 },
];
