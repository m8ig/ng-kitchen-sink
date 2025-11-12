import { Component } from '@angular/core';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMenuModule } from 'ng-zorro-antd/menu';

@Component({
    selector: 'nz-demo-breadcrumb-examples',
    imports: [NzBreadCrumbModule, NzDropDownModule, NzGridModule, NzIconModule, NzMenuModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-breadcrumb>
                    <nz-breadcrumb-item>Home</nz-breadcrumb-item>

                    <nz-breadcrumb-item><a>Application List</a></nz-breadcrumb-item>

                    <nz-breadcrumb-item>Application</nz-breadcrumb-item>
                </nz-breadcrumb>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>With Icons</h2>
                <nz-breadcrumb>
                    <nz-breadcrumb-item>
                        <span
                            nz-icon
                            nzType="home"></span>
                    </nz-breadcrumb-item>

                    <nz-breadcrumb-item>
                        <span
                            nz-icon
                            nzType="user"></span>
                        <span>Application List</span>
                    </nz-breadcrumb-item>

                    <nz-breadcrumb-item>Application</nz-breadcrumb-item>
                </nz-breadcrumb>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Separator</h2>

                <nz-breadcrumb nzSeparator=">">
                    <nz-breadcrumb-item>Home</nz-breadcrumb-item>

                    <nz-breadcrumb-item><a>Application List</a></nz-breadcrumb-item>

                    <nz-breadcrumb-item>Application</nz-breadcrumb-item>
                </nz-breadcrumb>

                <br />

                <nz-breadcrumb>
                    <nz-breadcrumb-item>Home</nz-breadcrumb-item>

                    <nz-breadcrumb-item><a>Application List</a></nz-breadcrumb-item>

                    <nz-breadcrumb-item>Application</nz-breadcrumb-item>

                    <ng-template #nzSeparator>
                        <span
                            nz-icon
                            nzType="arrow-right"></span>
                    </ng-template>
                </nz-breadcrumb>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Dropdown</h2>

                <nz-breadcrumb>
                    <nz-breadcrumb-item>Ant Design</nz-breadcrumb-item>

                    <nz-breadcrumb-item><a>Component</a></nz-breadcrumb-item>

                    <nz-breadcrumb-item [nzOverlay]="breadcrumbMenu">
                        <a href="javascript:;">An Application</a>
                    </nz-breadcrumb-item>

                    <nz-breadcrumb-item>Button</nz-breadcrumb-item>
                </nz-breadcrumb>

                <nz-dropdown-menu #breadcrumbMenu="nzDropdownMenu">
                    <ul
                        nz-menu
                        nzSelectable>
                        <li nz-menu-item>General</li>
                        <li nz-menu-item>Layout</li>
                        <li nz-menu-item>Navigation</li>
                    </ul>
                </nz-dropdown-menu>
            </div>
        </div>
    `,
})
export class NzBreadcrumbDemoComponent {}
