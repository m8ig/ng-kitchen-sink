import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';

import { NgKitchenSinkRoutingModule } from './ng-kitchen-sink-routing.module';
import { NgKitchenSinkComponent } from './ng-kitchen-sink.component';

@NgModule({
    declarations: [NgKitchenSinkComponent],
    exports: [NgKitchenSinkComponent],
    imports: [
        CommonModule,
        NgKitchenSinkRoutingModule,
        NzBreadCrumbModule,
        NzButtonModule,
        NzIconModule,
        NzLayoutModule,
        NzMenuModule,
    ],
})
export class NgKitchenSinkModule {}
