import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzGridModule } from 'ng-zorro-antd/grid';

@Component({
    selector: 'nz-demo-flex-examples',
    imports: [CommonModule, NzButtonModule, NzCardModule, NzFlexModule, NzGridModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzSpan="12">
                <h2>Horizontal Flex</h2>

                <nz-flex class="demo-flex">
                    <div
                        nzFlex="1 1 200px"
                        class="box">
                        flex: 1 1 200px
                    </div>

                    <div
                        nzFlex="0 1 300px"
                        class="box">
                        flex: 0 1 300px
                    </div>

                    <div
                        nzFlex="0 0 200px"
                        class="box">
                        flex: 0 0 200px
                    </div>
                </nz-flex>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Vertical Flex</h2>

                <nz-flex
                    nzVertical
                    class="demo-flex vertical">
                    <div
                        nzFlex="1 1 100px"
                        class="box">
                        flex: 1 1 100px
                    </div>

                    <div
                        nzFlex="0 1 100px"
                        class="box">
                        flex: 0 1 100px
                    </div>

                    <div
                        nzFlex="0 0 100px"
                        class="box">
                        flex: 0 0 100px
                    </div>
                </nz-flex>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Justify</h2>

                <nz-card
                    *ngFor="let justify of justifies"
                    [nzTitle]="justify">
                    <nz-flex
                        [nzJustify]="justify"
                        nzGap="small">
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
                    </nz-flex>
                </nz-card>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Align</h2>

                <nz-card
                    *ngFor="let align of aligns"
                    [nzTitle]="align">
                    <nz-flex
                        [nzAlign]="align"
                        class="align-demo">
                        <div
                            class="block"
                            style="height: 50px;">
                            {{ align }}
                        </div>

                        <div
                            class="block"
                            style="height: 80px;">
                            {{ align }}
                        </div>

                        <div
                            class="block"
                            style="height: 30px;">
                            {{ align }}
                        </div>
                    </nz-flex>
                </nz-card>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Wrap</h2>

                <nz-flex
                    nzWrap="wrap"
                    nzGap="small">
                    <div
                        class="pill"
                        *ngFor="let item of wrapItems">
                        {{ item }}
                    </div>
                </nz-flex>
            </div>
        </div>
    `,
    styles: [
        `
            .demo-flex {
                border: 1px dashed #d9d9d9;
                padding: 16px;
            }
            .demo-flex.vertical {
                height: 240px;
            }
            .box {
                background: #e6f7ff;
                border: 1px solid #91d5ff;
                margin: 4px;
                padding: 12px;
            }
            .align-demo {
                height: 140px;
                border: 1px dashed #d9d9d9;
                padding: 12px;
            }
            .block {
                flex: 0 0 80px;
                background: #ffd666;
                margin-right: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .pill {
                background: #1890ff;
                color: #fff;
                border-radius: 16px;
                padding: 4px 12px;
            }
        `,
    ],
})
export class NzFlexDemoComponent {
    justifies: NzFlexJustify[] = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around'];
    aligns: NzFlexAlign[] = ['flex-start', 'center', 'flex-end'];
    wrapItems = Array.from({ length: 8 }, (_, idx) => `Item ${idx + 1}`);
}

type NzFlexJustify = 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
type NzFlexAlign = 'flex-start' | 'center' | 'flex-end';
