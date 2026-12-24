// Gemeinsame Hilfen der Eingabe-Parser. Parser sind reine Funktionen  text -> Wert  und
// melden Fehler ausschließlich als ParseError mit einer für Lernende lesbaren Meldung.
export class ParseError extends Error {}
export const fail = msg => { throw new ParseError(msg); };
