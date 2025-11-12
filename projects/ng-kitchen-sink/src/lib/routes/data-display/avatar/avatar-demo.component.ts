import { Component, computed, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzTooltipModule } from 'ng-zorro-antd/tooltip';

const USER_LIST = ['Lucy', 'U', 'Tom', 'Edward'];
const COLOR_LIST = ['#f56a00', '#7265e6', '#ffbf00', '#00a2ae'];

// Combined avatar demos pulled from the upstream ng-zorro project templates.

@Component({
    selector: 'nz-demo-avatar-examples',
    imports: [
        FormsModule,
        NzAvatarModule,
        NzBadgeModule,
        NzButtonModule,
        NzDividerModule,
        NzGridModule,
        NzIconModule,
        NzInputNumberModule,
        NzTooltipModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <div class="avatar-row">
                    <nz-avatar
                        [nzSize]="64"
                        nzIcon="user"></nz-avatar>

                    <nz-avatar
                        nzSize="large"
                        nzIcon="user"></nz-avatar>

                    <nz-avatar nzIcon="user"></nz-avatar>

                    <nz-avatar
                        nzSize="small"
                        nzIcon="user"></nz-avatar>
                </div>

                <div class="avatar-row">
                    <nz-avatar
                        nzShape="square"
                        [nzSize]="64"
                        nzIcon="user"></nz-avatar>

                    <nz-avatar
                        nzShape="square"
                        nzSize="large"
                        nzIcon="user"></nz-avatar>

                    <nz-avatar
                        nzShape="square"
                        nzIcon="user"></nz-avatar>

                    <nz-avatar
                        nzShape="square"
                        nzSize="small"
                        nzIcon="user"></nz-avatar>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Types</h2>

                <div class="avatar-row">
                    <nz-avatar nzIcon="user"></nz-avatar>

                    <nz-avatar nzText="U"></nz-avatar>

                    <nz-avatar nzText="USER"></nz-avatar>

                    <nz-avatar
                        nzIcon="user"
                        nzSrc="//zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"></nz-avatar>

                    <nz-avatar
                        nzText="U"
                        style="color:#f56a00; background-color:#fde3cf;"></nz-avatar>

                    <nz-avatar
                        nzIcon="user"
                        style="background-color:#87d068;"></nz-avatar>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Badge</h2>

                <div class="avatar-row">
                    <nz-badge [nzCount]="5">
                        <nz-avatar
                            nzIcon="user"
                            nzShape="square"></nz-avatar>
                    </nz-badge>

                    <nz-badge nzDot>
                        <nz-avatar
                            nzIcon="user"
                            nzShape="square"></nz-avatar>
                    </nz-badge>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Group</h2>

                <nz-avatar-group>
                    <nz-avatar
                        nzIcon="user"
                        nzSrc="//zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"></nz-avatar>

                    <nz-avatar
                        style="background-color: #f56a00"
                        nzText="U"></nz-avatar>

                    <nz-avatar
                        style="background-color: #87d068"
                        nz-tooltip
                        nzTooltipTitle="NG-ZORRO User"
                        nzIcon="user"></nz-avatar>

                    <nz-avatar
                        style="background-color: #1890ff"
                        nzText="NG"></nz-avatar>

                    <nz-avatar [nzSize]="32">
                        <nz-icon
                            nzType="ant-design"
                            nzTheme="outline"></nz-icon>
                    </nz-avatar>
                </nz-avatar-group>

                <nz-divider></nz-divider>

                <nz-avatar-group>
                    <nz-avatar
                        nzIcon="user"
                        nzSrc="//zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"></nz-avatar>

                    <nz-avatar
                        style="background-color: #f56a00"
                        nzText="U"></nz-avatar>

                    <nz-avatar
                        style="background-color: #fde3cf; color: #f56a00"
                        nzText="+2"></nz-avatar>
                </nz-avatar-group>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Dynamic Text</h2>

                <div class="dynamic-controls">
                    <label>Gap:</label>

                    <nz-input-number
                        [nzMin]="0"
                        [nzMax]="16"
                        [nzStep]="1"
                        [(ngModel)]="gap"></nz-input-number>

                    <button
                        nz-button
                        (click)="change()">
                        Change Text
                    </button>
                </div>

                <nz-avatar
                    [nzGap]="gap()"
                    [nzText]="text()"
                    nzSize="large"
                    [style.background-color]="color()"></nz-avatar>
            </div>
        </div>
    `,
    styles: [
        `
            .avatar-row {
                display: flex;
                flex-wrap: wrap;
                gap: 16px;
                margin-bottom: 16px;
            }
            .dynamic-controls {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 16px;
            }
        `,
    ],
})
export class NzAvatarDemoComponent {
    private readonly index = signal(3);
    readonly text = computed(() => USER_LIST[this.index()]);
    readonly color = computed(() => COLOR_LIST[this.index()]);
    readonly gap = model(4);

    change(): void {
        this.index.update((idx) => (idx + 1) % USER_LIST.length);
    }
}
