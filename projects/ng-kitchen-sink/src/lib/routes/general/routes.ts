import { Routes } from '@angular/router';

import { ColorService } from './color.service';
import { ColorsComponent } from './colors/colors.component';
import { NzTypographyDemoComponent } from './typography/typography-demo.component';
import { NzButtonDemoComponent } from './button/button-demo.component';
import { NzFloatButtonDemoComponent } from './floatbutton/floatbutton-demo.component';
import { NzIconDemoComponent } from './icon/icon-demo.component';

export const routes: Routes = [
    {
        path: '',
        providers: [ColorService],
        children: [
            {
                path: 'typography-demo',
                component: NzTypographyDemoComponent,
            },
            {
                path: 'colors',
                component: ColorsComponent,
            },
            {
                path: 'button-demo',
                component: NzButtonDemoComponent,
            },
            {
                path: 'floatbutton-demo',
                component: NzFloatButtonDemoComponent,
            },
            {
                path: 'icon-demo',
                component: NzIconDemoComponent,
            },
        ],
    },
];
