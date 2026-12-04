import translatedCopy from "./translatedCopy.json";

export const languages = [
  { code: "zh-Hant-TW", prefix: "", label: "繁體中文", short: "中", og: "zh_TW" },
  { code: "en", prefix: "/en", label: "English", short: "EN", og: "en_US" },
  { code: "ko", prefix: "/ko", label: "한국어", short: "한국어", og: "ko_KR" },
  { code: "ja", prefix: "/ja", label: "日本語", short: "日本語", og: "ja_JP" },
];

export const defaultLanguage = languages[0].code;
export const alternateLanguages = languages.slice(1);
export const languageFor = (locale) => languages.find((item) => item.code === locale) ?? languages[0];

export function localizedPath(path, locale) {
  return languageFor(locale).prefix + path;
}

export function translate(text, locale) {
  const i = languages.findIndex((language) => language.code === locale) - 1;
  if (i < 0) return text;
  return Object.hasOwn(translatedCopy, text) ? translatedCopy[text][i] : text;
}

export function translateData(input, locale) {
  if (typeof input === "string") return translate(input, locale);
  if (Array.isArray(input)) return input.map((item) => translateData(item, locale));
  if (input && typeof input === "object") {
    return Object.fromEntries(Object.entries(input).map(([key, value]) => [key, translateData(value, locale)]));
  }
  return input;
}
