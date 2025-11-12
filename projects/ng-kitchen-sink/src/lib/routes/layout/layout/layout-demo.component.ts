import { Component, signal } from '@angular/core';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';

@Component({
    selector: 'nz-demo-layout-examples',
    imports: [NzBreadCrumbModule, NzButtonModule, NzIconModule, NzLayoutModule, NzMenuModule],
    template: `
        <section>
            <h2>Basic Layout</h2>
            <nz-layout class="demo-layout">
                <nz-header>Header</nz-header>
                <nz-content>Content</nz-content>
                <nz-footer>Footer</nz-footer>
            </nz-layout>
        </section>

        <section>
            <h2>Layout with Sider</h2>
            <nz-layout class="demo-layout">
                <nz-sider
                    nzTheme="light"
                    nzWidth="200px">
                    <ul
                        nz-menu
                        nzMode="inline"
                        nzTheme="light">
                        <li nz-menu-item>
                            <span
                                nz-icon
                                nzType="user"></span>
                            nav 1
                        </li>
                        <li nz-menu-item>
                            <span
                                nz-icon
                                nzType="video-camera"></span>
                            nav 2
                        </li>
                        <li nz-menu-item>
                            <span
                                nz-icon
                                nzType="upload"></span>
                            nav 3
                        </li>
                    </ul>
                </nz-sider>
                <nz-layout>
                    <nz-header>Header</nz-header>
                    <nz-content>Content</nz-content>
                    <nz-footer>Footer</nz-footer>
                </nz-layout>
            </nz-layout>
        </section>

        <section>
            <h2>With Breadcrumb</h2>
            <nz-layout class="demo-layout">
                <nz-header>Header</nz-header>
                <nz-content>
                    <nz-breadcrumb>
                        <nz-breadcrumb-item>Home</nz-breadcrumb-item>
                        <nz-breadcrumb-item>Application</nz-breadcrumb-item>
                        <nz-breadcrumb-item>Detail</nz-breadcrumb-item>
                    </nz-breadcrumb>
                    <div class="inner">Content</div>
                </nz-content>
                <nz-footer>Ant Design ©2024</nz-footer>
            </nz-layout>
        </section>

        <section>
            <h2>Collapsible Sider</h2>
            <nz-layout class="demo-layout">
                <nz-sider
                    nzTheme="dark"
                    nzCollapsible
                    [nzCollapsed]="collapsed()"
                    [nzTrigger]="null">
                    <div class="logo"></div>
                    <ul
                        nz-menu
                        nzMode="inline"
                        nzTheme="dark">
                        <li nz-menu-item>
                            <span
                                nz-icon
                                nzType="user"></span>
                            nav 1
                        </li>
                        <li nz-menu-item>
                            <span
                                nz-icon
                                nzType="video-camera"></span>
                            nav 2
                        </li>
                        <li nz-menu-item>
                            <span
                                nz-icon
                                nzType="upload"></span>
                            nav 3
                        </li>
                    </ul>
                </nz-sider>
                <nz-layout>
                    <nz-header class="trigger-header">
                        <button
                            nz-button
                            nzType="text"
                            (click)="toggleCollapsed()">
                            <span
                                nz-icon
                                [nzType]="collapsed() ? 'menu-unfold' : 'menu-fold'"></span>
                        </button>
                    </nz-header>
                    <nz-content class="padded">
                        <nz-breadcrumb>
                            <nz-breadcrumb-item>User</nz-breadcrumb-item>
                            <nz-breadcrumb-item>Bill</nz-breadcrumb-item>
                        </nz-breadcrumb>
                        <div class="inner">Bill is a cat.</div>
                    </nz-content>
                    <nz-footer>Ant Design ©2024</nz-footer>
                </nz-layout>
            </nz-layout>
        </section>
    `,
    styles: [
        `
            section {
                margin-bottom: 24px;
            }

            .demo-layout nz-header,
            .demo-layout nz-footer,
            .demo-layout nz-content {
                text-align: center;
                line-height: 80px;
            }

            .demo-layout nz-header {
                background: #1890ff;
                color: #fff;
            }

            .demo-layout nz-footer {
                background: #f0f2f5;
            }

            .demo-layout nz-content {
                background: #fafafa;
            }

            .inner {
                background: #fff;
                padding: 24px;
                min-height: 120px;
            }

            .logo {
                height: 32px;
                margin: 16px;
                background: rgba(255, 255, 255, 0.3);
            }

            .trigger-header {
                background: #fff;
                line-height: inherit;
            }

            .padded {
                margin: 0 16px;
            }
        `,
    ],
})
export class NzLayoutDemoComponent {
    collapsed = signal(false);

    toggleCollapsed(): void {
        this.collapsed.update((value) => !value);
    }
}
