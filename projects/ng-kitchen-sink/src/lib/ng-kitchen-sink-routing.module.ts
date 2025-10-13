import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NgKitchenSinkComponent } from './ng-kitchen-sink.component';

const routes: Routes = [
    {
        path: '',
        component: NgKitchenSinkComponent,
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class NgKitchenSinkRoutingModule {}
