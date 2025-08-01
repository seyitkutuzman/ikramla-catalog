// src/app/app.config.server.ts
import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes }   from '@angular/ssr';
import { HTTP_INTERCEPTORS }                    from '@angular/common/http';
import { PrerenderInterceptor }                 from './prerender.interceptor';
import { appConfig }                            from './app.config';
import { serverRoutes }                         from './app.routes.server';

export const config: ApplicationConfig = mergeApplicationConfig(appConfig, {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: PrerenderInterceptor,
      multi: true
    }
  ]
});
