import type { Locale } from "../config";
import type { Dictionary } from "./en";
import { en } from "./en";
import { pt } from "./pt";

export const dictionaries: Record<Locale, Dictionary> = { en, pt };
