import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule, NzButtonSize } from 'ng-zorro-antd/button';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzSpaceModule } from 'ng-zorro-antd/space';

@Component({
    selector: 'nz-demo-button-examples',
    imports: [FormsModule, NzButtonModule, NzDropDownModule, NzGridModule, NzIconModule, NzRadioModule, NzSpaceModule],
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
                    nzType="primary">
                    Primary Button
                </button>

                <button
                    nz-button
                    nzType="default">
                    Default Button
                </button>

                <button
                    nz-button
                    nzType="dashed">
                    Dashed Button
                </button>

                <button
                    nz-button
                    nzType="text">
                    Text Button
                </button>

                <a
                    nz-button
                    nzType="link">
                    Link Button
                </a>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Danger</h2>

                <button
                    nz-button
                    nzType="primary"
                    nzDanger>
                    Primary
                </button>

                <button
                    nz-button
                    nzType="default"
                    nzDanger>
                    Default
                </button>

                <button
                    nz-button
                    nzType="dashed"
                    nzDanger>
                    Dashed
                </button>

                <button
                    nz-button
                    nzType="text"
                    nzDanger>
                    Text
                </button>

                <a
                    nz-button
                    nzType="link"
                    nzDanger>
                    Link
                </a>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Ghost</h2>

                <div class="ghost-background">
                    <button
                        nz-button
                        nzType="primary"
                        nzGhost>
                        Primary
                    </button>

                    <button
                        nz-button
                        nzType="default"
                        nzGhost>
                        Default
                    </button>

                    <button
                        nz-button
                        nzType="dashed"
                        nzGhost>
                        Dashed
                    </button>

                    <a
                        nz-button
                        nzType="link"
                        nzGhost>
                        Link
                    </a>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Disabled</h2>

                <button
                    nz-button
                    nzType="primary">
                    Primary
                </button>

                <button
                    nz-button
                    nzType="primary"
                    disabled>
                    Primary(disabled)
                </button>

                <br />

                <button
                    nz-button
                    nzType="default">
                    Default
                </button>

                <button
                    nz-button
                    nzType="default"
                    disabled>
                    Default(disabled)
                </button>

                <br />

                <button
                    nz-button
                    nzType="dashed">
                    Dashed
                </button>

                <button
                    nz-button
                    nzType="dashed"
                    disabled>
                    Dashed(disabled)
                </button>

                <br />

                <a
                    nz-button
                    nzType="text">
                    Text
                </a>

                <a
                    nz-button
                    nzType="text"
                    disabled>
                    Text(disabled)
                </a>

                <br />

                <a
                    nz-button
                    nzType="link">
                    Link
                </a>

                <a
                    nz-button
                    nzType="link"
                    disabled>
                    Link(disabled)
                </a>

                <br />

                <a
                    nz-button
                    nzType="text"
                    nzDanger>
                    Danger Text
                </a>

                <a
                    nz-button
                    nzType="text"
                    disabled
                    nzDanger>
                    Danger Text(disabled)
                </a>

                <br />

                <a
                    nz-button
                    nzType="link"
                    nzDanger>
                    Danger Link
                </a>

                <a
                    nz-button
                    nzType="link"
                    disabled
                    nzDanger>
                    Danger Link(disabled)
                </a>

                <br />

                <button
                    nz-button
                    nzType="default"
                    nzDanger>
                    Danger Default
                </button>

                <button
                    nz-button
                    nzType="default"
                    disabled
                    nzDanger>
                    Danger Default(disabled)
                </button>

                <div class="ghost-background">
                    <button
                        nz-button
                        nzGhost>
                        Ghost
                    </button>

                    <button
                        nz-button
                        nzGhost
                        disabled>
                        Ghost(disabled)
                    </button>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Loading</h2>

                <button
                    nz-button
                    nzType="primary"
                    nzLoading>
                    <nz-icon nzType="poweroff" />
                    Loading
                </button>

                <button
                    nz-button
                    nzType="primary"
                    nzSize="small"
                    nzLoading>
                    Loading
                </button>

                <br />
                <button
                    nz-button
                    nzType="primary"
                    (click)="loadOne()"
                    [nzLoading]="isLoadingOne">
                    Click me!
                </button>

                <button
                    nz-button
                    nzType="primary"
                    (click)="loadTwo()"
                    [nzLoading]="isLoadingTwo">
                    <nz-icon nzType="poweroff" />
                    Click me!
                </button>

                <br />

                <button
                    nz-button
                    nzLoading
                    nzShape="circle"></button>

                <button
                    nz-button
                    nzLoading
                    nzType="primary"
                    nzShape="circle"></button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Icon</h2>

                <button
                    nz-button
                    nzType="primary"
                    nzShape="circle">
                    <nz-icon nzType="search" />
                </button>

                <button
                    nz-button
                    nzType="primary"
                    nzShape="circle">
                    A
                </button>

                <button
                    nz-button
                    nzType="primary">
                    <nz-icon nzType="search" />
                    Search
                </button>

                <button
                    nz-button
                    nzType="default"
                    nzShape="circle">
                    <nz-icon nzType="search" />
                </button>

                <button
                    nz-button
                    nzType="default">
                    <nz-icon nzType="search" />
                    Search
                </button>

                <br />

                <button
                    nz-button
                    nzType="default"
                    nzShape="circle">
                    <nz-icon nzType="search" />
                </button>

                <button
                    nz-button
                    nzType="default">
                    <nz-icon nzType="search" />
                    Search
                </button>

                <button
                    nz-button
                    nzType="dashed"
                    nzShape="circle">
                    <nz-icon nzType="search" />
                </button>

                <button
                    nz-button
                    nzType="dashed">
                    <nz-icon nzType="search" />
                    Search
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Size</h2>

                <nz-radio-group [(ngModel)]="size">
                    <label
                        nz-radio-button
                        nzValue="large">
                        Large
                    </label>

                    <label
                        nz-radio-button
                        nzValue="default">
                        Default
                    </label>

                    <label
                        nz-radio-button
                        nzValue="small">
                        Small
                    </label>
                </nz-radio-group>

                <br />

                <br />

                <button
                    nz-button
                    [nzSize]="size"
                    nzType="primary">
                    Primary
                </button>

                <button
                    nz-button
                    [nzSize]="size"
                    nzType="default">
                    Default
                </button>

                <button
                    nz-button
                    [nzSize]="size"
                    nzType="dashed">
                    Dashed
                </button>

                <a
                    nz-button
                    [nzSize]="size"
                    nzType="link">
                    Link
                </a>

                <br />

                <button
                    nz-button
                    nzType="primary"
                    [nzSize]="size">
                    <nz-icon nzType="download" />
                </button>

                <button
                    nz-button
                    nzType="primary"
                    [nzSize]="size"
                    nzShape="circle">
                    <nz-icon nzType="download" />
                </button>

                <button
                    nz-button
                    nzType="primary"
                    [nzSize]="size"
                    nzShape="round">
                    <nz-icon nzType="download" />
                </button>

                <button
                    nz-button
                    nzType="primary"
                    [nzSize]="size"
                    nzShape="round">
                    <nz-icon nzType="download" />
                    Download
                </button>

                <button
                    nz-button
                    nzType="primary"
                    [nzSize]="size">
                    <nz-icon nzType="download" />
                    Download
                </button>

                <br />

                <nz-space-compact [nzSize]="size">
                    <button
                        nz-button
                        nzType="primary">
                        <nz-icon nzType="left" />
                        Backward
                    </button>

                    <button
                        nz-button
                        nzType="primary">
                        Forward
                        <nz-icon nzType="right" />
                    </button>
                </nz-space-compact>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Block</h2>

                <button
                    nz-button
                    nzType="primary"
                    nzBlock>
                    Primary
                </button>

                <button
                    nz-button
                    nzType="default"
                    nzBlock>
                    Default
                </button>

                <button
                    nz-button
                    nzType="dashed"
                    nzBlock>
                    Dashed
                </button>

                <button
                    nz-button
                    nzType="text"
                    nzBlock>
                    Text
                </button>

                <a
                    nz-button
                    nzType="link"
                    nzBlock>
                    Link
                </a>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Multiple</h2>

                <button
                    nz-button
                    nzType="primary">
                    primary
                </button>

                <button
                    nz-button
                    nzType="default">
                    secondary
                </button>

                <button
                    nz-button
                    nz-dropdown
                    [nzDropdownMenu]="actionsMenu">
                    Actions
                    <nz-icon nzType="down" />
                </button>

                <nz-dropdown-menu #actionsMenu="nzDropdownMenu">
                    <ul nz-menu>
                        <li nz-menu-item>
                            <a>1st item</a>
                        </li>
                        <li nz-menu-item>
                            <a>2nd item</a>
                        </li>
                        <li nz-menu-item>
                            <a>3rd item</a>
                        </li>
                    </ul>
                </nz-dropdown-menu>
            </div>
        </div>
    `,
    styles: [
        `
            [nz-button],
            a[nz-button] {
                margin-right: 8px;
                margin-bottom: 12px;
            }
            .ghost-background {
                padding: 8px;
                background: rgb(190, 200, 200);
            }
            .ghost-background [nz-button],
            .ghost-background a[nz-button] {
                margin-right: 8px;
                margin-bottom: 12px;
            }
        `,
    ],
})
export class NzButtonDemoComponent {
    isLoadingOne = false;
    isLoadingTwo = false;

    size: NzButtonSize = 'large';

    loadOne(): void {
        this.isLoadingOne = true;
        setTimeout(() => {
            this.isLoadingOne = false;
        }, 5000);
    }

    loadTwo(): void {
        this.isLoadingTwo = true;
        setTimeout(() => {
            this.isLoadingTwo = false;
        }, 5000);
    }
}
