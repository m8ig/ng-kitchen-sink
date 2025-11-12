import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzSwitchModule } from 'ng-zorro-antd/switch';

@Component({
    selector: 'nz-demo-spin-examples',
    imports: [FormsModule, NzAlertModule, NzGridModule, NzIconModule, NzSpinModule, NzSwitchModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-spin nzSimple></nz-spin>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Size</h2>

                <div class="spin-row">
                    <nz-spin
                        nzSimple
                        nzSize="small"></nz-spin>

                    <nz-spin nzSimple></nz-spin>

                    <nz-spin
                        nzSimple
                        nzSize="large"></nz-spin>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Indicator</h2>

                <ng-template #indicatorTemplate>
                    <nz-icon nzType="loading"></nz-icon>
                </ng-template>

                <nz-spin
                    nzSimple
                    [nzIndicator]="indicatorTemplate"></nz-spin>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Inside Container</h2>

                <div class="container">
                    <nz-spin nzSimple></nz-spin>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Nested</h2>

                <nz-spin [nzSpinning]="nestedSpinning">
                    <nz-alert
                        nzType="info"
                        nzMessage="Alert message title"
                        nzDescription="Further details about the context of this alert."></nz-alert>
                </nz-spin>

                <br />

                <div>
                    Loading state：
                    <nz-switch [(ngModel)]="nestedSpinning"></nz-switch>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Delay & Debounce</h2>

                <nz-spin
                    [nzSpinning]="delayedSpinning"
                    [nzDelay]="500">
                    <nz-alert
                        nzType="info"
                        nzMessage="Alert message title"
                        nzDescription="Further details about the context of this alert."></nz-alert>
                </nz-spin>

                <br />

                <div>
                    Loading state：
                    <nz-switch [(ngModel)]="delayedSpinning"></nz-switch>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Loading Tip</h2>

                <nz-spin nzTip="Loading...">
                    <nz-alert
                        nzType="info"
                        nzMessage="Alert message title"
                        nzDescription="Further details about the context of this alert."></nz-alert>
                </nz-spin>
            </div>
        </div>
    `,
    styles: [
        `
            .spin-row nz-spin {
                display: inline-block;
                margin-right: 16px;
            }
            nz-icon {
                font-size: 24px;
            }
            .container {
                text-align: center;
                background: rgba(0, 0, 0, 0.05);
                border-radius: 4px;
                padding: 30px 50px;
                margin: 20px 0;
            }
        `,
    ],
})
export class NzSpinDemoComponent {
    nestedSpinning = false;
    delayedSpinning = false;
}
