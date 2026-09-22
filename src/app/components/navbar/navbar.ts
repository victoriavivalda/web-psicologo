import { Component, signal, inject } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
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
export class Navbar {
  isMobileMenuOpen = signal(false);
  isLangDropdownOpen = signal(false);

  languages: Language[] = [
    { code: 'it', label: 'Italiano' },
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'pt', label: 'Português' }
  ];

  private translate = inject(TranslateService);
  private router = inject(Router);

  constructor() {
    // Cierra el menú móvil de forma automatizada al detectar cambio de ruta exitoso
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.closeMenus();
    });
  }

  switchLanguage(langCode: string): void {
    this.translate.use(langCode);
    this.isLangDropdownOpen.set(false);
    
    setTimeout(() => {
      this.isMobileMenuOpen.set(false);
    }, 150);
  }

  get currentLanguageLabel(): string {
    // 🌟 En v18 leemos las señales llamándolas como funciones ()
    const activeLang = this.translate.currentLang() || this.translate.fallbackLang() || 'it';
    return this.languages.find(lang => lang.code === activeLang)?.label || 'Italiano';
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
