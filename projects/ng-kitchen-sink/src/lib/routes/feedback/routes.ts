import { Routes } from '@angular/router';

import { NzAlertDemoComponent } from './alert/alert-demo.component';
import { NzDrawerDemoComponent } from './drawer/drawer-demo.component';
import { NzMessageDemoComponent } from './message/message-demo.component';
import { NzModalDemoComponent } from './modal/modal-demo.component';
import { NzNotificationDemoComponent } from './notification/notification-demo.component';
import { NzPopconfirmDemoComponent } from './popconfirm/popconfirm-demo.component';
import { NzProgressDemoComponent } from './progress/progress-demo.component';
import { NzResultDemoComponent } from './result/result-demo.component';
import { NzSkeletonDemoComponent } from './skeleton/skeleton-demo.component';
import { NzSpinDemoComponent } from './spin/spin-demo.component';

export const routes: Routes = [
    {
        path: 'alert-demo',
        component: NzAlertDemoComponent,
    },
    {
        path: 'drawer-demo',
        component: NzDrawerDemoComponent,
    },
    {
        path: 'message-demo',
        component: NzMessageDemoComponent,
    },
    {
        path: 'modal-demo',
        component: NzModalDemoComponent,
    },
    {
        path: 'notification-demo',
        component: NzNotificationDemoComponent,
    },
    {
        path: 'popconfirm-demo',
        component: NzPopconfirmDemoComponent,
    },
    {
        path: 'progress-demo',
        component: NzProgressDemoComponent,
    },
    {
        path: 'result-demo',
        component: NzResultDemoComponent,
    },
    {
        path: 'skeleton-demo',
        component: NzSkeletonDemoComponent,
    },
    {
        path: 'spin-demo',
        component: NzSpinDemoComponent,
    },
];
