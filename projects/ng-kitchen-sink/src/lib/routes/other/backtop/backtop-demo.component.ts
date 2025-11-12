import { Component } from '@angular/core';

import { NzBackTopModule } from 'ng-zorro-antd/back-top';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';

// Combined back-top demos pulled from the upstream ng-zorro project templates.

@Component({
    selector: 'nz-demo-backtop-examples',
    imports: [NzBackTopModule, NzGridModule, NzIconModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>
                <div class="basic-area">
                    Scroll down to see the
                    <strong>blue</strong>
                    back-to-top button.
                    <nz-back-top></nz-back-top>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Template</h2>
                <div class="basic-area">
                    Custom back-top content.
                    <nz-back-top>
                        <ng-template #nzTemplate>
                            <div class="custom-icon">
                                <nz-icon nzType="vertical-align-top"></nz-icon>
                            </div>
                        </ng-template>
                    </nz-back-top>
                </div>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Specify Target</h2>
                <div
                    class="target-area"
                    #scrollTarget>
                    <div class="target-inner"></div>
                    <nz-back-top [nzTarget]="scrollTarget"></nz-back-top>
                </div>
            </div>
        </div>
    `,
    styles: [
        `
            .basic-area {
                height: 300px;
                overflow-y: auto;
                padding: 12px;
                background: linear-gradient(180deg, #f5f5f5 0%, #bae7ff 100%);
            }

            .custom-icon {
                height: 40px;
                width: 40px;
                border-radius: 4px;
                background: rgba(24, 144, 255, 0.6);
                display: flex;
                align-items: center;
                justify-content: center;
                color: #fff;
            }

            .target-area {
                height: 240px;
                overflow-y: auto;
                border: 1px dashed #d9d9d9;
            }

            .target-inner {
                height: 600px;
                background-image: linear-gradient(180deg, rgba(64, 169, 255, 0.15), rgba(64, 169, 255, 0.05));
            }
        `,
    ],
})
export class NzBacktopDemoComponent {}
