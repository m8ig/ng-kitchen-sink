import { Component } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import {
    NzContextMenuService,
    NzDropDownModule,
    NzDropdownMenuComponent,
    NzPlacementType,
} from 'ng-zorro-antd/dropdown';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzSpaceModule } from 'ng-zorro-antd/space';
import { NzFlexModule } from 'ng-zorro-antd/flex';

@Component({
    selector: 'nz-demo-dropdown-examples',
    imports: [NzButtonModule, NzDropDownModule, NzFlexModule, NzGridModule, NzIconModule, NzMenuModule, NzSpaceModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <a
                    nz-dropdown
                    [nzDropdownMenu]="basicMenu">
                    Hover me
                    <nz-icon nzType="down" />
                </a>

                <nz-dropdown-menu #basicMenu="nzDropdownMenu">
                    <ul
                        nz-menu
                        nzSelectable>
                        <li nz-menu-item>1st menu item</li>
                        <li nz-menu-item>2nd menu item</li>
                        <li nz-menu-item>3rd menu item</li>
                        <li
                            nz-menu-item
                            nzDanger>
                            4th danger item
                        </li>
                    </ul>
                </nz-dropdown-menu>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Placement &amp; Arrow</h2>

                <div
                    nz-flex
                    nzGap="8"
                    nzWrap="wrap">
                    @for (placement of placements; track placement) {
                        <button
                            nz-button
                            nz-dropdown
                            [nzDropdownMenu]="placementMenu"
                            [nzPlacement]="placement"
                            nzArrow>
                            {{ placement }}
                        </button>
                    }
                </div>

                <nz-dropdown-menu #placementMenu="nzDropdownMenu">
                    <ul nz-menu>
                        <li nz-menu-item>1st menu item length</li>
                        <li nz-menu-item>2nd menu item length</li>
                        <li nz-menu-item>3rd menu item length</li>
                    </ul>
                </nz-dropdown-menu>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Context Menu</h2>

                <div
                    class="context-area"
                    (contextmenu)="contextMenu($event, contextMenuTpl)">
                    Right click here
                </div>

                <nz-dropdown-menu #contextMenuTpl="nzDropdownMenu">
                    <ul nz-menu>
                        <li nz-menu-item>Refresh</li>
                        <li nz-menu-item>Edit</li>
                        <li
                            nz-menu-item
                            nzDisabled>
                            Delete (disabled)
                        </li>
                        <li
                            nz-submenu
                            nzTitle="More actions">
                            <ul>
                                <li nz-menu-item>Archive</li>
                                <li nz-menu-item>Share</li>
                            </ul>
                        </li>
                    </ul>
                </nz-dropdown-menu>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Button Groups</h2>

                <div
                    nz-flex
                    nzGap="8"
                    nzWrap="wrap">
                    <nz-space-compact>
                        <button
                            nz-button
                            (click)="log()">
                            Dropdown
                        </button>

                        <button
                            nz-button
                            nz-dropdown
                            [nzDropdownMenu]="buttonMenu"
                            nzPlacement="bottomRight">
                            <nz-icon nzType="ellipsis" />
                        </button>
                    </nz-space-compact>

                    <nz-space-compact>
                        <button
                            nz-button
                            (click)="log()">
                            Dropdown
                        </button>

                        <button
                            nz-button
                            nz-dropdown
                            [nzDropdownMenu]="buttonMenu"
                            nzPlacement="bottomRight">
                            <nz-icon nzType="user" />
                        </button>
                    </nz-space-compact>

                    <nz-space-compact>
                        <button
                            nz-button
                            disabled>
                            Dropdown
                        </button>

                        <button
                            nz-button
                            nz-dropdown
                            [nzDropdownMenu]="buttonMenu"
                            nzPlacement="bottomRight"
                            nzDisabled>
                            <nz-icon nzType="ellipsis" />
                        </button>
                    </nz-space-compact>
                </div>

                <nz-dropdown-menu #buttonMenu="nzDropdownMenu">
                    <ul nz-menu>
                        <li nz-menu-item>Action 1</li>
                        <li nz-menu-item>Action 2</li>
                        <li nz-menu-item>Action 3</li>
                    </ul>
                </nz-dropdown-menu>
            </div>
        </div>
    `,
    styles: [
        `
            .context-area {
                padding: 16px;
                border: 1px dashed #d9d9d9;
                border-radius: 4px;
                text-align: center;
            }
        `,
    ],
})
export class NzDropdownDemoComponent {
    constructor(private readonly contextMenuService: NzContextMenuService) {}

    placements: NzPlacementType[] = ['bottomLeft', 'bottomCenter', 'bottomRight', 'topLeft', 'topCenter', 'topRight'];

    contextMenu(event: MouseEvent, menu: NzDropdownMenuComponent): void {
        this.contextMenuService.create(event, menu);
    }

    log(): void {
        console.log('menu clicked');
    }
}
