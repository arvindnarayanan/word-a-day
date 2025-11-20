import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const wordsToFetch = [
    // A
    "Abate", "Aberration", "Abhor", "Abject", "Abjure", "Abolish", "Abrogate", "Abscond", "Abstruse", "Accolade", "Acquiesce", "Acrimony", "Adamant", "Adept", "Adhere",
    // B
    "Banal", "Bane", "Bashful", "Beguile", "Belie", "Belligerent", "Benevolent", "Benign", "Berate", "Bereft", "Betroth", "Bias", "Blandish", "Blatant", "Bolster",
    // C
    "Cacophony", "Cajole", "Calamity", "Callous", "Candor", "Capitulate", "Capricious", "Castigate", "Catalyst", "Caustic", "Censure", "Chicanery", "Circumspect", "Clandestine", "Coerce",
    // D
    "Dauntless", "Dearth", "Debacle", "Debilitate", "Debunk", "Decorum", "Deference", "Deleterious", "Delineate", "Demagogue", "Denigrate", "Depravity", "Deprecate", "Deride", "Desecrate",
    // E
    "Ebullient", "Eclectic", "Edify", "Efface", "Effervescent", "Efficacy", "Effrontery", "Egregious", "Elegy", "Elicit", "Elucidate", "Emaciated", "Embellish", "Emollient", "Empirical",
    // F
    "Fabricate", "Facetious", "Fallacious", "Fastidious", "Fathom", "Fawn", "Feasible", "Feign", "Felicity", "Fervor", "Fetid", "Fidelity", "Filibuster", "Finesse", "Flagrant",
    // G
    "Garrulous", "Gaudy", "Genial", "Germane", "Gist", "Gluttony", "Grandiloquent", "Gratuitous", "Gregarious", "Grievous", "Guile", "Gullible", "Gustatory", "Hackneyed", "Hallowed",
    // H
    "Hapless", "Harangue", "Hedonist", "Hegemony", "Heinous", "Heresy", "Hermetic", "Heterogeneous", "Hiatus", "Hierarchy", "Histrionic", "Hoary", "Homogeneous", "Hubris", "Humility",
    // I
    "Iconoclast", "Idiosyncrasy", "Ignominy", "Illicit", "Immutable", "Impartial", "Impeccable", "Impede", "Imperious", "Impetuous", "Impious", "Implacable", "Implement", "Implicate", "Implicit",
    // J
    "Jargon", "Jaundice", "Jeopardy", "Jettison", "Jingoism", "Jocular", "Jollity", "Jubilant", "Judicious", "Juncture", "Juxtapose", "Kindle", "Kinetic", "Knell", "Kudos",
    // K (merged with J/L due to scarcity of common SAT K words)
    // L
    "Labyrinth", "Laceration", "Lachrymose", "Lackluster", "Laconic", "Lament", "Lampoon", "Languid", "Largess", "Lassitude", "Latent", "Laud", "Lavish", "Lethargic", "Levity",
    // M
    "Magnanimous", "Malaise", "Malevolent", "Malleable", "Mandate", "Manifest", "Manifold", "Maudlin", "Maverick", "Meager", "Meander", "Mellifluous", "Mendacious", "Mercenary", "Mercurial",
    // N
    "Nadir", "Naive", "Narcissism", "Nascent", "Nebulous", "Nefarious", "Negligent", "Neophyte", "Nocturnal", "Nomadic", "Nominal", "Nonchalant", "Nondescript", "Notorious", "Novel",
    // O
    "Obdurate", "Obfuscate", "Oblique", "Oblivious", "Obscure", "Obsequious", "Obsolete", "Obstinate", "Obstreperous", "Obtuse", "Odious", "Officious", "Ominous", "Omnipotent", "Onerous",
    // P
    "Pacify", "Painstaking", "Palliate", "Pallid", "Panacea", "Paradigm", "Paradox", "Paragon", "Pariah", "Parody", "Parsimony", "Partisan", "Patent", "Pathos", "Paucity",
    // Q
    "Quagmire", "Quaint", "Qualify", "Quandary", "Quarantine", "Quell", "Querulous", "Query", "Quibble", "Quiescent", "Quixotic", "Quota", "Quotidian", "Ramification", "Rancor",
    // R
    "Rapacious", "Rapport", "Ratify", "Ravenous", "Raze", "Rebut", "Recalcitrant", "Recant", "Recluse", "Recondite", "Rectify", "Redundant", "Refute", "Relegate", "Remorse",
    // S
    "Sacrosanct", "Sagacious", "Salient", "Salubrious", "Sanctimonious", "Sanction", "Sanguine", "Sardonic", "Satiate", "Scathing", "Scrupulous", "Secular", "Sedentary", "Sedition", "Sedulous",
    // T
    "Tacit", "Taciturn", "Tangential", "Tangible", "Tantamount", "Tedious", "Temerity", "Temperance", "Tenacious", "Tentative", "Tenuous", "Terse", "Timorous", "Tirade", "Torpor",
    // U
    "Ubiquitous", "Ulterior", "Umbrage", "Unanimous", "Uncanny", "Uncouth", "Undaunted", "Undermine", "Underscore", "Unequivocal", "Unfeigned", "Unilateral", "Unimpeachable", "Unkempt", "Unprecedented",
    // V
    "Vacillate", "Vacuous", "Vagary", "Valid", "Vapid", "Variegated", "Vehement", "Venerate", "Veracity", "Verbose", "Verdant", "Verify", "Verisimilitude", "Vernacular", "Versatile",
    // W
    "Wary", "Wane", "Wanton", "Whimsical", "Wily", "Winsome", "Wistful", "Wizened", "Wrath", "Wry", "Xenophobia", "Yoke", "Zealot", "Zenith", "Zephyr"
];

