import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { nl, type Dict } from "./nl";

const dictionaries: Record<Locale, Dict> = { nl, en };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}
export type { Dict };
