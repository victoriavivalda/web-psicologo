import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Language {
  code: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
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
    { code: 'fr', label: 'Français' }
  ];

  get currentLocale(): string {
    if (typeof window !== 'undefined') {
      const paths = window.location.pathname.split('/');
      return this.languages.some(lang => lang.code === paths[1]) ? paths[1] : 'it';
    }
    return 'it';
  }

  get currentLanguageLabel(): string {
    return this.languages.find(lang => lang.code === this.currentLocale)?.label || 'Italiano';
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(val => !val);
  }

  toggleLangDropdown() {
    this.isLangDropdownOpen.update(val => !val);
  }

  closeMenus() {
    this.isMobileMenuOpen.set(false);
    this.isLangDropdownOpen.set(false);
  }
}
