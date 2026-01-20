import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({eventCoalescing: true}),
    // provideRouter(routes) 這段的意思是 在我的網頁相依注入路由的機制
    provideRouter(routes),
    // provideHttpClient() 呼叫API時
    provideHttpClient()
  ]
};
