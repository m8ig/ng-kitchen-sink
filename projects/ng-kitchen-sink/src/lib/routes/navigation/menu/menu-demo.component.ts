import { Component } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMenuModule } from 'ng-zorro-antd/menu';

@Component({
    selector: 'nz-demo-menu-examples',
    imports: [NzButtonModule, NzGridModule, NzIconModule, NzMenuModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Horizontal</h2>

                <ul
                    nz-menu
                    nzMode="horizontal"
                    nzSelectable>
                    <li
                        nz-menu-item
                        nzSelected>
                        <span
                            nz-icon
                            nzType="mail"></span>
                        Navigation One
                    </li>

                    <li
                        nz-menu-item
                        nzDisabled>
                        <span
                            nz-icon
                            nzType="appstore"></span>
                        Navigation Two
                    </li>

                    <li
                        nz-submenu
                        nzTitle="Navigation Three - Submenu"
                        nzIcon="setting">
                        <ul>
                            <li nz-menu-item>Option 1</li>
                            <li nz-menu-item>Option 2</li>
                            <li
                                nz-submenu
                                nzTitle="Submenu">
                                <ul>
                                    <li nz-menu-item>Option 3</li>
                                    <li nz-menu-item>Option 4</li>
                                </ul>
                            </li>
                        </ul>
                    </li>

                    <li nz-menu-item>
                        <a
                            href="https://ant.design"
                            target="_blank"
                            rel="noopener noreferrer">
                            Link
                        </a>
                    </li>
                </ul>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Inline</h2>

                <ul
                    nz-menu
                    nzMode="inline"
                    [nzInlineCollapsed]="collapsed"
                    style="width: 256px;">
                    <li
                        nz-menu-item
                        nzSelected>
                        <span
                            nz-icon
                            nzType="mail"></span>
                        Navigation One
                    </li>

                    <li nz-menu-item>
                        <span
                            nz-icon
                            nzType="calendar"></span>
                        Navigation Two
                    </li>

                    <li
                        nz-submenu
                        nzTitle="Navigation Three"
                        nzIcon="setting">
                        <ul>
                            <li nz-menu-item>Option 1</li>

                            <li nz-menu-item>Option 2</li>

                            <li
                                nz-submenu
                                nzTitle="Submenu">
                                <ul>
                                    <li nz-menu-item>Option 3</li>

                                    <li nz-menu-item>Option 4</li>
                                </ul>
                            </li>
                        </ul>
                    </li>
                </ul>

                <button
                    nz-button
                    nzType="default"
                    (click)="collapsed = !collapsed">
                    Toggle Collapse
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Dark Theme</h2>

                <ul
                    nz-menu
                    nzMode="inline"
                    nzTheme="dark"
                    style="width: 256px;">
                    <li
                        nz-menu-item
                        nzSelected>
                        <span
                            nz-icon
                            nzType="mail"></span>
                        Navigation One
                    </li>

                    <li nz-menu-item>
                        <span
                            nz-icon
                            nzType="appstore"></span>
                        Navigation Two
                    </li>

                    <li
                        nz-submenu
                        nzTitle="Navigation Three"
                        nzIcon="setting">
                        <ul>
                            <li nz-menu-item>Option 1</li>
                            <li nz-menu-item>Option 2</li>
                            <li nz-menu-item>Option 3</li>
                        </ul>
                    </li>
                </ul>
            </div>
        </div>
    `,
})
export class NzMenuDemoComponent {
    collapsed = false;
}
