import { CONSONANTS, SAY, VOWELS } from "./syllables";
import { WORDS } from "./words";

const slug = (text: string) =>
	text
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
const normalize = (text: string) =>
	text
		.trim()
		.normalize("NFC")
		.replace(/[’]/g, "'")
		.replace(/\s+/g, " ")
		.toLowerCase();

const learningVoiceLines: Record<string, string> = {};
const addLearningLine = (text: string, filename: string) => {
	const key = normalize(text);
	if (key && !learningVoiceLines[key]) learningVoiceLines[key] = filename;
};

// Les tuiles de syllabes sont lues avec leurs mots repères (« lit », « loup », etc.).
for (const [syllable, spokenText] of Object.entries(SAY)) {
	addLearningLine(spokenText, `syllable-${slug(syllable)}.wav`);
}
for (const vowel of VOWELS) {
	addLearningLine(vowel.say, `vowel-${slug(vowel.id)}.wav`);
}
for (const consonant of CONSONANTS) {
	const spokenText = consonant.id === "ch" ? "c, h" : consonant.id;
	addLearningLine(spokenText, `letter-${slug(consonant.id)}.wav`);
}
for (const word of WORDS) {
	addLearningLine(word.say, `image-${slug(word.word)}.wav`);
}

export const RECORDED_LINES: Record<string, string> = {
	...learningVoiceLines,
  "bravo !": "cheer-bravo.wav",
  "super !": "cheer-super.wav",
  "génial !": "cheer-genial.wav",
  "oui, c'est ça !": "cheer-oui-cest-ca.wav",
  "trop forte !": "cheer-trop-forte.wav",
  "écoute et touche le démon qui porte la bonne syllabe !": "battle-instruction-touch-demon.wav",
  "magnifique !": "cheer-magnifique.wav",
  "bravo, tu lis très bien !": "read-praise.wav",
  "bravo, bien joué !": "cheer-bien-joue.wav",
  "essaie encore !": "try-essaie-encore.wav",
  "presque ! réessaie.": "try-presque-reessaie.wav",
  "oups ! encore une fois.": "try-oups-encore.wav",
  "hihihi ! raté !": "playful-rate.wav",
  "au secours! le roi chuuut a volé tous les sons du monde!": "story-mochi-au-secours-le-roi-chuuut-a-vole-tous-les-sons-du.wav",
  "pour les battre, il faut apprendre les sons. on commence par les voyelles : a, i, oh, u, é et où!": "story-yuki-pour-les-battre-il-faut-apprendre-les-sons-on-co.wav",
  "tu peux rejouer toutes les missions pour gagner encore plus d'étoiles!": "story-mochi-tu-peux-rejouer-toutes-les-missions.wav",
  "écoute bien. quelle voyelle faut-il coller ?": "mission-fusion-quiz.wav",
  "touche une voyelle pour former une syllabe avec la consonne, puis écoute-la !": "mission-fusion-learn.wav",
  "écoute bien, et touche la syllabe que tu entends.": "mission-listen-syllable.wav",
  "lis la syllabe. écoute les bulles, puis choisis celle qui fait le même son.": "mission-see-sound.wav",
  "retourne deux cartes. trouve une syllabe et l'image qui commence par ce son !": "mission-memory.wav",
  "un démon a cassé le mot ! écoute le mot, et trouve la syllabe qui manque.": "mission-missing.wav",
  "écris le mot ! touche les syllabes dans le bon ordre.": "mission-build.wav",
  "lis le mot secret toute seule, syllabe par syllabe. puis touche la bonne image.": "mission-read-word.wav",
	"lis bien la phrase.": "mission-read-comprehension.wav",
	"quel animal suis-je ?": "mission-comprehension-question-animal.wav",
	"quel temps fait-il dehors ?": "mission-comprehension-question-weather.wav",
	"quel fruit sami partage-t-il ?": "mission-comprehension-question-fruit.wav",
	"que va faire inès ?": "mission-comprehension-question-ines.wav",
	"que fait noé ?": "mission-comprehension-question-noe.wav",
	"qu'est-ce qui fait avancer le bateau ?": "mission-comprehension-question-boat.wav",
	"quel animal bondit ?": "mission-comprehension-question-nasal-animal.wav",
	"où est le ruban ?": "mission-comprehension-question-nasal-ruban.wav",
	"qu'est-ce qui tombe ?": "mission-comprehension-question-nasal-ballon.wav",
	"écris le mot lettre par lettre.": "mission-write-word.wav",
  "écoute le mot mystère, et trouve comment il s'écrit.": "mission-listen-word.wav",
  "trouve une image qui commence par le son :": "mission-find-one-start-sound.wav",
  "trouve deux images qui commencent par le son :": "mission-find-two-start-sound.wav",
  "trouve trois images qui commencent par le son :": "mission-find-three-start-sound.wav",
  "trouve une image où on entend le son :": "mission-find-one-heard-sound.wav",
  "trouve deux images où on entend le son :": "mission-find-two-heard-sound.wav",
  "trouve trois images où on entend le son :": "mission-find-three-heard-sound.wav",
  "un démon lézard a caché la lettre l dans le parc!": "story-mochi-un-demon-lezard-a-cache-la-lettre-l-dans-le-parc-a78351.wav",
  "la lettre l chante avec sa langue. avec a, elle fait la. avec i, elle fait lit!": "story-yuki-la-lettre-l-chante-avec-sa-langue-avec-a-elle-fait-la-a-2e72f2.wav",
  "rrrr! tu entends? c'est rakoro qui grogne près de la rivière!": "story-yuki-rrrr-tu-entends-c-est-rakoro-qui-grogne-pres-de-la-rivi-1475fc.wav",
  "r roule dans la gorge. avec a, ça fait rat!": "story-mochi-r-roule-dans-la-gorge-avec-a-ca-fait-rat-df8e1c.wav",
  "rakoro s'est enfui! rat, riz, rot, rue, ré, roue : super!": "story-yuki-rakoro-s-est-enfui-rat-riz-rot-rue-re-roue-super-31cfa3.wav",
  "un pirate-poulpe a volé la lettre p dans son bateau!": "story-mochi-un-pirate-poulpe-a-vole-la-lettre-p-dans-son-bateau-56d1ac.wav",
  "p fait un petit bruit qui éclate comme une bulle. avec a : pas!": "story-yuki-p-fait-un-petit-bruit-qui-eclate-comme-une-bulle-avec-a-9773dc.wav",
  "la tornade s'arrête! ta, ti, tôt, tu, thé, tout : génial!": "story-yuki-la-tornade-s-arrete-ta-ti-tot-tu-the-tout-genial-2a47f4.wav",
  "n chante dans le nez. avec a : na!": "story-yuki-n-chante-dans-le-nez-avec-a-na-f033c4.wav",
  "dragonito crache du feu sur les diamants!": "story-mochi-dragonito-crache-du-feu-sur-les-diamants-5fd957.wav",
  "b fait avec les lèvres qui se collent. avec a : bas! comme b-a bas!": "story-mochi-b-fait-avec-les-levres-qui-se-collent-avec-a-bas-comme-11b201.wav",
  "f souffle comme le vent. avec a : fa!": "story-yuki-f-souffle-comme-le-vent-avec-a-fa-abbfbb.wav",
  "pfiou! fifi s'envole! fa, fi, faux, fut, fée, fou!": "story-yuki-pfiou-fifi-s-envole-fa-fi-faux-fut-fee-fou-2564ec.wav",
  "v vibre comme une abeille. avec a : va!": "story-mochi-v-vibre-comme-une-abeille-avec-a-va-df8ed7.wav",
  "attention : c et h ensemble chantent, comme pour dire chut!": "story-yuki-attention-c-et-h-ensemble-chantent-comme-pour-dire-chut-67551a.wav",
  "jojo le jongleur a volé tous les jouets de la jungle!": "story-mochi-jojo-le-jongleur-a-vole-tous-les-jouets-de-la-jungle-54058f.wav",
  "les jouets sont sauvés! ja, j'y, jo, jus, j'ai, joue!": "story-yuki-les-jouets-sont-sauves-ja-j-y-jo-jus-j-ai-joue-8ab385.wav",
  "attention, c'est la grotte aux pièges! c et g sont des lettres farceuses!": "story-yuki-attention-c-est-la-grotte-aux-pieges-c-et-g-sont-des-le-2681b9.wav",
  "capitaine gorgo est vaincu! tu as déjoué les pièges!": "story-mochi-capitaine-gorgo-est-vaincu-tu-as-dejoue-les-pieges-8ba05e.wav",
  "zéro": "math-number-00-zero.wav",
  "un": "math-number-01-un.wav",
  "deux": "math-number-02-deux.wav",
  "trois": "math-number-03-trois.wav",
  "quatre": "math-number-04-quatre.wav",
  "cinq": "math-number-05-cinq.wav",
  "six": "math-number-06-six.wav",
  "sept": "math-number-07-sept.wav",
  "huit": "math-number-08-huit.wav",
  "neuf": "math-number-09-neuf.wav",
  "dix": "math-number-10-dix.wav",
  "onze": "math-number-11-onze.wav",
  "douze": "math-number-12-douze.wav",
  "treize": "math-number-13-treize.wav",
  "quatorze": "math-number-14-quatorze.wav",
  "quinze": "math-number-15-quinze.wav",
  "seize": "math-number-16-seize.wav",
  "dix-sept": "math-number-17-dix-sept.wav",
  "dix-huit": "math-number-18-dix-huit.wav",
  "dix-neuf": "math-number-19-dix-neuf.wav",
  "vingt": "math-number-20-vingt.wav",
  "plus": "math-op-plus.wav",
  "moins": "math-op-moins.wav",
  "font combien ?": "math-prompt-result.wav",
  "quel nombre manque ?": "math-prompt-missing.wav",
  "plus combien font": "math-prompt-plus-missing.wav",
  "moins combien font": "math-prompt-minus-missing.wav",
  "calculs-éclairs": "math-title-calculs-eclairs.wav",
  "le nombre mystère": "math-title-nombre-mystere.wav",
  "petites histoires de calcul": "math-title-histoires.wav",
  "luna gagne": "math-story-yuki-gagne.wav",
  "étoiles, puis": "math-story-etoiles-puis.wav",
  "étoiles. combien en gagne-t-elle en tout ?": "math-story-addition-end.wav",
  "mia a": "math-story-mia-a.wav",
  "étoiles. elle en offre": "math-story-mia-offre.wav",
  "étoiles. combien lui en reste-t-il ?": "math-story-subtraction-end.wav",
  "hana a": "math-story-hana-a.wav",
  "étoiles. combien lui en manque-t-il pour en avoir dix ?": "math-story-complement-end.wav",
  "parfait !": "math-praise-perfect.wav",
  "trois étoiles !": "math-praise-three-stars.wav",
  "deux étoiles !": "math-praise-two-stars.wav",
  "mission réussie !": "math-praise-complete.wav",
  "tu peux rejouer pour gagner plus d'étoiles.": "math-praise-replay.wav",

};

/** Pronunciation-only spellings; lookup and displayed text remain RECORDED_LINES. */
export const RECORDED_TTS_OVERRIDES: Record<string, string> = {
  "math-op-plus.wav": "plusse",
  "math-title-calculs-eclairs.wav": "Calculs é-clère !",
};
