/**
 * Broomstick - List of supported Lexeme languages
 * A tool to identify Lexemes on Wikidata that can be improved
 * 
 * @license GPL-2.0-or-later
 * @see https://github.com/wikicollabs/broomstick
 */

import type { Language } from '../types/types'
import type { QueryId } from './queries'

export const LANGUAGES: Language[] = [
  { display: 'Anarâškielâ (smn)', code: 'smn', autonym: 'Anarâškielâ', qid: 'Q33462' },
  { display: 'Aragonés (an)', code: 'an', autonym: 'Aragonés', qid: 'Q8765' },
  { display: 'Bahasa Indonesia (id)', code: 'id', autonym: 'Bahasa Indonesia', qid: 'Q9240' },
  { display: 'Bahasa Melayu (ms)', code: 'ms', autonym: 'Bahasa Melayu', qid: 'Q9237' },
  { display: 'Banjar (bjn)', code: 'bjn', autonym: 'Banjar', qid: 'Q33151' },
  { display: 'Baoulé (bci)', code: 'bci', autonym: 'Baoulé', qid: 'Q35107' },
  { display: 'Basa Bali (ban)', code: 'ban', autonym: 'Basa Bali', qid: 'Q33070' },
  { display: 'Bikol Central (bcl)', code: 'bcl', autonym: 'Bikol Central', qid: 'Q33284' },
  { display: 'Bokmål (nb)', code: 'nb', autonym: 'Bokmål', qid: 'Q25167' },
  { display: 'Brezhoneg (br)', code: 'br', autonym: 'Brezhoneg', qid: 'Q12107' },
  { display: 'Català (ca)', code: 'ca', autonym: 'Català', qid: 'Q7026' },
  { display: 'Cymraeg (cy)', code: 'cy', autonym: 'Cymraeg', qid: 'Q9309' },
  { display: 'Dagaare (dga)', code: 'dga', autonym: 'Dagaare', qid: 'Q35159' },
  { display: 'Dagbani (dag)', code: 'dag', autonym: 'Dagbani', qid: 'Q32238' },
  { display: 'Dansk (da)', code: 'da', autonym: 'Dansk', qid: 'Q9035' },
  { display: 'Deutsch (de)', code: 'de', autonym: 'Deutsch', qid: 'Q188' },
  { display: 'Eesti (et)', code: 'et', autonym: 'Eesti', qid: 'Q9072' },
  { display: 'English (en)', code: 'en', autonym: 'English', qid: 'Q1860' },
  { display: 'Español (es)', code: 'es', autonym: 'Español', qid: 'Q1321' },
  { display: 'Esperanto (eo)', code: 'eo', autonym: 'Esperanto', qid: 'Q143' },
  { display: 'Euskara (eu)', code: 'eu', autonym: 'Euskara', qid: 'Q8752' },
  { display: 'Eʋe (ee)', code: 'ee', autonym: 'Eʋe', qid: 'Q30005' },
  { display: 'Fon-gbe (fon)', code: 'fon', autonym: 'Fon-gbe', qid: 'Q33291' },
  { display: 'Français (fr)', code: 'fr', autonym: 'Français', qid: 'Q150' },
  { display: 'Fulfulde (ff)', code: 'ff', autonym: 'Fulfulde', qid: 'Q33454' },
  { display: 'Gaeilge (ga)', code: 'ga', autonym: 'Gaeilge', qid: 'Q9142' },
  { display: 'Galego (gl)', code: 'gl', autonym: 'Galego', qid: 'Q9307' },
  { display: 'Hausa (ha)', code: 'ha', autonym: 'Hausa', qid: 'Q56475' },
  { display: 'Hrvatski (hr)', code: 'hr', autonym: 'Hrvatski', qid: 'Q6654' },
  { display: 'Igbo (ig)', code: 'ig', autonym: 'Igbo', qid: 'Q33578' },
  { display: 'Ikirundi (rn)', code: 'rn', autonym: 'Ikirundi', qid: 'Q33583' },
  { display: 'Italiano (it)', code: 'it', autonym: 'Italiano', qid: 'Q652' },
  { display: 'Jawa (jv)', code: 'jv', autonym: 'Jawa', qid: 'Q33549' },
  { display: 'Kadazandusun (dtp)', code: 'dtp', autonym: 'Kadazandusun', qid: 'Q5317225' },
  { display: 'Kalaallisut (kl)', code: 'kl', autonym: 'Kalaallisut', qid: 'Q25355' },
  { display: 'Kiswahili (sw)', code: 'sw', autonym: 'Kiswahili', qid: 'Q7838' },
  { display: 'Kurmancî (kmr)', code: 'kmr', autonym: 'Kurmancî', qid: 'Q36163' },
  { display: 'Latina (la)', code: 'la', autonym: 'Latina', qid: 'Q397' },
  { display: 'Latviešu (lv)', code: 'lv', autonym: 'Latviešu', qid: 'Q9078' },
  { display: 'Lietuvių (lt)', code: 'lt', autonym: 'Lietuvių', qid: 'Q9083' },
  { display: 'Lëtzebuergesch (lb)', code: 'lb', autonym: 'Lëtzebuergesch', qid: 'Q9051' },
  { display: 'Madhurâ (mad)', code: 'mad', autonym: 'Madhurâ', qid: 'Q36213' },
  { display: 'Magyar (hu)', code: 'hu', autonym: 'Magyar', qid: 'Q9067' },
  { display: 'Malti (mt)', code: 'mt', autonym: 'Malti', qid: 'Q9166' },
  { display: 'Māori (mi)', code: 'mi', autonym: 'Māori', qid: 'Q36451' },
  { display: 'Minangkabau (min)', code: 'min', autonym: 'Minangkabau', qid: 'Q13324' },
  { display: 'Nederlands (nl)', code: 'nl', autonym: 'Nederlands', qid: 'Q7411' },
  { display: 'Nynorsk (nn)', code: 'nn', autonym: 'Nynorsk', qid: 'Q25164' },
  { display: 'Piemontèis (pms)', code: 'pms', autonym: 'Piemontèis', qid: 'Q15085' },
  { display: 'Polski (pl)', code: 'pl', autonym: 'Polski', qid: 'Q809' },
  { display: 'Português (pt)', code: 'pt', autonym: 'Português', qid: 'Q5146' },
  { display: 'Qhichwa (qu)', code: 'qu', autonym: 'Qhichwa', qid: 'Q5218' },
  { display: 'Română (ro)', code: 'ro', autonym: 'Română', qid: 'Q7913' },
  { display: 'Sesotho (st)', code: 'st', autonym: 'Sesotho', qid: 'Q34340' },
  { display: 'Shqip (sq)', code: 'sq', autonym: 'Shqip', qid: 'Q8748' },
  { display: 'Slovenčina (sk)', code: 'sk', autonym: 'Slovenčina', qid: 'Q9058' },
  { display: 'Soomaaliga (so)', code: 'so', autonym: 'Soomaaliga', qid: 'Q13275' },
  { display: 'Sunda (su)', code: 'su', autonym: 'Sunda', qid: 'Q34002' },
  { display: 'Suomi (fi)', code: 'fi', autonym: 'Suomi', qid: 'Q1412' },
  { display: 'Svenska (sv)', code: 'sv', autonym: 'Svenska', qid: 'Q9027' },
  { display: 'Tagalog (tl)', code: 'tl', autonym: 'Tagalog', qid: 'Q34057' },
  { display: 'Tiếng Việt (vi)', code: 'vi', autonym: 'Tiếng Việt', qid: 'Q9199' },
  { display: 'Türkçe (tr)', code: 'tr', autonym: 'Türkçe', qid: 'Q256' },
  { display: 'Twi (tw)', code: 'tw', autonym: 'Twi', qid: 'Q36850' },
  { display: 'Tyap (kcg)', code: 'kcg', autonym: 'Tyap', qid: 'Q3912765' },
  { display: 'Yorùbá (yo)', code: 'yo', autonym: 'Yorùbá', qid: 'Q34311' },
  { display: 'Čeština (cs)', code: 'cs', autonym: 'Čeština', qid: 'Q9056' },
  { display: 'Ελληνικά (el)', code: 'el', autonym: 'Ελληνικά', qid: 'Q36510' },
  { display: 'кыргызча (ky)', code: 'ky', autonym: 'кыргызча', qid: 'Q9255' },
  { display: 'македонски (mk)', code: 'mk', autonym: 'македонски', qid: 'Q9296' },
  { display: 'русский (ru)', code: 'ru', autonym: 'русский', qid: 'Q7737' },
  { display: 'српски / srpski (sr)', code: 'sr', autonym: 'српски / srpski', qid: 'Q9299' },
  { display: 'Українська (uk)', code: 'uk', autonym: 'Українська', qid: 'Q8798' },
  { display: 'ייִדיש (yi)', code: 'yi', autonym: 'ייִדיש', qid: 'Q8641' },
  { display: 'עברית (he)', code: 'he', autonym: 'עברית', qid: 'Q9288' },
  { display: 'العربية (ar)', code: 'ar', autonym: 'العربية', qid: 'Q13955' },
  { display: 'الدارجة (ary)', code: 'ary', autonym: 'الدارجة', qid: 'Q56426' },
  { display: 'فارسی (fa)', code: 'fa', autonym: 'فارسی', qid: 'Q9168' },
  { display: 'پښتو (ps)', code: 'ps', autonym: 'پښتو', qid: 'Q58680' },
  { display: 'मराठी (mr)', code: 'mr', autonym: 'मराठी', qid: 'Q1571' },
  { display: 'संस्कृतम् (sa)', code: 'sa', autonym: 'संस्कृतम्', qid: 'Q11059' },
  { display: 'हिन्दुस्तानी (hi)', code: 'hi', autonym: 'हिन्दुस्तानी', qid: 'Q11051' },
  { display: 'অসমীয়া (as)', code: 'as', autonym: 'অসমীয়া', qid: 'Q29401' },
  { display: 'বাংলা (bn)', code: 'bn', autonym: 'বাংলা', qid: 'Q9610' },
  { display: 'ਪੰਜਾਬੀ (pa)', code: 'pa', autonym: 'ਪੰਜਾਬੀ', qid: 'Q58635' },
  { display: 'ગુજરાતી (gu)', code: 'gu', autonym: 'ગુજરાતી', qid: 'Q5137' },
  { display: 'ଓଡ଼ିଆ (or)', code: 'or', autonym: 'ଓଡ଼ିଆ', qid: 'Q33810' },
  { display: 'தமிழ் (ta)', code: 'ta', autonym: 'தமிழ்', qid: 'Q5885' },
  { display: 'മലയാളം (ml)', code: 'ml', autonym: 'മലയാളം', qid: 'Q36236' },
  { display: 'ไทย (th)', code: 'th', autonym: 'ไทย', qid: 'Q9217' },
  { display: '日本語 (ja)', code: 'ja', autonym: '日本語', qid: 'Q5287' },
  { display: '한국어 (ko)', code: 'ko', autonym: '한국어', qid: 'Q9176' }
]


