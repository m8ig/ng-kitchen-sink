import { Component } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { presetColors } from 'ng-zorro-antd/core/color';
import { NzElementPatchDirective } from 'ng-zorro-antd/core/element-patch';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTooltipModule } from 'ng-zorro-antd/tooltip';

@Component({
    selector: 'nz-demo-tooltip-examples',
    imports: [NzButtonModule, NzDividerModule, NzGridModule, NzIconModule, NzTooltipModule, NzElementPatchDirective],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <span
                    nz-tooltip
                    nzTooltipTitle="prompt text">
                    Tooltip will show when mouse enter.
                </span>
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
                    nz-tooltip
                    nzTooltipTitle="prompt text"
                    nzTooltipTrigger="click">
                    Click
                </button>

                <button
                    nz-button
                    nz-tooltip
                    [nzTooltipTitle]="triggerContent"
                    nzTooltipTrigger="hover">
                    Hover
                </button>

                <button
                    nz-button
                    nz-tooltip
                    [nzTooltipTitle]="triggerContent"
                    nzTooltipTrigger="focus">
                    Focus
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Arrow Point at Center</h2>

                <button
                    nz-button
                    nzTooltipTitle="prompt text"
                    nzTooltipPlacement="topLeft"
                    nz-tooltip>
                    Align edge
                </button>

                <button
                    nz-button
                    nz-tooltip
                    nzTooltipTitle="prompt text"
                    nzTooltipPlacement="bottomLeft"
                    [nzTooltipArrowPointAtCenter]="true">
                    Arrow points to center
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Placement</h2>

                <div style="margin-left: 60px;">
                    <button
                        nzTooltipTitle="prompt text"
                        [nzTooltipPlacement]="['topLeft', 'leftTop']"
                        nz-button
                        nz-tooltip>
                        TL
                    </button>

                    <button
                        nzTooltipTitle="prompt text"
                        nzTooltipPlacement="top"
                        nz-button
                        nz-tooltip>
                        Top
                    </button>

                    <button
                        nzTooltipTitle="prompt text"
                        nzTooltipPlacement="topRight"
                        nz-button
                        nz-tooltip>
                        TR
                    </button>
                </div>

                <div style="float: left; width: 60px;">
                    <button
                        nzTooltipTitle="prompt text"
                        nzTooltipPlacement="leftTop"
                        nz-button
                        nz-tooltip>
                        LT
                    </button>

                    <button
                        nzTooltipTitle="prompt text"
                        nzTooltipPlacement="left"
                        nz-button
                        nz-tooltip>
                        Left
                    </button>

                    <button
                        nzTooltipTitle="prompt text"
                        nzTooltipPlacement="leftBottom"
                        nz-button
                        nz-tooltip>
                        LB
                    </button>
                </div>

                <div style="margin-left: 270px; width: 60px;">
                    <button
                        nzTooltipTitle="prompt text"
                        nzTooltipPlacement="rightTop"
                        nz-button
                        nz-tooltip>
                        RT
                    </button>

                    <button
                        nzTooltipTitle="prompt text"
                        nzTooltipPlacement="right"
                        nz-button
                        nz-tooltip>
                        Right
                    </button>

                    <button
                        nzTooltipTitle="prompt text"
                        nzTooltipPlacement="rightBottom"
                        nz-button
                        nz-tooltip>
                        RB
                    </button>
                </div>

                <div style="margin-left: 60px; clear: both;">
                    <button
                        nzTooltipTitle="prompt text"
                        nzTooltipPlacement="bottomLeft"
                        nz-button
                        nz-tooltip>
                        BL
                    </button>

                    <button
                        nzTooltipTitle="prompt text"
                        nzTooltipPlacement="bottom"
                        nz-button
                        nz-tooltip>
                        Bottom
                    </button>

                    <button
                        nzTooltipTitle="prompt text"
                        nzTooltipPlacement="bottomRight"
                        nz-button
                        nz-tooltip>
                        BR
                    </button>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Colors</h2>

                <nz-divider
                    nzText="Preset"
                    nzOrientation="left"></nz-divider>

                @for (color of presetColorList; track color) {
                    <button
                        nz-button
                        nz-tooltip
                        [nzTooltipTitle]="color"
                        [nzTooltipColor]="color">
                        {{ color }}
                    </button>
                }

                <nz-divider
                    nzText="Custom"
                    nzOrientation="left"></nz-divider>

                @for (color of customColorList; track color) {
                    <button
                        nz-button
                        nz-tooltip
                        [nzTooltipTitle]="color"
                        [nzTooltipColor]="color">
                        {{ color }}
                    </button>
                }
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Origin</h2>

                <button
                    nz-button
                    nz-element
                    #origin="nzElement">
                    Action
                </button>

                <a
                    nz-tooltip
                    nzTooltipTitle="This action could not be revoked!"
                    [nzTooltipOrigin]="origin.elementRef">
                    Notice
                </a>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Template</h2>

                <a
                    nz-tooltip
                    [nzTooltipTitle]="titleTemplate"
                    [nzTooltipTitleContext]="{ $implicit: 'Icon' }">
                    This Tooltip has an Icon
                </a>

                <ng-template
                    #titleTemplate
                    let-thing>
                    <nz-icon nzType="file"></nz-icon>
                    <span>Tooltip With {{ thing }}</span>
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
            .anticon {
                margin-right: 8px;
                margin-left: 8px;
            }
        `,
    ],
})
export class NzTooltipDemoComponent {
    presetColorList = presetColors;
    customColorList = ['#f50', '#2db7f5', '#87d068', '#108ee9'];
}
