import {useEffect} from 'react';
import {SupportedLang, TranslationPack, syncSeoHeadAndJsonLd} from '../utils/i18n';

export function useSeo(lang: SupportedLang, copy: TranslationPack): void {
  useEffect(() => {
    syncSeoHeadAndJsonLd(lang, copy);
  }, [lang, copy]);
}
