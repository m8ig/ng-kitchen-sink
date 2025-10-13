import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'kitchen-sink',
        loadChildren: () => import('ng-kitchen-sink').then((m) => m.NgKitchenSinkModule),
    },
];
