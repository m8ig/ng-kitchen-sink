import { Component } from '@angular/core';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSkeletonModule } from 'ng-zorro-antd/skeleton';
import { NzTabsModule } from 'ng-zorro-antd/tabs';

@Component({
    selector: 'nz-demo-card-examples',
    imports: [NzAvatarModule, NzButtonModule, NzCardModule, NzGridModule, NzIconModule, NzSkeletonModule, NzTabsModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-card
                    style="width:300px;"
                    nzTitle="Card title"
                    [nzExtra]="basicExtra">
                    <p>Card content</p>
                    <p>Card content</p>
                    <p>Card content</p>
                </nz-card>

                <ng-template #basicExtra>
                    <a>More</a>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Simple</h2>

                <nz-card style="width:300px;">
                    <p>Card content</p>
                    <p>Card content</p>
                    <p>Card content</p>
                </nz-card>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Borderless</h2>

                <div style="background: #ececec; padding: 30px;">
                    <nz-card
                        style="width:300px;"
                        [nzBordered]="false"
                        nzTitle="Card title"
                        [nzExtra]="borderExtra">
                        <p>Card content</p>
                        <p>Card content</p>
                        <p>Card content</p>
                    </nz-card>
                </div>

                <ng-template #borderExtra>
                    <a>More</a>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Hoverable / Flexible Content</h2>

                <nz-card
                    nzHoverable
                    style="width:240px"
                    [nzCover]="coverTemplate">
                    <nz-card-meta
                        nzTitle="Europe Street beat"
                        nzDescription="www.instagram.com"></nz-card-meta>
                </nz-card>

                <ng-template #coverTemplate>
                    <img
                        alt="example"
                        src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Inner Cards</h2>

                <nz-card nzTitle="Card title">
                    <nz-card
                        nzType="inner"
                        nzTitle="Inner card title">
                        Inner Card content
                    </nz-card>

                    <nz-card
                        nzType="inner"
                        nzTitle="Inner card title">
                        Inner Card content
                    </nz-card>
                </nz-card>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Grid Cards</h2>

                <nz-card nzTitle="Card Title">
                    <div nz-card-grid>Content</div>
                    <div nz-card-grid>Content</div>
                    <div nz-card-grid>Content</div>
                    <div nz-card-grid>Content</div>
                    <div nz-card-grid>Content</div>
                    <div nz-card-grid>Content</div>
                    <div nz-card-grid>Content</div>
                </nz-card>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>In Column</h2>

                <div style="background: #ECECEC; padding:30px;">
                    <div
                        nz-row
                        [nzGutter]="8">
                        <div
                            nz-col
                            [nzSpan]="8">
                            <nz-card nzTitle="Card title">
                                <p>Card content</p>
                            </nz-card>
                        </div>

                        <div
                            nz-col
                            [nzSpan]="8">
                            <nz-card nzTitle="Card title">
                                <p>Card content</p>
                            </nz-card>
                        </div>

                        <div
                            nz-col
                            [nzSpan]="8">
                            <nz-card nzTitle="Card title">
                                <p>Card content</p>
                            </nz-card>
                        </div>
                    </div>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Loading</h2>

                <nz-card
                    style="width: 300px;"
                    [nzActions]="[loadingSetting, loadingEdit, loadingEllipsis]">
                    <nz-skeleton
                        [nzLoading]="loading"
                        [nzAvatar]="{ size: 'large' }"
                        [nzActive]="false"
                        [nzParagraph]="{ rows: 4 }">
                        <nz-card-meta
                            [nzAvatar]="loadingAvatar"
                            nzTitle="Card title"
                            nzDescription="This is the description"></nz-card-meta>
                    </nz-skeleton>
                </nz-card>

                <ng-template #loadingAvatar>
                    <nz-avatar nzSrc="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"></nz-avatar>
                </ng-template>

                <ng-template #loadingSetting>
                    <nz-icon nzType="setting"></nz-icon>
                </ng-template>

                <ng-template #loadingEdit>
                    <nz-icon nzType="edit"></nz-icon>
                </ng-template>

                <ng-template #loadingEllipsis>
                    <nz-icon nzType="ellipsis"></nz-icon>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Meta</h2>

                <nz-card
                    style="width:300px;"
                    [nzCover]="metaCover"
                    [nzActions]="[metaSetting, metaEdit, metaEllipsis]">
                    <nz-card-meta
                        nzTitle="Card title"
                        nzDescription="This is the description"
                        [nzAvatar]="metaAvatar"></nz-card-meta>
                </nz-card>

                <ng-template #metaCover>
                    <img
                        alt="example"
                        src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png" />
                </ng-template>

                <ng-template #metaAvatar>
                    <nz-avatar nzSrc="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"></nz-avatar>
                </ng-template>

                <ng-template #metaSetting>
                    <nz-icon nzType="setting"></nz-icon>
                </ng-template>

                <ng-template #metaEdit>
                    <nz-icon nzType="edit"></nz-icon>
                </ng-template>

                <ng-template #metaEllipsis>
                    <nz-icon nzType="ellipsis"></nz-icon>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Tabs</h2>

                <nz-card
                    style="width: 100%;"
                    nzTitle="Card title"
                    [nzExtra]="tabsExtra">
                    <nz-card-tab>
                        <nz-tabs
                            nzSize="large"
                            [(nzSelectedIndex)]="tabIndex1">
                            <nz-tab nzTitle="tab1"></nz-tab>
                            <nz-tab nzTitle="tab2"></nz-tab>
                        </nz-tabs>
                    </nz-card-tab>
                    content{{ tabIndex1 }}
                </nz-card>

                <ng-template #tabsExtra>
                    <a>More</a>
                </ng-template>

                <br />

                <nz-card style="width: 100%;">
                    <nz-card-tab>
                        <nz-tabs
                            nzSize="large"
                            [(nzSelectedIndex)]="tabIndex2">
                            <nz-tab nzTitle="article"></nz-tab>
                            <nz-tab nzTitle="app"></nz-tab>
                            <nz-tab nzTitle="project"></nz-tab>
                        </nz-tabs>
                    </nz-card-tab>
                    content{{ tabIndex2 }}
                </nz-card>
            </div>
        </div>
    `,
    styles: [
        `
            p {
                margin: 0;
            }
            [nz-card-grid] {
                width: 25%;
                text-align: center;
            }
        `,
    ],
})
export class NzCardDemoComponent {
    loading = true;
    tabIndex1 = 0;
    tabIndex2 = 0;
}
