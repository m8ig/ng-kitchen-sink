import { Component } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCollapseModule } from 'ng-zorro-antd/collapse';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzGridModule } from 'ng-zorro-antd/grid';

type Size = 'small' | 'middle' | 'large';

interface PanelData {
    name: string;
    active?: boolean;
    disabled?: boolean;
    arrow?: boolean;
    childPanel?: PanelData[];
}

@Component({
    selector: 'nz-demo-collapse-examples',
    imports: [NzButtonModule, NzCollapseModule, NzFlexModule, NzGridModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-collapse>
                    @for (panel of basicPanels; track panel) {
                        <nz-collapse-panel
                            [nzHeader]="panel.name"
                            [nzActive]="panel.active"
                            [nzDisabled]="panel.disabled">
                            <p class="content">
                                A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can
                                be found as a welcome guest in many households across the world.
                            </p>
                        </nz-collapse-panel>
                    }
                </nz-collapse>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Accordion</h2>

                <nz-collapse nzAccordion>
                    @for (panel of accordionPanels; track panel) {
                        <nz-collapse-panel
                            [nzHeader]="panel.name"
                            [nzActive]="panel.active">
                            <p class="content">{{ panel.name }} content</p>
                        </nz-collapse-panel>
                    }
                </nz-collapse>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Borderless</h2>

                <nz-collapse [nzBordered]="false">
                    @for (panel of borderlessPanels; track panel) {
                        <nz-collapse-panel
                            [nzHeader]="panel.name"
                            [nzActive]="panel.active">
                            <p class="content">{{ panel.name }} content</p>
                        </nz-collapse-panel>
                    }
                </nz-collapse>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Collapsible</h2>

                <nz-collapse>
                    <nz-collapse-panel
                        nzHeader="This panel can be collapsed"
                        [nzActive]="collapsible.active"
                        (nzActiveChange)="collapsible.active = $event"
                        (nzExpandedChange)="onExpand($event)">
                        <p class="content">
                            A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be
                            found as a welcome guest in many households across the world.
                        </p>

                        <button
                            nz-button
                            nzType="link"
                            (click)="toggleDisabled()">
                            Toggle disabled
                        </button>
                    </nz-collapse-panel>

                    <nz-collapse-panel
                        nzHeader="This panel is disabled"
                        [nzActive]="collapsible.activeDisabled"
                        [nzDisabled]="collapsible.disabled">
                        <p class="content">
                            A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be
                            found as a welcome guest in many households across the world.
                        </p>
                    </nz-collapse-panel>
                </nz-collapse>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom</h2>

                <nz-collapse>
                    @for (panel of customPanels; track panel) {
                        <nz-collapse-panel
                            [nzHeader]="panel.name"
                            [nzActive]="panel.active">
                            <p class="content">{{ panel.name }} content</p>
                        </nz-collapse-panel>
                    }
                </nz-collapse>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Extra Panel</h2>

                <nz-collapse>
                    @for (panel of extraPanels; track panel) {
                        <nz-collapse-panel
                            [nzHeader]="panel.name"
                            [nzActive]="panel.active"
                            [nzExpandedIcon]="extraTemplate">
                            <p class="content">{{ panel.name }} content</p>
                        </nz-collapse-panel>
                    }
                </nz-collapse>

                <ng-template #extraTemplate>
                    <button
                        nz-button
                        nzType="link">
                        Extra
                    </button>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Ghost</h2>

                <nz-collapse nzGhost>
                    @for (panel of ghostPanels; track panel) {
                        <nz-collapse-panel
                            [nzHeader]="panel.name"
                            [nzActive]="panel.active">
                            <p class="content">{{ panel.name }} content</p>
                        </nz-collapse-panel>
                    }
                </nz-collapse>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Nested</h2>

                <nz-collapse>
                    @for (panel of mixPanels; track panel) {
                        <nz-collapse-panel
                            [nzHeader]="panel.name"
                            [nzActive]="panel.active"
                            [nzDisabled]="panel.disabled">
                            @if (panel.childPanel?.length) {
                                <nz-collapse nzAccordion>
                                    @for (child of panel.childPanel; track child) {
                                        <nz-collapse-panel
                                            [nzHeader]="child.name"
                                            [nzActive]="child.active">
                                            <p class="content">
                                                A dog is a type of domesticated animal. Known for its loyalty and
                                                faithfulness, it can be found as a welcome guest in many households
                                                across the world.
                                            </p>
                                        </nz-collapse-panel>
                                    }
                                </nz-collapse>
                            }
                        </nz-collapse-panel>
                    }
                </nz-collapse>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>No Arrow</h2>

                <nz-collapse>
                    @for (panel of noArrowPanels; track panel) {
                        <nz-collapse-panel
                            [nzHeader]="panel.name"
                            [nzActive]="panel.active"
                            [nzShowArrow]="panel.arrow">
                            <p class="content">
                                A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can
                                be found as a welcome guest in many households across the world.
                            </p>
                        </nz-collapse-panel>
                    }
                </nz-collapse>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Sizes</h2>

                <div
                    nz-flex
                    nzWrap="wrap"
                    nzVertical
                    [nzGap]="8">
                    <nz-collapse>
                        <nz-collapse-panel
                            nzHeader="This is the default panel size"
                            nzActive>
                            <p class="content">
                                A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can
                                be found as a welcome guest in many households across the world.
                            </p>
                        </nz-collapse-panel>
                    </nz-collapse>

                    @for (panel of sizePanels; track panel) {
                        <nz-collapse [nzSize]="panel.size">
                            <nz-collapse-panel
                                [nzHeader]="panel.name"
                                [nzActive]="panel.active">
                                <p class="content">
                                    A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it
                                    can be found as a welcome guest in many households across the world.
                                </p>
                            </nz-collapse-panel>
                        </nz-collapse>
                    }
                </div>
            </div>
        </div>
    `,
    styles: [
        `
            .content {
                margin: 0;
            }
        `,
    ],
})
export class NzCollapseDemoComponent {
    basicPanels: PanelData[] = [
        { active: true, name: 'This is panel header 1' },
        { active: false, name: 'This is panel header 2' },
        { active: false, disabled: true, name: 'This is panel header 3' },
    ];

    accordionPanels: PanelData[] = [
        { active: true, name: 'This is panel header 1' },
        { active: false, name: 'This is panel header 2' },
        { active: false, name: 'This is panel header 3' },
    ];

    borderlessPanels: PanelData[] = [
        { active: true, name: 'This is panel header 1' },
        { active: false, name: 'This is panel header 2' },
        { active: false, name: 'This is panel header 3' },
    ];

    customPanels: PanelData[] = [
        { active: true, name: 'This is panel header 1' },
        { active: false, name: 'This is panel header 2' },
        { active: false, name: 'This is panel header 3' },
    ];

    extraPanels: PanelData[] = [
        { active: true, name: 'This is panel header 1' },
        { active: false, name: 'This is panel header 2' },
        { active: false, name: 'This is panel header 3' },
    ];

    ghostPanels: PanelData[] = [
        { active: true, name: 'This is panel header 1' },
        { active: false, name: 'This is panel header 2' },
        { active: false, name: 'This is panel header 3' },
    ];

    mixPanels: PanelData[] = [
        {
            active: true,
            name: 'This is panel header 1',
            childPanel: [
                { active: true, name: 'This is panel header 1-1' },
                { active: false, name: 'This is panel header 1-2' },
            ],
        },
        { active: false, disabled: true, name: 'This is panel header 2' },
        { active: false, name: 'This is panel header 3' },
    ];

    noArrowPanels: PanelData[] = [
        { active: true, name: 'This is panel header 1', arrow: true },
        { active: false, name: 'This is panel header 2', arrow: false },
    ];

    sizePanels: Array<{ name: string; active: boolean; size: Size }> = [
        { active: true, name: 'This is the small panel size', size: 'small' },
        { active: true, name: 'This is the large panel size', size: 'large' },
    ];

    collapsible = {
        active: true,
        activeDisabled: false,
        disabled: true,
    };

    onExpand(expanded: Event): void {
        console.log('Panel expanded:', expanded);
    }

    toggleDisabled(): void {
        this.collapsible.disabled = !this.collapsible.disabled;
    }
}
