import { Component } from '@angular/core';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzSplitterModule } from 'ng-zorro-antd/splitter';

@Component({
    selector: 'nz-demo-splitter-examples',
    imports: [NzGridModule, NzSplitterModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzSpan="12">
                <h2>Horizontal</h2>

                <nz-splitter
                    nzDirection="horizontal"
                    style="height: 260px;">
                    <div
                        nz-split-pane
                        nzSize="30%">
                        <div class="pane">Left Pane</div>
                    </div>

                    <div
                        nz-split-pane
                        nzSize="70%">
                        <div class="pane alt">Right Pane</div>
                    </div>
                </nz-splitter>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Vertical</h2>

                <nz-splitter
                    nzDirection="vertical"
                    style="height: 260px;">
                    <div
                        nz-split-pane
                        nzSize="50%">
                        <div class="pane">Top Pane</div>
                    </div>

                    <div
                        nz-split-pane
                        nzSize="50%">
                        <div class="pane alt">Bottom Pane</div>
                    </div>
                </nz-splitter>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Multiple Panes</h2>
                <nz-splitter
                    nzDirection="horizontal"
                    style="height: 260px;">
                    <div
                        nz-split-pane
                        nzSize="25%">
                        <div class="pane">Pane 1</div>
                    </div>

                    <div
                        nz-split-pane
                        nzSize="25%">
                        <div class="pane alt">Pane 2</div>
                    </div>

                    <div
                        nz-split-pane
                        nzSize="25%">
                        <div class="pane">Pane 3</div>
                    </div>

                    <div
                        nz-split-pane
                        nzSize="25%">
                        <div class="pane alt">Pane 4</div>
                    </div>
                </nz-splitter>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Nested</h2>

                <nz-splitter
                    nzDirection="horizontal"
                    style="height: 260px;">
                    <div
                        nz-split-pane
                        nzSize="50%">
                        <nz-splitter
                            nzDirection="vertical"
                            style="height: 100%;">
                            <div
                                nz-split-pane
                                nzSize="50%">
                                <div class="pane">Top Left</div>
                            </div>

                            <div
                                nz-split-pane
                                nzSize="50%">
                                <div class="pane alt">Bottom Left</div>
                            </div>
                        </nz-splitter>
                    </div>

                    <div
                        nz-split-pane
                        nzSize="50%">
                        <nz-splitter
                            nzDirection="vertical"
                            style="height: 100%;">
                            <div
                                nz-split-pane
                                nzSize="50%">
                                <div class="pane">Top Right</div>
                            </div>

                            <div
                                nz-split-pane
                                nzSize="50%">
                                <div class="pane alt">Bottom Right</div>
                            </div>
                        </nz-splitter>
                    </div>
                </nz-splitter>
            </div>
        </div>
    `,
    styles: [
        `
            .pane {
                height: 100%;
                padding: 16px;
                background: #f0f2f5;
                text-align: center;
            }
            .pane.alt {
                background: #e6f7ff;
            }
        `,
    ],
})
export class NzSplitterDemoComponent {}
