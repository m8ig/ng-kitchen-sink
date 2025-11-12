import { Routes } from '@angular/router';
import { NzDividerDemoComponent } from './divider/divider-demo.component';
import { NzFlexDemoComponent } from './flex/flex-demo.component';
import { NzGridDemoComponent } from './grid/grid-demo.component';
import { NzLayoutDemoComponent } from './layout/layout-demo.component';
import { NzSpaceDemoComponent } from './space/space-demo.component';
import { NzSplitterDemoComponent } from './splitter/splitter-demo.component';

export const routes: Routes = [
    {
        path: 'divider-demo',
        component: NzDividerDemoComponent,
    },
    {
        path: 'flex-demo',
        component: NzFlexDemoComponent,
    },
    {
        path: 'grid-demo',
        component: NzGridDemoComponent,
    },
    {
        path: 'layout-demo',
        component: NzLayoutDemoComponent,
    },
    {
        path: 'space-demo',
        component: NzSpaceDemoComponent,
    },
    {
        path: 'splitter-demo',
        component: NzSplitterDemoComponent,
    },
];
