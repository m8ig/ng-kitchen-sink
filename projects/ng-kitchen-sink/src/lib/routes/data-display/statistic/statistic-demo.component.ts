import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzStatisticModule } from 'ng-zorro-antd/statistic';

@Component({
    selector: 'nz-demo-statistic-examples',
    imports: [DecimalPipe, NzButtonModule, NzCardModule, NzGridModule, NzIconModule, NzStatisticModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-row [nzGutter]="16">
                    <nz-col [nzSpan]="12">
                        <nz-statistic
                            [nzValue]="(1949101 | number)!"
                            nzTitle="Active Users"></nz-statistic>
                    </nz-col>

                    <nz-col [nzSpan]="12">
                        <nz-statistic
                            [nzValue]="(2019.111 | number: '1.0-2')!"
                            nzTitle="Account Balance (CNY)"></nz-statistic>

                        <button
                            nz-button
                            nzType="primary"
                            [style.margin-top.px]="16">
                            Recharge
                        </button>
                    </nz-col>

                    <nz-col [nzSpan]="12">
                        <nz-statistic
                            [nzValue]="(112893 | number: '1.0-2')!"
                            nzTitle="Active Users"
                            nzLoading></nz-statistic>
                    </nz-col>
                </nz-row>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Unit & Prefix</h2>

                <nz-row [nzGutter]="16">
                    <nz-col [nzSpan]="12">
                        <nz-statistic
                            [nzValue]="(1128 | number)!"
                            nzTitle="Feedback"
                            [nzPrefix]="prefixTpl"></nz-statistic>

                        <ng-template #prefixTpl>
                            <nz-icon nzType="like"></nz-icon>
                        </ng-template>
                    </nz-col>

                    <nz-col [nzSpan]="12">
                        <nz-statistic
                            [nzValue]="93"
                            nzTitle="Unmerged"
                            nzSuffix="/ 100"></nz-statistic>
                    </nz-col>
                </nz-row>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Card</h2>

                <div style="background: #ECECEC; padding: 30px;">
                    <nz-row [nzGutter]="16">
                        <nz-col [nzSpan]="12">
                            <nz-card>
                                <nz-statistic
                                    [nzValue]="(11.28 | number: '1.0-2')!"
                                    nzTitle="Active"
                                    [nzPrefix]="prefixUp"
                                    nzSuffix="%"
                                    [nzValueStyle]="{ color: '#3F8600' }"></nz-statistic>

                                <ng-template #prefixUp>
                                    <nz-icon nzType="arrow-up"></nz-icon>
                                </ng-template>
                            </nz-card>
                        </nz-col>

                        <nz-col [nzSpan]="12">
                            <nz-card>
                                <nz-statistic
                                    [nzValue]="(9.3 | number: '1.0-2')!"
                                    nzTitle="Idle"
                                    [nzPrefix]="prefixDown"
                                    nzSuffix="%"
                                    [nzValueStyle]="{ color: '#CF1322' }"></nz-statistic>

                                <ng-template #prefixDown>
                                    <nz-icon nzType="arrow-down"></nz-icon>
                                </ng-template>
                            </nz-card>
                        </nz-col>
                    </nz-row>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Countdown</h2>

                <nz-row [nzGutter]="16">
                    <nz-col [nzSpan]="12">
                        <nz-countdown
                            [nzValue]="deadline"
                            nzTitle="Countdown"></nz-countdown>
                    </nz-col>

                    <nz-col [nzSpan]="12">
                        <nz-countdown
                            [nzValue]="deadline"
                            nzTitle="Million Seconds"
                            nzFormat="HH:mm:ss:SSS"></nz-countdown>
                    </nz-col>

                    <nz-col
                        [nzSpan]="24"
                        style="margin-top: 32px;">
                        <nz-countdown
                            [nzValue]="deadline"
                            nzTitle="Day Level"
                            nzFormat="D 天 H 时 m 分 s 秒"></nz-countdown>
                    </nz-col>
                </nz-row>
            </div>
        </div>
    `,
    styles: [``],
})
export class NzStatisticDemoComponent {
    deadline = Date.now() + 1000 * 60 * 60 * 24 * 2 + 1000 * 30;
}
