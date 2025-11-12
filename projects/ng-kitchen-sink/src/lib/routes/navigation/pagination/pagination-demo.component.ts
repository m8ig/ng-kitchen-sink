import { Component } from '@angular/core';

import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';

// Combined pagination demos pulled from the upstream ng-zorro project templates.

@Component({
    selector: 'nz-demo-pagination-examples',
    imports: [NzGridModule, NzPaginationModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>
                <nz-pagination
                    [nzPageIndex]="1"
                    [nzTotal]="50"></nz-pagination>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>More Pages</h2>
                <nz-pagination
                    [nzPageIndex]="1"
                    [nzTotal]="500"></nz-pagination>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Change Page Size</h2>
                <nz-pagination
                    [nzPageIndex]="1"
                    [nzTotal]="500"
                    [nzPageSize]="20"
                    [nzShowSizeChanger]="true"
                    [nzPageSizeOptions]="[10, 20, 50, 100]"></nz-pagination>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Quick Jumper</h2>
                <nz-pagination
                    [nzPageIndex]="2"
                    [nzTotal]="500"
                    [nzShowQuickJumper]="true"></nz-pagination>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Simple</h2>
                <nz-pagination
                    nzSimple
                    [nzPageIndex]="1"
                    [nzTotal]="50"></nz-pagination>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Mini</h2>
                <nz-pagination
                    nzSize="small"
                    [nzPageIndex]="1"
                    [nzTotal]="50"></nz-pagination>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Show Total</h2>
                <nz-pagination
                    [nzPageIndex]="1"
                    [nzTotal]="500"
                    [nzShowTotal]="totalTemplate"></nz-pagination>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>All Features</h2>
                <nz-pagination
                    [nzPageIndex]="5"
                    [nzTotal]="500"
                    [nzPageSize]="20"
                    [nzShowSizeChanger]="true"
                    [nzPageSizeOptions]="[10, 20, 50, 100]"
                    [nzShowQuickJumper]="true"
                    [nzShowTotal]="totalTemplate"></nz-pagination>
            </div>

            <ng-template
                #totalTemplate
                let-total
                let-range="range">
                {{ range[0] }}-{{ range[1] }} of {{ total }} items
            </ng-template>
        </div>
    `,
})
export class NzPaginationDemoComponent {}
