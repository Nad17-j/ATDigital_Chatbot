// chatbot1-frontend/src/app/app.config.server.ts

import { mergeApplicationConfig, ApplicationConfig, type Type, type Provider, type EnvironmentProviders,} from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { RenderMode, type ServerRoute } from '@angular/ssr';



const serverRoutesWithRenderMode: ServerRoute[] = serverRoutes
  .filter((route): route is ServerRoute => typeof route.path === 'string')
  .map(route => ({
    ...route,
    renderMode: RenderMode.Server
  }));

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutesWithRenderMode))
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);

