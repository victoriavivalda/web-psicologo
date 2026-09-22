import { Injectable } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private currentPageKey = 'HOME';

  constructor(
    private titleService: Title,
    private metaService: Meta,
    private translate: TranslateService,
    private router: Router
  ) {
    // 1. Listen for page route variations to capture context switches
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.updatePageKey(event.urlAfterRedirects);
      this.applyMetaTags();
    });

    // 2. Automatically refresh meta headers whenever the active language signal toggles
    this.translate.onLangChange.subscribe(() => {
      this.applyMetaTags();
    });
  }

  private updatePageKey(url: string) {
    if (url.includes('spazi')) {
      this.currentPageKey = 'SPACES';
    } else if (url.includes('contatti')) {
      this.currentPageKey = 'CONTACT';
    } else {
      this.currentPageKey = 'HOME';
    }
  }

  private applyMetaTags() {
    const titleKey = `SEO.${this.currentPageKey}.TITLE`;
    const descKey = `SEO.${this.currentPageKey}.DESC`;

    this.translate.get([titleKey, descKey]).subscribe(translations => {
      // Set Document Tab Title
      this.titleService.setTitle(translations[titleKey]);

      // Set HTML Header Meta Snippet Description
      this.metaService.updateTag({ 
        name: 'description', 
        content: translations[descKey] 
      });
    });
  }
}
