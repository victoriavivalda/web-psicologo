import { Component, signal, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs/operators';

interface Language {
  code: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslatePipe, NgOptimizedImage],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class Navbar implements OnInit {
  private readonly STORAGE_KEY = 'selected_language';
  private translate = inject(TranslateService);
  private router = inject(Router);
  
  // Inject the Angular Platform ID token to identify Server vs Browser environment
  private platformId = inject(PLATFORM_ID);

  isMobileMenuOpen = signal(false);
  isLangDropdownOpen = signal(false);
  currentLangCode = signal<string>('it');

  languages: Language[] = [
    { code: 'it', label: 'Italiano' },
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'pt', label: 'Português' }
  ];

  constructor() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.closeMenus();
    });
  }

  ngOnInit(): void {
    this.initLanguagePreference();
  }

  /**
   * Initializes language state checking environment first, then local storage, then fallbacks.
   */
  private initLanguagePreference(): void {
    const validCodes = this.languages.map(l => l.code);

    // 1. Only run localStorage checks if executing natively in the browser container
    if (isPlatformBrowser(this.platformId)) {
      const savedLang = localStorage.getItem(this.STORAGE_KEY);
      if (savedLang && validCodes.includes(savedLang)) {
        this.applyLanguage(savedLang);
        return;
      }

      const browserLang = this.translate.getBrowserLang();
      if (browserLang && validCodes.includes(browserLang)) {
        this.applyLanguage(browserLang);
        return;
      }
    }

    // Server fallback / Default state initializer
    this.applyLanguage('it');
  }

  /**
   * Switches the language instance, saves state, and closes active menus.
   */
  switchLanguage(langCode: string): void {
    this.applyLanguage(langCode);
    this.isLangDropdownOpen.set(false);
    
    setTimeout(() => {
      this.isMobileMenuOpen.set(false);
    }, 150);
  }

  /**
   * Internal wrapper to execute runtime side effects cleanly.
   */
  private applyLanguage(langCode: string): void {
    this.translate.use(langCode);
    this.currentLangCode.set(langCode);
    
    // Guard browser-specific side-effects to prevent Node.js render runtime crashes
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.STORAGE_KEY, langCode);
      document.documentElement.lang = langCode;
    }
  }

  get currentLanguageLabel(): string {
    const activeCode = this.currentLangCode();
    return this.languages.find(lang => lang.code === activeCode)?.label || 'Italiano';
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(state => !state);
    this.isLangDropdownOpen.set(false);
  }

  toggleLangDropdown(): void {
    this.isLangDropdownOpen.update(state => !state);
  }

  closeMenus(): void {
    this.isMobileMenuOpen.set(false);
    this.isLangDropdownOpen.set(false);
  }
}
