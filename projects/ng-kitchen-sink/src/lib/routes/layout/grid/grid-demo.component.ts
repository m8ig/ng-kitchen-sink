import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzGridModule } from 'ng-zorro-antd/grid';

@Component({
    selector: 'nz-demo-grid-examples',
    imports: [CommonModule, NzGridModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzSpan="12">
                <h2>Basic Grid</h2>

                <div
                    nz-row
                    *ngFor="let config of basicCols">
                    <div
                        nz-col
                        [nzSpan]="span"
                        *ngFor="let span of config"
                        class="grid-block">
                        col-{{ span }}
                    </div>
                </div>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Gutter</h2>

                <div
                    nz-row
                    [nzGutter]="16">
                    <div
                        nz-col
                        nzSpan="6"
                        *ngFor="let color of colors">
                        <div
                            class="grid-colored"
                            [style.background]="color">
                            col-6
                        </div>
                    </div>
                </div>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Responsive</h2>

                <div nz-row>
                    <div
                        nz-col
                        nzXs="2"
                        nzSm="4"
                        nzMd="6"
                        nzLg="8"
                        nzXl="10"
                        class="grid-colored responsive">
                        Col
                    </div>

                    <div
                        nz-col
                        nzXs="20"
                        nzSm="16"
                        nzMd="12"
                        nzLg="8"
                        nzXl="4"
                        class="grid-colored responsive">
                        Col
                    </div>

                    <div
                        nz-col
                        nzXs="2"
                        nzSm="4"
                        nzMd="6"
                        nzLg="8"
                        nzXl="10"
                        class="grid-colored responsive">
                        Col
                    </div>
                </div>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Offset</h2>

                <div nz-row>
                    <div
                        nz-col
                        nzSpan="8"
                        class="grid-block">
                        col-8
                    </div>

                    <div
                        nz-col
                        nzSpan="8"
                        nzOffset="8"
                        class="grid-block">
                        col-8 offset-8
                    </div>
                </div>

                <div nz-row>
                    <div
                        nz-col
                        nzSpan="6"
                        nzOffset="6"
                        class="grid-block">
                        col-6 offset-6
                    </div>

                    <div
                        nz-col
                        nzSpan="6"
                        nzOffset="6"
                        class="grid-block">
                        col-6 offset-6
                    </div>
                </div>

                <div nz-row>
                    <div
                        nz-col
                        nzSpan="12"
                        nzOffset="6"
                        class="grid-block">
                        col-12 offset-6
                    </div>
                </div>
            </div>
        </div>
    `,
    styles: [
        `
            .grid-block {
                background: #f5f5f5;
                border: 1px solid #d9d9d9;
                text-align: center;
                margin-bottom: 8px;
                padding: 12px 0;
            }
            .grid-colored {
                color: #fff;
                text-align: center;
                line-height: 40px;
                border-radius: 2px;
                margin-bottom: 8px;
            }
            .responsive {
                line-height: 50px;
            }
        `,
    ],
})
export class NzGridDemoComponent {
    basicCols = [
        [12, 12],
        [8, 8, 8],
        [6, 6, 6, 6],
    ];

    colors = ['#1890ff', '#52c41a', '#faad14', '#f5222d'];
}
