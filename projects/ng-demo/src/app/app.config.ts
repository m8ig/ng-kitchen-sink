import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { IconDefinition } from '@ant-design/icons-angular';
import { provideNzIcons } from 'ng-zorro-antd/icon';
import { LaptopOutline, NotificationOutline, UserOutline } from '@ant-design/icons-angular/icons';
import { routes } from './app.routes';

const icons: IconDefinition[] = [LaptopOutline, NotificationOutline, UserOutline];

export const appConfig: ApplicationConfig = {
    providers: [
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideAnimations(),
        provideNzIcons(icons),
        provideRouter(routes),
    ],
};
