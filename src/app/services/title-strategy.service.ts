import { Injectable, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomTitleStrategy extends TitleStrategy {
  private translate = inject(TranslateService);
  private titleService = inject(Title);
  
  private lastTitleKey: string | undefined;
  private streamSubscription: Subscription | undefined;

  constructor() {
    super();
    // Re-evaluate whenever the language changes to keep it synchronized
    this.translate.onLangChange.subscribe(() => {
      this.refreshTitle();
    });
  }

  override updateTitle(routerState: RouterStateSnapshot): void {
    this.lastTitleKey = this.buildTitle(routerState);
    this.refreshTitle();
  }

  private refreshTitle(): void {
    // Clean up previous streams to avoid memory leaks
    if (this.streamSubscription) {
      this.streamSubscription.unsubscribe();
    }

    if (this.lastTitleKey) {
      // 🌟 stream() ensures Angular waits until the network file is fully parsed
      this.streamSubscription = this.translate.stream(this.lastTitleKey).subscribe((translatedPageTitle: string) => {
        // Prevent printing raw keys if the translation engine is still initializing
        if (translatedPageTitle && !translatedPageTitle.startsWith('SEO.')) {
          this.titleService.setTitle(`${translatedPageTitle} — L'Oliveto`);
        }
      });
    } else {
      this.titleService.setTitle("L'Oliveto");
    }
  }
}
