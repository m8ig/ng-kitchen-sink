import { Routes } from '@angular/router';
import { NzAffixDemoComponent } from './affix/affix-demo.component';
import { NzBacktopDemoComponent } from './backtop/backtop-demo.component';
import { NzChecklistDemoComponent } from './checklist/checklist-demo.component';
import { NzHashCodeDemoComponent } from './hashcode/hashcode-demo.component';
import { NzWatermarkDemoComponent } from './watermark/watermark-demo.component';

export const routes: Routes = [
    {
        path: 'affix-demo',
        component: NzAffixDemoComponent,
    },
    {
        path: 'backtop-demo',
        component: NzBacktopDemoComponent,
    },
    {
        path: 'watermark-demo',
        component: NzWatermarkDemoComponent,
    },
    {
        path: 'checklist-demo',
        component: NzChecklistDemoComponent,
    },
    {
        path: 'hashcode-demo',
        component: NzHashCodeDemoComponent,
    },
];
