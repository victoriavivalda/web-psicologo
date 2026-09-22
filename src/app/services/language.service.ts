import { Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type SupportedLanguage = 'it' | 'es' | 'en' | 'fr' | 'pt';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly STORAGE_KEY = 'selected_language';
  private readonly DEFAULT_LANG: SupportedLanguage = 'it';
  private readonly SUPPORTED_LANGS: SupportedLanguage[] = ['it', 'es', 'en', 'fr', 'pt'];

  // Using Angular Signals for efficient, reactive UI updates
  currentLanguage = signal<SupportedLanguage>(this.DEFAULT_LANG);

  constructor(private translate: TranslateService) {
    this.initLanguage();
  }

  /**
   * Initializes the language settings on application startup.
   */
  private initLanguage(): void {
    this.translate.addLangs(this.SUPPORTED_LANGS);
    
    // 1. Check local storage
    const savedLang = localStorage.getItem(this.STORAGE_KEY) as SupportedLanguage;
    
    if (savedLang && this.SUPPORTED_LANGS.includes(savedLang)) {
      this.setLanguage(savedLang);
      return;
    }

    // 2. Fallback to browser language if supported
    const browserLang = this.translate.getBrowserLang() as SupportedLanguage;
    if (browserLang && this.SUPPORTED_LANGS.includes(browserLang)) {
      this.setLanguage(browserLang);
      return;
    }

    // 3. Fallback to default (Italian)
    this.setLanguage(this.DEFAULT_LANG);
  }

  /**
   * Updates the app language and saves the preference to localStorage.
   */
  setLanguage(lang: SupportedLanguage): void {
    this.translate.use(lang);
    localStorage.setItem(this.STORAGE_KEY, lang);
    this.currentLanguage.set(lang);
    
    // Optional: Update HTML lang attribute for accessibility/SEO
    document.documentElement.lang = lang;
  }
}
