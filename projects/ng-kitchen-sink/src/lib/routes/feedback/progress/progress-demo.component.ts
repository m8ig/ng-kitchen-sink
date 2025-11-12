import { Component } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzSpaceModule } from 'ng-zorro-antd/space';
import { NzTooltipModule } from 'ng-zorro-antd/tooltip';

@Component({
    selector: 'nz-demo-progress-examples',
    imports: [
        NzButtonModule,
        NzFlexModule,
        NzGridModule,
        NzIconModule,
        NzProgressModule,
        NzSpaceModule,
        NzTooltipModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Line</h2>

                <nz-progress [nzPercent]="30"></nz-progress>

                <nz-progress
                    [nzPercent]="50"
                    nzStatus="active"></nz-progress>

                <nz-progress
                    [nzPercent]="70"
                    nzStatus="exception"></nz-progress>

                <nz-progress [nzPercent]="100"></nz-progress>

                <nz-progress
                    [nzPercent]="50"
                    [nzShowInfo]="false"></nz-progress>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Line Mini</h2>

                <div class="line-mini">
                    <nz-progress
                        [nzPercent]="30"
                        nzSize="small"></nz-progress>

                    <nz-progress
                        [nzPercent]="50"
                        nzSize="small"
                        nzStatus="active"></nz-progress>

                    <nz-progress
                        [nzPercent]="70"
                        nzSize="small"
                        nzStatus="exception"></nz-progress>

                    <nz-progress
                        [nzPercent]="100"
                        nzSize="small"></nz-progress>

                    <nz-progress
                        [nzPercent]="50"
                        nzSize="small"
                        [nzShowInfo]="false"></nz-progress>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Circle</h2>

                <div class="circle-group">
                    <nz-progress
                        [nzPercent]="75"
                        nzType="circle"></nz-progress>

                    <nz-progress
                        [nzPercent]="70"
                        nzType="circle"
                        nzStatus="exception"></nz-progress>

                    <nz-progress
                        [nzPercent]="100"
                        nzType="circle"></nz-progress>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Circle Mini</h2>

                <div class="circle-group">
                    <nz-progress
                        [nzPercent]="75"
                        nzType="circle"
                        [nzWidth]="80"></nz-progress>

                    <nz-progress
                        [nzPercent]="70"
                        nzType="circle"
                        [nzWidth]="80"
                        nzStatus="exception"></nz-progress>

                    <nz-progress
                        [nzPercent]="100"
                        nzType="circle"
                        [nzWidth]="80"></nz-progress>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Dashboard</h2>

                <nz-progress
                    [nzPercent]="75"
                    nzType="dashboard"></nz-progress>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Dashboard Layout</h2>

                <div class="dashboard-group">
                    <nz-progress
                        [nzPercent]="1"
                        nzType="dashboard"
                        [nzGapDegree]="90"></nz-progress>

                    <nz-progress
                        [nzPercent]="75"
                        nzType="dashboard"
                        [nzGapDegree]="180"></nz-progress>

                    <nz-progress
                        [nzPercent]="75"
                        nzType="dashboard"
                        [nzGapDegree]="295"></nz-progress>

                    <nz-progress
                        [nzPercent]="1"
                        nzType="dashboard"
                        [nzGapDegree]="340"></nz-progress>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Dynamic</h2>

                <div
                    nz-flex
                    nzVertical
                    nzGap="small">
                    <nz-progress [nzPercent]="percent"></nz-progress>

                    <nz-progress
                        [nzPercent]="percent"
                        nzType="circle"></nz-progress>

                    <nz-space-compact>
                        <button
                            nz-button
                            (click)="decline()">
                            <nz-icon nzType="minus" />
                        </button>

                        <button
                            nz-button
                            (click)="increase()">
                            <nz-icon nzType="plus" />
                        </button>
                    </nz-space-compact>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Format</h2>

                <div class="circle-group">
                    <nz-progress
                        [nzPercent]="75"
                        nzType="circle"
                        [nzFormat]="formatOne"></nz-progress>

                    <nz-progress
                        [nzPercent]="100"
                        nzType="circle"
                        [nzFormat]="formatTwo"></nz-progress>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Gradient</h2>

                <div class="gradient-group">
                    <nz-progress
                        nzType="line"
                        [nzPercent]="99.9"
                        [nzStrokeColor]="{ '0%': '#108ee9', '100%': '#87d068' }"></nz-progress>

                    <nz-progress
                        nzType="circle"
                        [nzPercent]="90"
                        [nzStrokeColor]="{ '0%': '#108ee9', '50%': '#2db7f5', '100%': '#87d068' }"></nz-progress>

                    <nz-progress
                        nzType="dashboard"
                        [nzPercent]="100"
                        [nzStrokeColor]="{ '0%': '#108ee9', '100%': '#87d068' }"></nz-progress>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Round</h2>

                <div class="circle-group">
                    <nz-progress
                        nzStrokeLinecap="round"
                        [nzPercent]="75"></nz-progress>

                    <nz-progress
                        nzStrokeLinecap="round"
                        nzType="circle"
                        [nzPercent]="75"></nz-progress>

                    <nz-progress
                        nzStrokeLinecap="square"
                        nzType="dashboard"
                        [nzPercent]="75"></nz-progress>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Segment</h2>

                <div class="circle-group">
                    <nz-progress
                        nz-tooltip
                        nzTooltipTitle="3 done / 3 in progress / 4 to do"
                        [nzPercent]="60"
                        [nzSuccessPercent]="30"></nz-progress>

                    <nz-progress
                        nz-tooltip
                        nzTooltipTitle="3 done / 3 in progress / 4 to do"
                        nzType="circle"
                        [nzPercent]="60"
                        [nzSuccessPercent]="30"></nz-progress>

                    <nz-progress
                        nz-tooltip
                        nzTooltipTitle="3 done / 3 in progress / 4 to do"
                        nzType="dashboard"
                        [nzPercent]="60"
                        [nzSuccessPercent]="30"></nz-progress>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Step</h2>

                <div class="line-mini">
                    <nz-progress
                        [nzPercent]="50"
                        [nzSteps]="3"
                        nzStrokeColor="#1890ff"></nz-progress>

                    <nz-progress
                        [nzPercent]="30"
                        [nzSteps]="5"
                        nzStrokeColor="#1890ff"></nz-progress>

                    <nz-progress
                        [nzPercent]="100"
                        [nzSteps]="5"
                        nzStrokeColor="#1890ff"
                        nzSize="small"></nz-progress>
                </div>
            </div>
        </div>
    `,
    styles: [
        `
            nz-progress {
                margin-right: 8px;
                margin-bottom: 8px;
            }
            .line-mini {
                width: 170px;
            }
            .circle-group {
                display: flex;
                flex-wrap: wrap;
                gap: 12px;
            }
            .dashboard-group {
                display: flex;
                gap: 12px;
                flex-wrap: wrap;
            }
            .gradient-group {
                display: flex;
                flex-wrap: wrap;
                gap: 12px;
            }
        `,
    ],
})
export class NzProgressDemoComponent {
    percent = 0;

    increase(): void {
        this.percent = Math.min(this.percent + 10, 100);
    }

    decline(): void {
        this.percent = Math.max(this.percent - 10, 0);
    }

    formatOne = (percent: number): string => `${percent} Days`;

    formatTwo = (): string => `Done`;
}
