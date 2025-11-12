import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSpaceModule } from 'ng-zorro-antd/space';
import { NzSwitchModule } from 'ng-zorro-antd/switch';

// Combined badge demos pulled from the upstream ng-zorro project templates.

@Component({
    selector: 'nz-demo-badge-examples',
    imports: [
        FormsModule,
        NzBadgeModule,
        NzButtonModule,
        NzCardModule,
        NzFlexModule,
        NzGridModule,
        NzIconModule,
        NzSpaceModule,
        NzSwitchModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <div class="badge-row">
                    <nz-badge [nzCount]="5">
                        <a class="head-example"></a>
                    </nz-badge>

                    <nz-badge
                        [nzCount]="0"
                        nzShowZero>
                        <a class="head-example"></a>
                    </nz-badge>

                    <nz-badge [nzCount]="iconTemplate">
                        <a class="head-example"></a>
                    </nz-badge>
                </div>

                <ng-template #iconTemplate>
                    <nz-icon
                        nzType="clock-circle"
                        class="ant-scroll-number-custom-component"
                        style="color: #f5222d"></nz-icon>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Dot</h2>

                <div class="badge-row">
                    <nz-badge nzDot>
                        <nz-icon nzType="notification"></nz-icon>
                    </nz-badge>

                    <nz-badge
                        nzDot
                        [nzShowDot]="false">
                        <nz-icon nzType="notification"></nz-icon>
                    </nz-badge>

                    <nz-badge nzDot>
                        <a>Link something</a>
                    </nz-badge>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Status</h2>

                <div class="badge-column">
                    <div class="badge-row">
                        <nz-badge nzStatus="success"></nz-badge>
                        <nz-badge nzStatus="error"></nz-badge>
                        <nz-badge nzStatus="default"></nz-badge>
                        <nz-badge nzStatus="processing"></nz-badge>
                        <nz-badge nzStatus="warning"></nz-badge>
                    </div>

                    <nz-badge
                        nzStatus="success"
                        nzText="Success"></nz-badge>

                    <nz-badge
                        nzStatus="error"
                        nzText="Error"></nz-badge>

                    <nz-badge
                        nzStatus="default"
                        nzText="Default"></nz-badge>

                    <nz-badge
                        nzStatus="processing"
                        nzText="Processing"></nz-badge>

                    <nz-badge
                        nzStatus="warning"
                        nzText="Warning"></nz-badge>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Colors</h2>

                <div class="badge-column">
                    <h4>Presets:</h4>

                    @for (color of presets; track color) {
                        <nz-badge
                            [nzColor]="color"
                            [nzText]="color"></nz-badge>
                    }

                    <h4>Custom:</h4>

                    @for (color of customColors; track color) {
                        <nz-badge
                            [nzColor]="color"
                            [nzText]="color"></nz-badge>
                    }
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Sizes</h2>

                <div class="badge-row">
                    <nz-badge
                        nzSize="default"
                        [nzCount]="5">
                        <a class="head-example"></a>
                    </nz-badge>

                    <nz-badge
                        nzSize="small"
                        [nzCount]="5">
                        <a class="head-example"></a>
                    </nz-badge>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Offset & Link</h2>

                <div class="badge-row">
                    <nz-badge
                        [nzCount]="5"
                        [nzOffset]="[10, 10]">
                        <a class="head-example"></a>
                    </nz-badge>

                    <nz-badge [nzCount]="5">
                        <a class="head-example"></a>
                    </nz-badge>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>No Wrapper</h2>

                <div class="badge-row">
                    <nz-switch [(ngModel)]="showStandalone"></nz-switch>

                    <nz-badge
                        nzStandalone
                        [nzCount]="showStandalone ? 25 : 0"></nz-badge>

                    <nz-badge
                        nzStandalone
                        [nzCount]="showStandalone ? 4 : 0"
                        [nzStyle]="{
                            backgroundColor: '#fff',
                            color: '#999',
                            boxShadow: '0 0 0 1px #d9d9d9 inset',
                        }"></nz-badge>

                    <nz-badge
                        nzStandalone
                        [nzCount]="showStandalone ? standaloneIcon : 0">
                        <a class="head-example"></a>
                    </nz-badge>

                    <nz-badge
                        nzStandalone
                        [nzCount]="showStandalone ? 109 : 0"
                        [nzStyle]="{ backgroundColor: '#52c41a' }"></nz-badge>
                </div>

                <ng-template #standaloneIcon>
                    <nz-icon
                        nzType="clock-circle"
                        class="ant-scroll-number-custom-component"
                        style="color: #f5222d"></nz-icon>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Dynamic</h2>

                <div
                    nz-flex
                    nzVertical
                    nzGap="middle">
                    <div
                        nz-flex
                        nzGap="large"
                        nzAlign="center">
                        <nz-badge [nzCount]="count">
                            <a class="head-example"></a>
                        </nz-badge>

                        <nz-space-compact>
                            <button
                                nz-button
                                (click)="minusCount()">
                                <nz-icon nzType="minus"></nz-icon>
                            </button>

                            <button
                                nz-button
                                (click)="addCount()">
                                <nz-icon nzType="plus"></nz-icon>
                            </button>

                            <button
                                nz-button
                                (click)="random()">
                                <nz-icon nzType="question"></nz-icon>
                            </button>
                        </nz-space-compact>
                    </div>

                    <div
                        nz-flex
                        nzGap="large"
                        nzAlign="center">
                        <nz-badge [nzDot]="dot">
                            <a class="head-example"></a>
                        </nz-badge>

                        <nz-switch [(ngModel)]="dot"></nz-switch>
                    </div>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Overflow</h2>

                <div class="badge-row">
                    <nz-badge [nzCount]="99">
                        <a class="head-example"></a>
                    </nz-badge>

                    <nz-badge [nzCount]="100">
                        <a class="head-example"></a>
                    </nz-badge>

                    <nz-badge
                        [nzCount]="99"
                        [nzOverflowCount]="10">
                        <a class="head-example"></a>
                    </nz-badge>

                    <nz-badge
                        [nzCount]="1000"
                        [nzOverflowCount]="999">
                        <a class="head-example"></a>
                    </nz-badge>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Ribbon</h2>

                <div class="ribbon-grid">
                    @for (color of ribbonColors; track color) {
                        <nz-ribbon
                            [nzText]="'Hippies'"
                            [nzColor]="color">
                            <nz-card
                                nzTitle="Pushes open the window"
                                nzSize="small">
                                And raises the spyglass.
                            </nz-card>
                        </nz-ribbon>
                    }
                </div>
            </div>
        </div>
    `,
    styles: [
        `
            .badge-row {
                display: flex;
                flex-wrap: wrap;
                gap: 20px;
                align-items: center;
            }
            .badge-column {
                display: flex;
                flex-direction: column;
                gap: 12px;
            }
            .head-example {
                width: 42px;
                height: 42px;
                border-radius: 4px;
                background: #eee;
                display: inline-block;
                vertical-align: middle;
            }
            .ribbon-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
                gap: 16px;
            }
        `,
    ],
})
export class NzBadgeDemoComponent {
    presets = [
        'pink',
        'red',
        'yellow',
        'orange',
        'cyan',
        'green',
        'blue',
        'purple',
        'geekblue',
        'magenta',
        'volcano',
        'gold',
        'lime',
    ];
    customColors = ['#f50', '#2db7f5', '#87d068', '#108ee9'];
    ribbonColors = ['default', 'pink', 'red', 'cyan', 'green', 'purple', 'volcano', 'magenta'];

    showStandalone = true;
    count = 5;
    dot = true;

    addCount(): void {
        this.count += 1;
    }

    minusCount(): void {
        this.count = Math.max(0, this.count - 1);
    }

    random(): void {
        this.count = Math.floor(Math.random() * 100);
    }
}
