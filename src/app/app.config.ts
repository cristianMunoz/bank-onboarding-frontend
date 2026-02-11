import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http'; // <--- El import clave
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Optimización de rendimiento estándar en Angular moderno
    provideZoneChangeDetection({ eventCoalescing: true }),

    // Sistema de rutas
    provideRouter(routes),

    // Habilitar cliente HTTP para conectar con Spring Boot
    provideHttpClient()
  ]
};
