import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  LucideAngularModule,
  FileUser,
  CloudDownload,
  CircleArrowOutUpRight,
  Funnel,
} from 'lucide-angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    importProvidersFrom(
      LucideAngularModule.pick({ FileUser, CloudDownload, CircleArrowOutUpRight, Funnel }),
    ),
  ],
};
