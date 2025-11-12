import { Component } from '@angular/core';

import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzPageHeaderModule } from 'ng-zorro-antd/page-header';

// Combined page-header demos pulled from the upstream ng-zorro project templates.

@Component({
    selector: 'nz-demo-pageheader-examples',
    imports: [NzBreadCrumbModule, NzButtonModule, NzGridModule, NzPageHeaderModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>
                <nz-page-header
                    nzTitle="Title"
                    nzSubtitle="This is a subtitle"></nz-page-header>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>With Breadcrumb</h2>
                <nz-page-header
                    nzTitle="Dashboard"
                    nzSubtitle="Analyze overview">
                    <nz-breadcrumb nz-page-header-breadcrumb>
                        <nz-breadcrumb-item>Home</nz-breadcrumb-item>
                        <nz-breadcrumb-item>Dashboard</nz-breadcrumb-item>
                        <nz-breadcrumb-item>Analysis</nz-breadcrumb-item>
                    </nz-breadcrumb>
                </nz-page-header>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Actions &amp; Content</h2>
                <nz-page-header
                    nzTitle="Project"
                    nzSubtitle="Create a new project">
                    <nz-page-header-extra>
                        <button nz-button>Operation</button>
                        <button
                            nz-button
                            nzType="primary">
                            Primary
                        </button>
                    </nz-page-header-extra>
                    <nz-page-header-content>
                        <div class="page-header-content">
                            <div class="content-main">
                                <p>High-quality UI design language and solutions for enterprise-level products.</p>
                                <p>Provides a complete design resource for designers and front-end developers.</p>
                            </div>
                            <div class="content-stat">
                                <div class="stat-item">
                                    <div class="stat-number">1,926</div>
                                    <div class="stat-label">Downloads</div>
                                </div>
                            </div>
                        </div>
                    </nz-page-header-content>
                </nz-page-header>
            </div>
        </div>
    `,
    styles: [
        `
            .page-header-content {
                display: flex;
            }

            .content-main {
                flex: 1;
            }

            .content-stat {
                margin-left: 24px;
                text-align: center;
            }

            .stat-number {
                font-size: 20px;
                font-weight: 500;
            }

            .stat-label {
                color: #999;
            }
        `,
    ],
})
export class NzPageheaderDemoComponent {}