const targetFile = path.join(__dirname, '../src/data/words.json');

const fetchDefinition = (word) => {
    return new Promise((resolve, reject) => {
        const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
        https.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    if (res.statusCode === 404) {
                        console.log(`Word not found: ${word}`);
                        resolve(null);
                        return;
                    }
                    const json = JSON.parse(data);
                    resolve(json[0]);
                } catch (e) {
                    console.error(`Error parsing ${word}:`, e);
                    resolve(null);
                }
            });
        }).on('error', (e) => {
            console.error(`Error fetching ${word}:`, e);
            resolve(null);
        });
    });
};

const processWords = async () => {
    let existingWords = [];
    if (fs.existsSync(targetFile)) {
        existingWords = JSON.parse(fs.readFileSync(targetFile, 'utf8'));
    }

    const existingWordSet = new Set(existingWords.map(w => w.word.toLowerCase()));
    const newWords = [];

    for (const word of wordsToFetch) {
        if (existingWordSet.has(word.toLowerCase())) {
            console.log(`Skipping existing: ${word}`);
            continue;
        }

        console.log(`Fetching: ${word}`);
        const data = await fetchDefinition(word);

        if (data) {
            const meaning = data.meanings[0]?.definitions[0]?.definition || "No definition found.";
            const pronunciation = data.phonetic || data.phonetics?.find(p => p.text)?.text || "";

            // Collect examples from all definitions
            let examples = [];
            data.meanings.forEach(m => {
                m.definitions.forEach(d => {
                    if (d.example) examples.push(d.example);
                });
            });
            examples = examples.slice(0, 2); // Limit to 2

            // Collect synonyms/antonyms
            let synonyms = data.meanings[0]?.synonyms || [];
            let antonyms = data.meanings[0]?.antonyms || [];

            // Fallback to definitions level if not at meaning level
            if (synonyms.length === 0) {
                data.meanings.forEach(m => {
                    if (m.synonyms) synonyms = [...synonyms, ...m.synonyms];
                    m.definitions.forEach(d => {
                        if (d.synonyms) synonyms = [...synonyms, ...d.synonyms];
                    });
                });
            }
            if (antonyms.length === 0) {
                data.meanings.forEach(m => {
                    if (m.antonyms) antonyms = [...antonyms, ...m.antonyms];
                    m.definitions.forEach(d => {
                        if (d.antonyms) antonyms = [...antonyms, ...d.antonyms];
                    });
                });
            }

            newWords.push({
                word: data.word.charAt(0).toUpperCase() + data.word.slice(1),
                meaning,
                pronunciation,
                examples,
                synonyms: [...new Set(synonyms)].slice(0, 4),
                antonyms: [...new Set(antonyms)].slice(0, 4)
            });
        }

        // Delay to be polite
        await new Promise(r => setTimeout(r, 200));
    }

    const finalList = [...existingWords, ...newWords];
    fs.writeFileSync(targetFile, JSON.stringify(finalList, null, 2));
    console.log(`Updated words.json. Total words: ${finalList.length}`);
};

processWords();
