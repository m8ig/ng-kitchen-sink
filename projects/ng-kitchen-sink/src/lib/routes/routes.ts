import { Routes } from '@angular/router';
import { startPageGuard } from '@core';
import { authSimpleCanActivate, authSimpleCanActivateChild } from '@delon/auth';

import { LayoutBasicComponent } from '../layout';

export const routes: Routes = [
    {
        path: '',
        component: LayoutBasicComponent,
        canActivate: [startPageGuard, authSimpleCanActivate],
        canActivateChild: [authSimpleCanActivateChild],
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full',
            },
            {
                path: 'general',
                loadChildren: () => import('./general/routes').then((m) => m.routes),
            },
            {
                path: 'layout',
                loadChildren: () => import('./layout/routes').then((m) => m.routes),
            },
            {
                path: 'navigation',
                loadChildren: () => import('./navigation/routes').then((m) => m.routes),
            },
            {
                path: 'data-entry',
                loadChildren: () => import('./data-entry/routes').then((m) => m.routes),
            },
            {
                path: 'data-display',
                loadChildren: () => import('./data-display/routes').then((m) => m.routes),
            },
            {
                path: 'feedback',
                loadChildren: () => import('./feedback/routes').then((m) => m.routes),
            },
            {
                path: 'other',
                loadChildren: () => import('./other/routes').then((m) => m.routes),
            },
        ],
    },
    // passport
    {
        path: '',
        loadChildren: () => import('./passport/routes').then((m) => m.routes),
    },
    {
        path: '**',
        redirectTo: '/',
    },
];
