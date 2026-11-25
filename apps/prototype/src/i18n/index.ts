import { useCallback } from "react";
import { useApp } from "@/store/app-store";
import type { Lang, Localized } from "@/data/types";
import { en, type MessageKey } from "./en";
import { hi } from "./hi";

export type { MessageKey };
export type Vars = Record<string, string | number>;

const dictionaries: Record<Lang, Record<MessageKey, string>> = { en, hi };

export function translate(lang: Lang, key: MessageKey, vars?: Vars): string {
  let text: string = dictionaries[lang][key] ?? en[key];
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}

export function useLang(): Lang {
  return useApp(function selectLang(state) {
    return state.lang;
  });
}

export function useT() {
  const lang = useLang();
  return useCallback(
    function t(key: MessageKey, vars?: Vars): string {
      return translate(lang, key, vars);
    },
    [lang],
  );
}

export function useL() {
  const lang = useLang();
  return useCallback(
    function l(value: Localized): string {
      return value[lang];
    },
    [lang],
  );
}