// query values available to every language with no exceptions.
// language-specific additions (e.g. gender-related properties) go in
// LANGUAGE_EXTRA_QUERIES below, keyed by language code.
export const UNIVERSAL_QUERIES: readonly QueryId[] = [
  'is-empty',
  'missing-senses',
  'missing-forms',
  'missing-external-identifiers',
  'missing-usage-example',
  'missing-item-for-sense',
  'missing-predicate-troponym',
  'missing-grammatical-features',
  'missing-ipa',
  'missing-pronunciation-audio',
  'misplaced-item-for-sense',
]

// language-specific queries on top of UNIVERSAL_QUERIES, keyed by code.
export const LANGUAGE_EXTRA_QUERIES: Record<string, readonly QueryId[]> = {
  an: ['missing-grammatical-gender'],
  ar: ['missing-grammatical-gender', 'missing-conjugation-class'],
  br: ['missing-grammatical-gender', 'missing-conjugation-class'],
  ca: ['missing-grammatical-gender', 'missing-conjugation-class'],
  cs: ['missing-grammatical-gender', 'missing-conjugation-class'],
  da: ['missing-grammatical-gender', 'missing-conjugation-class'],
  de: ['missing-grammatical-gender'],
  es: ['missing-grammatical-gender'],
  fr: ['missing-grammatical-gender', 'missing-conjugation-class'],
  ga: ['missing-grammatical-gender'],
  gu: ['missing-grammatical-gender'],
  ha: ['missing-grammatical-gender'],
  he: ['missing-grammatical-gender', 'missing-conjugation-class'],
  hi: ['missing-grammatical-gender'],
  hr: ['missing-grammatical-gender'],
  it: ['missing-grammatical-gender', 'missing-conjugation-class'],
  ja: ['missing-conjugation-class'],
  kmr: ['missing-grammatical-gender'],
  la: ['missing-grammatical-gender', 'missing-conjugation-class'],
  lb: ['missing-grammatical-gender'],
  lt: ['missing-grammatical-gender'],
  lv: ['missing-grammatical-gender'],
  mk: ['missing-grammatical-gender'],
  ml: ['missing-simple-past', 'missing-simple-future'],
  mr: ['missing-grammatical-gender'],
  mt: ['missing-grammatical-gender'],
  nb: ['missing-grammatical-gender'],
  nl: ['missing-grammatical-gender', 'missing-conjugation-class'],
  nn: ['missing-grammatical-gender'],
  pa: ['missing-grammatical-gender'],
  pl: ['missing-grammatical-gender', 'missing-conjugation-class'],
  pt: ['missing-grammatical-gender'],
  ro: ['missing-grammatical-gender'],
  ru: ['missing-grammatical-gender', 'missing-conjugation-class'],
  sa: ['missing-grammatical-gender'],
  sk: ['missing-grammatical-gender'],
  sq: ['missing-grammatical-gender'],
  sr: ['missing-grammatical-gender'],
  sv: ['missing-grammatical-gender', 'missing-conjugation-class', 'sv-missing-described-source-saob'],
  uk: ['missing-grammatical-gender'],
  yi: ['missing-grammatical-gender'],
}

// helper functions
export function getLanguageQid(displayString: string): string | undefined {
  return LANGUAGES.find(lang => lang.display === displayString)?.qid
}

export function getLanguageCode(displayString: string): string | undefined {
  return LANGUAGES.find(lang => lang.display === displayString)?.code
}

export function getAvailableQueriesForLanguage(displayString: string): string[] {
  const code = getLanguageCode(displayString)
  const extras = code ? LANGUAGE_EXTRA_QUERIES[code] ?? [] : []
  return [...UNIVERSAL_QUERIES, ...extras]
}
