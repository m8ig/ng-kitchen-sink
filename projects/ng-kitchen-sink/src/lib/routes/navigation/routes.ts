import { Routes } from '@angular/router';
import { NzAnchorDemoComponent } from './anchor/anchor-demo.component';
import { NzBreadcrumbDemoComponent } from './breadcrumb/breadcrumb-demo.component';
import { NzDropdownDemoComponent } from './dropdown/dropdown-demo.component';
import { NzMenuDemoComponent } from './menu/menu-demo.component';
import { NzPageheaderDemoComponent } from './pageheader/pageheader-demo.component';
import { NzPaginationDemoComponent } from './pagination/pagination-demo.component';
import { NzStepsDemoComponent } from './steps/steps-demo.component';
import { NzTabsDemoComponent } from './tabs/tabs-demo.component';

export const routes: Routes = [
    {
        path: 'anchor-demo',
        component: NzAnchorDemoComponent,
    },
    {
        path: 'breadcrumb-demo',
        component: NzBreadcrumbDemoComponent,
    },
    {
        path: 'dropdown-demo',
        component: NzDropdownDemoComponent,
    },
    {
        path: 'menu-demo',
        component: NzMenuDemoComponent,
    },
    {
        path: 'pageheader-demo',
        component: NzPageheaderDemoComponent,
    },
    {
        path: 'pagination-demo',
        component: NzPaginationDemoComponent,
    },
    {
        path: 'steps-demo',
        component: NzStepsDemoComponent,
    },
    {
        path: 'tabs-demo',
        component: NzTabsDemoComponent,
    },
];
