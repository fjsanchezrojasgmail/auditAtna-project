import { ApplicationConfig } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { provideRouter, Router } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {

    providers: [
        provideAnimationsAsync(),
        provideHttpClient(),
        provideRouter(routes),
        providePrimeNG({
            theme: {
                preset: Aura
            }
        })
    ]
};
