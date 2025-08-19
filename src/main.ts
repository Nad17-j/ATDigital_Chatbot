//source: chatbot1-frontend/src/main.ts

import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app/app.routes';
import { config } from './app/app.config.server';
import { App } from './app/app';

bootstrapApplication(App, {
  ...config,
  providers: [
    ...(config.providers || []),
    provideRouter(routes),
    provideHttpClient()
  ]
}).catch(err => console.error(err));