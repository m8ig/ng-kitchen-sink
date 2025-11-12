import { Component } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSpaceModule } from 'ng-zorro-antd/space';

@Component({
    selector: 'nz-demo-space-examples',
    imports: [NzButtonModule, NzCardModule, NzGridModule, NzIconModule, NzSpaceModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzSpan="12">
                <h2>Basic</h2>

                <nz-space>
                    <button
                        nz-button
                        nzType="primary">
                        Primary
                    </button>

                    <button nz-button>Default</button>

                    <button
                        nz-button
                        nzType="dashed">
                        Dashed
                    </button>

                    <button
                        nz-button
                        nzType="link">
                        Link
                    </button>
                </nz-space>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Size</h2>

                <nz-card
                    nzTitle="Small"
                    class="space-card">
                    <nz-space nzSize="small">
                        <button
                            nz-button
                            nzType="primary">
                            Primary
                        </button>

                        <button nz-button>Default</button>

                        <button
                            nz-button
                            nzType="dashed">
                            Dashed
                        </button>
                    </nz-space>
                </nz-card>

                <nz-card
                    nzTitle="Large"
                    class="space-card">
                    <nz-space nzSize="large">
                        <button
                            nz-button
                            nzType="primary">
                            Primary
                        </button>

                        <button nz-button>Default</button>

                        <button
                            nz-button
                            nzType="dashed">
                            Dashed
                        </button>
                    </nz-space>
                </nz-card>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Vertical</h2>

                <nz-space
                    nzDirection="vertical"
                    nzSize="middle">
                    <button
                        nz-button
                        nzType="primary">
                        Primary
                    </button>

                    <button nz-button>Default</button>

                    <button
                        nz-button
                        nzType="dashed">
                        Dashed
                    </button>
                </nz-space>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Align</h2>

                <nz-space
                    nzAlign="start"
                    class="space-box">
                    <button
                        nz-button
                        nzType="primary">
                        Primary
                    </button>

                    <div class="block">Block</div>
                </nz-space>

                <nz-space
                    nzAlign="center"
                    class="space-box">
                    <button
                        nz-button
                        nzType="primary">
                        Primary
                    </button>

                    <div class="block">Block</div>
                </nz-space>

                <nz-space
                    nzAlign="end"
                    class="space-box">
                    <button
                        nz-button
                        nzType="primary">
                        Primary
                    </button>

                    <div class="block">Block</div>
                </nz-space>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Wrap</h2>

                <nz-space nzWrap="wrap">
                    <button
                        nz-button
                        nzType="primary">
                        Primary
                    </button>

                    <button nz-button>Default</button>

                    <button
                        nz-button
                        nzType="dashed">
                        Dashed
                    </button>

                    <button
                        nz-button
                        nzType="link">
                        Link
                    </button>

                    <button
                        nz-button
                        nzType="primary">
                        Primary
                    </button>

                    <button nz-button>Default</button>
                </nz-space>
            </div>
        </div>
    `,
    styles: [
        `
            .space-card {
                margin-bottom: 16px;
            }
            .space-box {
                width: 100%;
                border: 1px dashed #d9d9d9;
                padding: 12px;
                margin-bottom: 12px;
            }
            .block {
                background: #1890ff;
                color: #fff;
                padding: 8px 16px;
            }
        `,
    ],
})
export class NzSpaceDemoComponent {}
