import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTreeSelectModule } from 'ng-zorro-antd/tree-select';

interface TreeNodeOption {
    title: string;
    value: string;
    key: string;
    children?: TreeNodeOption[];
    isLeaf?: boolean;
}

@Component({
    selector: 'nz-demo-tree-select-examples',
    imports: [FormsModule, NzGridModule, NzIconModule, NzTreeSelectModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-tree-select
                    style="width: 240px;"
                    nzShowSearch
                    nzPlaceHolder="Please select"
                    [nzNodes]="nodes"
                    [(ngModel)]="basicValue"></nz-tree-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Multiple</h2>
                <nz-tree-select
                    style="width: 240px;"
                    nzTreeCheckable
                    nzShowCheckedStrategy="SHOW_PARENT"
                    nzPlaceHolder="Please select"
                    [nzNodes]="nodes"
                    [(ngModel)]="multipleValue"></nz-tree-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Checkable</h2>

                <nz-tree-select
                    style="width: 240px;"
                    nzMultiple
                    nzTreeCheckable
                    nzShowCheckedStrategy="SHOW_CHILD"
                    [nzNodes]="nodes"
                    nzPlaceHolder="Select nodes"
                    [(ngModel)]="checkableValue"></nz-tree-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Async</h2>

                <!-- <nz-tree-select
                    style="width: 240px;"
                    nzPlaceHolder="Please select"
                    [nzNodes]="asyncNodes"
                    [nzLoadData]="loadAsyncData"
                    [(ngModel)]="asyncValue"></nz-tree-select> -->
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Icon</h2>

                <nz-tree-select
                    style="width: 240px;"
                    [nzNodes]="iconNodes"
                    nzPlaceHolder="Please select"
                    [(ngModel)]="iconValue"></nz-tree-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Prefix &amp; Suffix</h2>

                <nz-tree-select
                    style="width: 240px;"
                    nzPrefixIcon="search"
                    nzSuffixIcon="down"
                    [nzNodes]="nodes"
                    nzPlaceHolder="Search"
                    [(ngModel)]="prefixValue"></nz-tree-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Status &amp; Variant</h2>

                <nz-tree-select
                    style="width: 240px;"
                    nzStatus="error"
                    [nzNodes]="nodes"
                    nzPlaceHolder="Error"></nz-tree-select>

                <nz-tree-select
                    style="width: 240px;"
                    nzVariant="borderless"
                    [nzNodes]="nodes"
                    nzPlaceHolder="Borderless"></nz-tree-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>No Data</h2>

                <nz-tree-select
                    style="width: 240px;"
                    [nzNodes]="[]"
                    nzNotFoundContent="No Data"
                    nzPlaceHolder="Empty"></nz-tree-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Placement</h2>

                <nz-tree-select
                    style="width: 240px;"
                    nzPlacement="topLeft"
                    [nzNodes]="nodes"
                    nzPlaceHolder="Top Left"></nz-tree-select>
            </div>
        </div>
    `,
    styles: [
        `
            nz-tree-select {
                margin-bottom: 16px;
            }
        `,
    ],
})
export class NzTreeSelectDemoComponent {
    nodes: TreeNodeOption[] = [
        {
            title: 'Node1',
            value: '0-0',
            key: '0-0',
            children: [
                {
                    title: 'Child Node1',
                    value: '0-0-1',
                    key: '0-0-1',
                },
                {
                    title: 'Child Node2',
                    value: '0-0-2',
                    key: '0-0-2',
                },
            ],
        },
        {
            title: 'Node2',
            value: '0-1',
            key: '0-1',
        },
    ];

    iconNodes: TreeNodeOption[] = [
        {
            title: 'Smile',
            value: 'smile',
            key: 'smile',
            children: [
                { title: 'Child 1', value: 'smile-1', key: 'smile-1' },
                { title: 'Child 2', value: 'smile-2', key: 'smile-2' },
            ],
        },
    ];

    asyncNodes: TreeNodeOption[] = [
        {
            title: 'Node1',
            value: 'async-0',
            key: 'async-0',
            isLeaf: false,
        },
        {
            title: 'Node2',
            value: 'async-1',
            key: 'async-1',
            isLeaf: false,
        },
    ];

    basicValue?: string;
    multipleValue: string[] = [];
    checkableValue: string[] = [];
    asyncValue?: string;
    iconValue?: string;
    prefixValue?: string;

    loadAsyncData = (node: TreeNodeOption): Promise<void> =>
        new Promise((resolve) => {
            if (node.children) {
                resolve();
                return;
            }
            setTimeout(() => {
                node.children = [
                    {
                        title: 'Child Node',
                        value: `${node.value}-child`,
                        key: `${node.key}-child`,
                        isLeaf: true,
                    },
                ];
                resolve();
            }, 1000);
        });

    valueWith = (value: { name: string }): string => value.name;
}
