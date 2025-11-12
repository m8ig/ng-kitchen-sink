import { Component } from '@angular/core';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzWaterMarkModule } from 'ng-zorro-antd/water-mark';

@Component({
    selector: 'nz-demo-watermark-examples',
    imports: [NzGridModule, NzWaterMarkModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-water-mark nzContent="NG Ant Design">
                    <div class="watermark-box"></div>
                </nz-water-mark>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Style</h2>

                <nz-water-mark
                    nzContent="NG-ZORRO"
                    [nzFont]="{ color: 'rgba(24,144,255,0.35)', fontSize: 24 }">
                    <div class="watermark-box"></div>
                </nz-water-mark>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Multiple Lines</h2>

                <nz-water-mark [nzContent]="['NG Ant Design', 'Watermark']">
                    <div class="watermark-box"></div>
                </nz-water-mark>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Image</h2>

                <nz-water-mark
                    nzImage="https://ng.ant.design/assets/img/logo.svg"
                    [nzWidth]="130"
                    [nzHeight]="16">
                    <div class="watermark-box"></div>
                </nz-water-mark>
            </div>
        </div>
    `,
    styles: [
        `
            .watermark-box {
                height: 240px;
                background: #fff;
                border: 1px solid #f0f0f0;
            }
        `,
    ],
})
export class NzWatermarkDemoComponent {}
