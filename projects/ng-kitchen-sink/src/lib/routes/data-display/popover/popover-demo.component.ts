import { Component } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzNoAnimationModule } from 'ng-zorro-antd/core/no-animation';
import { NzPopoverModule } from 'ng-zorro-antd/popover';

@Component({
    selector: 'nz-demo-popover-examples',
    imports: [NzButtonModule, NzGridModule, NzIconModule, NzNoAnimationModule, NzPopoverModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <button
                    nz-button
                    nz-popover
                    nzType="primary"
                    nzPopoverTitle="Title"
                    nzPopoverContent="Content">
                    Hover me
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Trigger Types</h2>

                <ng-template #triggerContent>
                    <div>
                        <p>Content</p>
                        <p>Content</p>
                    </div>
                </ng-template>

                <button
                    nz-button
                    nz-popover
                    nzPopoverTitle="Title"
                    [nzPopoverContent]="triggerContent"
                    nzPopoverTrigger="click">
                    Click me
                </button>

                <button
                    nz-button
                    nz-popover
                    nzPopoverTitle="Title"
                    [nzPopoverContent]="triggerContent"
                    nzPopoverTrigger="hover">
                    Hover me
                </button>

                <button
                    nz-button
                    nz-popover
                    nzPopoverTitle="Title"
                    [nzPopoverContent]="triggerContent"
                    nzPopoverTrigger="focus">
                    Focus me
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Controlled</h2>

                <button
                    nz-button
                    nzType="primary"
                    nz-popover
                    nzPopoverTitle="Title"
                    [(nzPopoverVisible)]="controlledVisible"
                    (nzPopoverVisibleChange)="onControlledVisibleChange($event)"
                    nzPopoverTrigger="click"
                    [nzPopoverContent]="controlledContent">
                    Click me
                </button>

                <ng-template #controlledContent>
                    <a (click)="closeControlled()">Close</a>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Overlay Control</h2>

                <button
                    nz-button
                    nzType="primary"
                    nz-popover
                    nzPopoverTitle="Title"
                    nzPopoverTrigger="click"
                    [nzPopoverContent]="overlayContent"
                    [nzPopoverOverlayClickable]="false"
                    [nzPopoverVisible]="overlayVisible"
                    (nzPopoverVisibleChange)="overlayVisibleChange($event)">
                    Click me
                </button>

                <ng-template #overlayContent>
                    <button
                        nz-button
                        nzSize="small"
                        nzType="primary"
                        (click)="overlayVisibleChange(false)">
                        Close me
                    </button>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Template</h2>

                <button
                    nz-button
                    nz-popover
                    [nzPopoverTitle]="titleTpl"
                    [nzPopoverContent]="contentTpl">
                    Render Template
                </button>

                <ng-template #titleTpl>
                    <nz-icon nzType="close"></nz-icon>
                    Title
                </ng-template>

                <ng-template #contentTpl>
                    <nz-icon nzType="check"></nz-icon>
                    Content
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Arrow Point at Center</h2>

                <button
                    nz-button
                    nzPopoverTitle="Title"
                    nzPopoverContent="Content"
                    nzPopoverPlacement="topLeft"
                    nz-popover>
                    Align edge
                </button>

                <button
                    nz-button
                    nz-popover
                    nzPopoverTitle="Title"
                    nzPopoverContent="Content"
                    nzPopoverPlacement="topLeft"
                    [nzPopoverArrowPointAtCenter]="true"
                    nzNoAnimation>
                    Arrow points to center
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Placement</h2>

                <div class="placement-row top-row">
                    <button
                        nz-button
                        nz-popover
                        nzPopoverTitle="Title"
                        [nzPopoverContent]="placementContent"
                        nzPopoverPlacement="topLeft">
                        TL
                    </button>

                    <button
                        nz-button
                        nz-popover
                        nzPopoverTitle="Title"
                        [nzPopoverContent]="placementContent"
                        nzPopoverPlacement="top">
                        Top
                    </button>

                    <button
                        nz-button
                        nz-popover
                        nzPopoverTitle="Title"
                        [nzPopoverContent]="placementContent"
                        nzPopoverPlacement="topRight">
                        TR
                    </button>
                </div>

                <div class="placement-row middle-row">
                    <button
                        nz-button
                        nz-popover
                        nzPopoverTitle="Title"
                        [nzPopoverContent]="placementContent"
                        nzPopoverPlacement="leftTop">
                        LT
                    </button>

                    <button
                        nz-button
                        nz-popover
                        nzPopoverTitle="Title"
                        [nzPopoverContent]="placementContent"
                        nzPopoverPlacement="left">
                        Left
                    </button>

                    <button
                        nz-button
                        nz-popover
                        nzPopoverTitle="Title"
                        [nzPopoverContent]="placementContent"
                        nzPopoverPlacement="leftBottom">
                        LB
                    </button>

                    <button
                        nz-button
                        nz-popover
                        nzPopoverTitle="Title"
                        [nzPopoverContent]="placementContent"
                        nzPopoverPlacement="rightTop">
                        RT
                    </button>

                    <button
                        nz-button
                        nz-popover
                        nzPopoverTitle="Title"
                        [nzPopoverContent]="placementContent"
                        nzPopoverPlacement="right">
                        Right
                    </button>

                    <button
                        nz-button
                        nz-popover
                        nzPopoverTitle="Title"
                        [nzPopoverContent]="placementContent"
                        nzPopoverPlacement="rightBottom">
                        RB
                    </button>
                </div>

                <div class="placement-row bottom-row">
                    <button
                        nz-button
                        nz-popover
                        nzPopoverTitle="Title"
                        [nzPopoverContent]="placementContent"
                        nzPopoverPlacement="bottomLeft">
                        BL
                    </button>

                    <button
                        nz-button
                        nz-popover
                        nzPopoverTitle="Title"
                        [nzPopoverContent]="placementContent"
                        nzPopoverPlacement="bottom">
                        Bottom
                    </button>

                    <button
                        nz-button
                        nz-popover
                        nzPopoverTitle="Title"
                        [nzPopoverContent]="placementContent"
                        nzPopoverPlacement="bottomRight">
                        BR
                    </button>
                </div>

                <ng-template #placementContent>
                    <div>
                        <p>Content</p>
                        <p>Content</p>
                    </div>
                </ng-template>
            </div>
        </div>
    `,
    styles: [
        `
            button {
                margin-right: 8px;
                margin-bottom: 8px;
            }
            .placement-row {
                display: flex;
                justify-content: center;
                gap: 8px;
                margin-bottom: 16px;
            }
            .placement-row button {
                width: 70px;
                text-align: center;
                padding: 0;
            }
        `,
    ],
})
export class NzPopoverDemoComponent {
    controlledVisible = false;
    overlayVisible = false;

    onControlledVisibleChange(value: boolean): void {
        this.controlledVisible = value;
    }

    closeControlled(): void {
        this.controlledVisible = false;
    }

    overlayVisibleChange(value: boolean): void {
        this.overlayVisible = value;
    }
}
