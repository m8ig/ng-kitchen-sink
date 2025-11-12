import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTabChangeEvent, NzTabsModule } from 'ng-zorro-antd/tabs';

interface EditableTab {
    key: string;
    title: string;
    content: string;
    closable?: boolean;
}

@Component({
    selector: 'nz-demo-tabs-examples',
    imports: [CommonModule, NzButtonModule, NzGridModule, NzIconModule, NzTabsModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-tabs>
                    <nz-tab nzTitle="Tab 1">Content of Tab Pane 1</nz-tab>
                    <nz-tab nzTitle="Tab 2">Content of Tab Pane 2</nz-tab>
                    <nz-tab nzTitle="Tab 3">Content of Tab Pane 3</nz-tab>
                </nz-tabs>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>With Icons</h2>

                <nz-tabs>
                    <nz-tab nzTitle="Tab 1">
                        <ng-template #nzTab>
                            <span
                                nz-icon
                                nzType="apple"></span>
                            Tab 1
                        </ng-template>

                        Content of Tab Pane 1
                    </nz-tab>

                    <nz-tab nzTitle="Tab 2">
                        <ng-template #nzTab>
                            <span
                                nz-icon
                                nzType="android"></span>
                            Tab 2
                        </ng-template>

                        Content of Tab Pane 2
                    </nz-tab>
                </nz-tabs>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Card Type</h2>

                <nz-tabs nzType="card">
                    <nz-tab nzTitle="Tab 1">Content of Tab Pane 1</nz-tab>
                    <nz-tab nzTitle="Tab 2">Content of Tab Pane 2</nz-tab>
                    <nz-tab nzTitle="Tab 3">Content of Tab Pane 3</nz-tab>
                </nz-tabs>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Editable</h2>

                <nz-tabs
                    nzType="editable-card"
                    (nzAdd)="addTab()"
                    (nzEdit)="handleEdit($event)"
                    (nzSelectChange)="handleSelect($event)">
                    @for (tab of editableTabs(); track tab.key) {
                        <nz-tab
                            nzClosable
                            [nzTitle]="tab.title">
                            Content of {{ tab.content }}
                        </nz-tab>
                    }
                </nz-tabs>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Extra Content</h2>

                <nz-tabs>
                    <ng-template #nzTabsExtraContent>
                        <button
                            nz-button
                            nzType="link">
                            Download
                        </button>
                    </ng-template>

                    <nz-tab nzTitle="Tab 1">Content of Tab Pane 1</nz-tab>

                    <nz-tab nzTitle="Tab 2">Content of Tab Pane 2</nz-tab>
                </nz-tabs>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Positions</h2>

                <nz-tabs nzTabPosition="top">
                    <nz-tab nzTitle="Top 1">Tab content</nz-tab>
                    <nz-tab nzTitle="Top 2">Tab content</nz-tab>
                </nz-tabs>

                <nz-tabs nzTabPosition="left">
                    <nz-tab nzTitle="Left 1">Tab content</nz-tab>
                    <nz-tab nzTitle="Left 2">Tab content</nz-tab>
                </nz-tabs>
            </div>
        </div>
    `,
})
export class NzTabsDemoComponent {
    private index = 3;
    editableTabs = signal<EditableTab[]>([
        { title: 'Tab 1', content: 'Content of Tab Pane 1', key: '1' },
        { title: 'Tab 2', content: 'Content of Tab Pane 2', key: '2' },
    ]);

    handleEdit(event: string | Event): void {
        if (event === 'add') {
            this.addTab();
        } else if (typeof event === 'string') {
            this.removeTab(event);
        }
    }

    handleSelect(_: NzTabChangeEvent): void {}

    addTab(): void {
        this.index += 1;
        this.editableTabs.update((tabs) => [
            ...tabs,
            {
                title: `New Tab ${this.index}`,
                content: `Content of New Tab ${this.index}`,
                key: `${this.index}`,
            },
        ]);
    }

    removeTab(key: string): void {
        const tabs = this.editableTabs();
        const filtered = tabs.filter((tab) => tab.key !== key);
        this.editableTabs.set(filtered);
    }
}
