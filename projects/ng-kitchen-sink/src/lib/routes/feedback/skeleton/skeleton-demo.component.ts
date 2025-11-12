import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzListModule } from 'ng-zorro-antd/list';
import {
    NzSkeletonAvatarShape,
    NzSkeletonButtonShape,
    NzSkeletonInputSize,
    NzSkeletonModule,
} from 'ng-zorro-antd/skeleton';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzSpaceModule } from 'ng-zorro-antd/space';
import { NzSwitchModule } from 'ng-zorro-antd/switch';

@Component({
    selector: 'nz-demo-skeleton-examples',
    imports: [
        FormsModule,
        NzButtonModule,
        NzDividerModule,
        NzGridModule,
        NzIconModule,
        NzListModule,
        NzSkeletonModule,
        NzRadioModule,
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

                <nz-skeleton></nz-skeleton>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Active</h2>

                <nz-skeleton [nzActive]="true"></nz-skeleton>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Complex</h2>

                <nz-skeleton
                    [nzAvatar]="true"
                    [nzParagraph]="{ rows: 4 }"></nz-skeleton>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Children</h2>

                <div class="article">
                    <nz-skeleton [nzLoading]="childrenLoading">
                        <h4>Ant Design, a design language</h4>

                        <p>
                            We supply a series of design principles, practical patterns and high quality design
                            resources (Sketch and Axure), to help people create their product prototypes beautifully and
                            efficiently.
                        </p>
                    </nz-skeleton>

                    <button
                        nz-button
                        (click)="showSkeleton()"
                        [disabled]="childrenLoading">
                        Show Skeleton
                    </button>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Element</h2>

                <nz-space nzSize="middle">
                    <nz-skeleton-element
                        *nzSpaceItem
                        nzType="button"
                        [nzActive]="elementActive"
                        [nzSize]="elementSize"
                        [nzShape]="buttonShape"></nz-skeleton-element>

                    <nz-skeleton-element
                        *nzSpaceItem
                        nzType="avatar"
                        [nzActive]="elementActive"
                        [nzSize]="elementSize"
                        [nzShape]="avatarShape"></nz-skeleton-element>

                    <nz-skeleton-element
                        *nzSpaceItem
                        nzType="input"
                        [nzActive]="elementActive"
                        [nzSize]="elementSize"
                        style="width: 200px"></nz-skeleton-element>
                </nz-space>

                <br />
                <br />

                <nz-skeleton-element
                    nzType="image"
                    [nzActive]="elementActive"></nz-skeleton-element>
                <nz-divider></nz-divider>

                <div
                    nz-row
                    nzAlign="middle"
                    [nzGutter]="8">
                    <div
                        nz-col
                        nzSpan="10">
                        Size:
                        <nz-radio-group [(ngModel)]="elementSize">
                            <label
                                nz-radio-button
                                nzValue="default">
                                Default
                            </label>

                            <label
                                nz-radio-button
                                nzValue="large">
                                Large
                            </label>

                            <label
                                nz-radio-button
                                nzValue="small">
                                Small
                            </label>
                        </nz-radio-group>
                    </div>

                    <div
                        nz-col
                        nzSpan="5">
                        Active:
                        <nz-switch [(ngModel)]="elementActive"></nz-switch>
                    </div>
                </div>

                <br />
                <br />

                <div
                    nz-row
                    nzAlign="middle"
                    [nzGutter]="8">
                    <div
                        nz-col
                        nzSpan="10">
                        Button Shape:
                        <nz-radio-group [(ngModel)]="buttonShape">
                            <label
                                nz-radio-button
                                nzValue="default">
                                Default
                            </label>

                            <label
                                nz-radio-button
                                nzValue="square">
                                Square
                            </label>

                            <label
                                nz-radio-button
                                nzValue="circle">
                                Circle
                            </label>

                            <label
                                nz-radio-button
                                nzValue="round">
                                Round
                            </label>
                        </nz-radio-group>
                    </div>

                    <div
                        nz-col
                        nzSpan="10">
                        Avatar Shape:
                        <nz-radio-group [(ngModel)]="avatarShape">
                            <label
                                nz-radio-button
                                nzValue="circle">
                                Circle
                            </label>

                            <label
                                nz-radio-button
                                nzValue="square">
                                Square
                            </label>
                        </nz-radio-group>
                    </div>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>List</h2>

                <nz-switch [(ngModel)]="listLoading"></nz-switch>

                <nz-list
                    [nzDataSource]="listData"
                    [nzRenderItem]="item"
                    nzItemLayout="vertical">
                    <ng-template
                        #item
                        let-item>
                        <nz-list-item
                            [nzContent]="listLoading ? ' ' : item.content"
                            [nzActions]="listLoading ? [] : [starAction, likeAction, msgAction]"
                            [nzExtra]="listLoading ? null : extra">
                            <nz-skeleton
                                [nzLoading]="listLoading"
                                [nzActive]="true"
                                [nzAvatar]="true">
                                <ng-template #starAction>
                                    <nz-icon
                                        nzType="star-o"
                                        style="margin-right: 8px;" />
                                    156
                                </ng-template>

                                <ng-template #likeAction>
                                    <nz-icon
                                        nzType="like-o"
                                        style="margin-right: 8px;" />
                                    156
                                </ng-template>

                                <ng-template #msgAction>
                                    <nz-icon
                                        nzType="message"
                                        style="margin-right: 8px;" />
                                    2
                                </ng-template>

                                <nz-list-item-meta
                                    [nzAvatar]="item.avatar"
                                    [nzTitle]="nzTitle"
                                    [nzDescription]="item.description">
                                    <ng-template #nzTitle>
                                        <a [href]="item.href">{{ item.title }}</a>
                                    </ng-template>
                                </nz-list-item-meta>

                                <ng-template #extra>
                                    <img
                                        width="272"
                                        alt="logo"
                                        src="https://gw.alipayobjects.com/zos/rmsportal/mqaQswcyDLcXyDKnZfES.png" />
                                </ng-template>
                            </nz-skeleton>
                        </nz-list-item>
                    </ng-template>
                </nz-list>
            </div>
        </div>
    `,
    styles: [
        `
            .article h4 {
                margin-bottom: 16px;
            }
            .article button {
                margin-top: 16px;
            }
        `,
    ],
})
export class NzSkeletonDemoComponent {
    childrenLoading = false;

    elementActive = false;
    buttonShape: NzSkeletonButtonShape = 'default';
    avatarShape: NzSkeletonAvatarShape = 'circle';
    elementSize: NzSkeletonInputSize = 'default';

    listLoading = true;
    listData = new Array(3).fill({}).map((_item, index) => ({
        href: 'https://ng.ant.design',
        title: `ant design part ${index}`,
        avatar: 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png',
        description: 'Ant Design, a design language for background applications, is refined by Ant UED Team.',
        content:
            'We supply a series of design principles, practical patterns and high quality design resources ' +
            '(Sketch and Axure), to help people create their product prototypes beautifully and efficiently.',
    }));

    showSkeleton(): void {
        this.childrenLoading = true;
        setTimeout(() => {
            this.childrenLoading = false;
        }, 3000);
    }
}
