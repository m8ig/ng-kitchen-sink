import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzFloatButtonModule } from 'ng-zorro-antd/float-button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzTooltipModule } from 'ng-zorro-antd/tooltip';

@Component({
    selector: 'nz-demo-floatbutton-examples',
    imports: [FormsModule, NzFloatButtonModule, NzGridModule, NzIconModule, NzSwitchModule, NzTooltipModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <div class="demo-panel basic-panel">
                    <nz-float-button></nz-float-button>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Shape</h2>

                <div class="demo-panel shape-panel">
                    <nz-float-button
                        nzShape="circle"
                        nzType="primary"
                        nzIcon="customer-service"
                        style="right: 94px"></nz-float-button>

                    <nz-float-button
                        nzShape="square"
                        nzType="primary"
                        nzIcon="customer-service"
                        style="right: 24px"></nz-float-button>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Type</h2>

                <div class="demo-panel type-panel">
                    <nz-float-button
                        nzType="primary"
                        nzIcon="question-circle"
                        style="right: 24px"></nz-float-button>

                    <nz-float-button
                        nzType="default"
                        nzIcon="question-circle"
                        style="right: 94px"></nz-float-button>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Tooltip</h2>

                <div class="demo-panel tooltip-panel">
                    <nz-float-button
                        style="bottom: 108px"
                        nz-tooltip
                        nzTooltipTitle="Documents"
                        nzTooltipPlacement="top"
                        nzTooltipColor="blue"></nz-float-button>

                    <nz-float-button
                        nz-tooltip
                        [nzTooltipTitle]="tooltipTemplate"></nz-float-button>

                    <ng-template #tooltipTemplate>
                        <div>Documents</div>
                    </ng-template>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Description</h2>

                <div class="demo-panel description-panel">
                    <nz-float-button
                        nzIcon="file-text"
                        nzDescription="HELP"
                        nzShape="square"
                        style="right: 24px"></nz-float-button>

                    <nz-float-button
                        nzDescription="HELP"
                        nzShape="square"
                        style="right: 94px"></nz-float-button>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Group</h2>

                <div class="demo-panel group-panel">
                    <nz-float-button-group
                        nzShape="circle"
                        style="right: 24px">
                        <nz-float-button nzIcon="question-circle"></nz-float-button>

                        <nz-float-button></nz-float-button>

                        <nz-float-button-top [nzVisibilityHeight]="600"></nz-float-button-top>

                        <nz-float-button nzIcon="customer-service"></nz-float-button>
                    </nz-float-button-group>

                    <nz-float-button-group
                        nzShape="square"
                        style="right: 94px">
                        <nz-float-button nzIcon="question-circle"></nz-float-button>

                        <nz-float-button></nz-float-button>

                        <nz-float-button-top [nzVisibilityHeight]="600"></nz-float-button-top>

                        <nz-float-button nzIcon="customer-service"></nz-float-button>
                    </nz-float-button-group>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Group Menu</h2>

                <div class="demo-panel menu-panel">
                    <nz-float-button-group
                        nzIcon="customer-service"
                        nzType="primary"
                        nzTrigger="click"
                        style="right: 24px"
                        (nzOnOpenChange)="openChange($event)">
                        <nz-float-button></nz-float-button>

                        <nz-float-button nzIcon="comment"></nz-float-button>
                    </nz-float-button-group>

                    <nz-float-button-group
                        nzIcon="customer-service"
                        nzType="primary"
                        nzTrigger="hover"
                        style="right: 94px"
                        (nzOnOpenChange)="openChange($event)">
                        <nz-float-button></nz-float-button>

                        <nz-float-button nzIcon="comment"></nz-float-button>
                    </nz-float-button-group>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Group Placement</h2>

                <div class="demo-panel placement-panel">
                    <div class="anchor">
                        <nz-float-button-group
                            class="up"
                            nzIcon="up"
                            nzType="primary"
                            nzTrigger="click"
                            nzPlacement="top"
                            (nzOnOpenChange)="openChange($event)">
                            <nz-float-button></nz-float-button>

                            <nz-float-button nzIcon="comment"></nz-float-button>
                        </nz-float-button-group>

                        <nz-float-button-group
                            class="down"
                            nzIcon="down"
                            nzType="primary"
                            nzTrigger="click"
                            nzPlacement="bottom"
                            (nzOnOpenChange)="openChange($event)">
                            <nz-float-button></nz-float-button>

                            <nz-float-button nzIcon="comment"></nz-float-button>
                        </nz-float-button-group>

                        <nz-float-button-group
                            class="left"
                            nzIcon="left"
                            nzType="primary"
                            nzTrigger="click"
                            nzPlacement="left"
                            (nzOnOpenChange)="openChange($event)">
                            <nz-float-button></nz-float-button>

                            <nz-float-button nzIcon="comment"></nz-float-button>
                        </nz-float-button-group>

                        <nz-float-button-group
                            class="right"
                            nzIcon="right"
                            nzType="primary"
                            nzTrigger="click"
                            nzPlacement="right"
                            (nzOnOpenChange)="openChange($event)">
                            <nz-float-button></nz-float-button>

                            <nz-float-button nzIcon="comment"></nz-float-button>
                        </nz-float-button-group>
                    </div>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Open State</h2>

                <div class="demo-panel open-panel">
                    <nz-float-button-group
                        nzIcon="customer-service"
                        [nzOpen]="isOpen"
                        nzType="primary"
                        nzTrigger="hover"
                        style="right: 24px">
                        <nz-float-button></nz-float-button>

                        <nz-float-button nzIcon="comment"></nz-float-button>
                    </nz-float-button-group>

                    <nz-switch [(ngModel)]="isOpen"></nz-switch>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Top</h2>

                <div class="demo-panel top-panel">
                    <nz-float-button-top></nz-float-button-top>

                    <span class="top-copy">Scroll down to see the back to top button on the bottom right</span>
                </div>
            </div>
        </div>
    `,
    styles: [
        `
            .demo-panel {
                position: relative;
                height: 300px;
                background: rgba(0, 0, 0, 0.03);
                border-radius: 4px;
                padding: 16px;
            }
            .top-panel {
                height: auto;
                padding: 16px 0;
                background: transparent;
            }
            .top-copy {
                display: inline-block;
                margin-left: 12px;
            }
            .open-panel {
                display: flex;
                align-items: center;
                gap: 16px;
            }
            .open-panel nz-float-button-group,
            .open-panel nz-float-button {
                position: static;
            }
            .basic-panel,
            .shape-panel,
            .type-panel,
            .tooltip-panel,
            .description-panel,
            .group-panel,
            .menu-panel,
            .placement-panel {
                display: flex;
                justify-content: center;
                align-items: center;
            }
            .basic-panel nz-float-button,
            .shape-panel nz-float-button,
            .type-panel nz-float-button,
            .tooltip-panel nz-float-button,
            .description-panel nz-float-button,
            .group-panel nz-float-button-group,
            .menu-panel nz-float-button-group {
                position: absolute;
            }
            .placement-panel {
                justify-content: center;
                align-items: center;
            }
            .placement-panel .anchor {
                height: 120px;
                width: 120px;
                position: relative;
            }
            .placement-panel nz-float-button-group {
                position: absolute;
            }
            .placement-panel .up {
                inset-inline-end: 30px;
                bottom: 80px;
            }
            .placement-panel .down {
                inset-inline-end: 30px;
                bottom: -20px;
            }
            .placement-panel .left {
                inset-inline-end: 80px;
                bottom: 30px;
            }
            .placement-panel .right {
                inset-inline-end: -20px;
                bottom: 30px;
            }
        `,
    ],
})
export class NzFloatButtonDemoComponent {
    isOpen = true;

    openChange(status: boolean): void {
        console.log(status);
    }
}
