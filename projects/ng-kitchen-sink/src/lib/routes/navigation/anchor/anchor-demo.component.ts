import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzAnchorModule } from 'ng-zorro-antd/anchor';
import { NzGridModule } from 'ng-zorro-antd/grid';

interface AnchorSection {
    id: string;
    title: string;
    content: string;
}

@Component({
    selector: 'nz-demo-anchor-examples',
    imports: [CommonModule, NzAnchorModule, NzGridModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzSpan="16">
                @for (section of sections; track section.id) {
                    <section
                        [attr.id]="section.id"
                        class="content-section">
                        <h3>{{ section.title }}</h3>

                        <p>{{ section.content }}</p>
                    </section>
                }
            </div>

            <div
                nz-col
                nzSpan="8">
                <h2>Affixed Anchor</h2>

                <nz-anchor
                    nzBounds="5"
                    nzOffsetTop="100"
                    (nzClick)="handleClick($event)"
                    (nzChange)="handleChange($event)">
                    @for (section of sections; track section.id) {
                        <nz-link
                            [nzHref]="'#' + section.id"
                            [nzTitle]="section.title"></nz-link>
                    }
                </nz-anchor>

                <h2 class="mt32">Static Anchor</h2>

                <nz-anchor
                    nzAffix="false"
                    nzOffsetTop="0">
                    <nz-link
                        nzHref="#static-overview"
                        nzTitle="Static Overview"></nz-link>

                    <nz-link
                        nzHref="#static-details"
                        nzTitle="Static Details"></nz-link>
                </nz-anchor>

                <section
                    id="static-overview"
                    class="content-section">
                    <h3>Static Overview</h3>

                    <p>This anchor is rendered without affix behaviour and simply scrolls with the page.</p>
                </section>

                <section
                    id="static-details"
                    class="content-section">
                    <h3>Static Details</h3>

                    <p>
                        Use
                        <code>nzAffix="false"</code>
                        when anchoring inside scrollable containers.
                    </p>
                </section>

                <h2 class="mt32">Horizontal Anchor</h2>

                <nz-anchor
                    nzDirection="horizontal"
                    nzOffsetTop="0">
                    @for (link of horizontalLinks; track link.id) {
                        <nz-link
                            [nzHref]="'#' + link.id"
                            [nzTitle]="link.title"></nz-link>
                    }
                </nz-anchor>
            </div>
        </div>

        <div
            class="logs"
            *ngIf="logs.length">
            <h3>Events</h3>

            <ul>
                @for (entry of logs; track entry) {
                    <li>{{ entry }}</li>
                }
            </ul>
        </div>
    `,
    styles: [
        `
            .content-section {
                padding: 24px 0;
                border-bottom: 1px solid #f0f0f0;
            }
            .content-section:last-of-type {
                border-bottom: none;
            }
            .mt32 {
                margin-top: 32px;
            }
            .logs {
                margin-top: 32px;
            }
        `,
    ],
})
export class NzAnchorDemoComponent {
    sections: AnchorSection[] = [
        {
            id: 'basic-usage',
            title: 'Basic Usage',
            content: 'Classic anchor usage with scroll tracking and highlight management.',
        },
        {
            id: 'target-offset',
            title: 'Target Offset',
            content: 'Use nzTargetOffset to control the scroll positioning relative to the viewport.',
        },
        {
            id: 'custom-highlight',
            title: 'Customize Highlight',
            content: 'Customize the highlight style via CSS to match product branding.',
        },
        {
            id: 'api',
            title: 'API Overview',
            content: 'Anchor exposes nzClick, nzChange and child nz-link props for advanced use cases.',
        },
        {
            id: 'link-props',
            title: 'Nested Links',
            content: 'Links can be nested to represent hierarchy within the document.',
        },
    ];

    horizontalLinks = [
        { id: 'basic-usage', title: 'Basic' },
        { id: 'target-offset', title: 'Offset' },
        { id: 'custom-highlight', title: 'Highlight' },
    ];

    logs: string[] = [];

    handleClick(event: string): void {
        this.logs = [`Clicked: ${event}`, ...this.logs];
    }

    handleChange(id?: string): void {
        if (id) {
            this.logs = [`Active: ${id}`, ...this.logs];
        }
    }
}
