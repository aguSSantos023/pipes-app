import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { registerLocaleData } from '@angular/common';
import { routes } from './app.routes';

import localeES from '@angular/common/locales/es';
import localeFR from '@angular/common/locales/fr';
import { LocaleS } from './services/locale-s';



registerLocaleData(localeES, 'es')
registerLocaleData(localeFR, 'fr')


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    {
      provide: LOCALE_ID,
      // useValue: 'es',
      deps: [LocaleS],
      useFactory: ( LocaleS: LocaleS ) => LocaleS.getLocale,
    }
  ]
};
