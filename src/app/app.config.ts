import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, TitleStrategy, withInMemoryScrolling } from '@angular/router'; // 🎓 Se añade 'TitleStrategy' y 'withInMemoryScrolling'
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

import { routes } from './app.routes';
import { CustomTitleStrategy } from './services/title-strategy.service'; // 🎓 Importa tu estrategia personalizada

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })
    ), 
    provideClientHydration(),
    provideHttpClient(), 
    provideTranslateService({
      lang: 'it', 
      fallbackLang: 'es', 
      loader: provideTranslateHttpLoader({
        prefix: 'assets/i18n/',
        suffix: '.json'
      })
    }),
    { provide: TitleStrategy, useClass: CustomTitleStrategy }
  ]
};
