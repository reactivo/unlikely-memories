// The game's languages: one pack each (ARCHITECTURE.md §8: everything particular to a language lives in its pack). Adding a language
// is adding its pack here; whatever needs every language (the language picker, the practice thing, a check that a name may start with
// another language's article) reads this one list.

import en from "./en.js?v=0.133.0";
import es from "./es.js?v=0.133.0";

export const PACKS = { en, es };
