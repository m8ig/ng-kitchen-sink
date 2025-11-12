import { AfterViewInit, Component, ViewChild, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LowerCasePipe } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzContextMenuService, NzDropdownMenuComponent, NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzIconModule } from 'ng-zorro-antd/icon';
import {
    NzFormatBeforeDropEvent,
    NzFormatEmitEvent,
    NzTreeComponent,
    NzTreeModule,
    NzTreeNode,
    NzTreeNodeOptions,
} from 'ng-zorro-antd/tree';
import { NzInputModule } from 'ng-zorro-antd/input';

function dig(path = '0', level = 3): NzTreeNodeOptions[] {
    const list: NzTreeNodeOptions[] = [];
    for (let i = 0; i < 10; i += 1) {
        const key = `${path}-${i}`;
        const treeNode: NzTreeNodeOptions = {
            title: key,
            key,
            expanded: true,
            children: [],
            isLeaf: false,
        };

        if (level > 0) {
            treeNode.children = dig(key, level - 1);
        } else {
            treeNode.isLeaf = true;
        }

        list.push(treeNode);
    }
    return list;
}

@Component({
    selector: 'nz-demo-tree-examples',
    imports: [FormsModule, LowerCasePipe, NzButtonModule, NzDropDownModule, NzIconModule, NzInputModule, NzTreeModule],
    template: `
        <div class="tree-section">
            <h2>Basic</h2>
            <nz-tree
                #basicTree
                [nzData]="basicNodes"
                nzCheckable
                [nzCheckedKeys]="basicCheckedKeys"
                [nzExpandedKeys]="basicExpandedKeys"
                [nzSelectedKeys]="basicSelectedKeys"
                (nzClick)="logEvent($event)"
                (nzContextMenu)="logEvent($event)"
                (nzCheckboxChange)="logEvent($event)"
                (nzExpandChange)="logEvent($event)"></nz-tree>
        </div>

        <div class="tree-section">
            <h2>Controlled</h2>
            <nz-tree
                [nzData]="controlledNodes"
                nzCheckable
                nzMultiple
                [nzCheckedKeys]="controlledCheckedKeys"
                [nzExpandedKeys]="controlledExpandedKeys"
                [nzSelectedKeys]="controlledSelectedKeys"
                (nzClick)="logEvent($event)"
                (nzExpandChange)="logEvent($event)"
                (nzCheckboxChange)="logEvent($event)"></nz-tree>
        </div>

        <div class="tree-section">
            <h2>Customized Icon</h2>
            <nz-tree
                [nzData]="customIconNodes"
                nzShowIcon></nz-tree>
            <nz-tree
                [nzData]="customIconNodes"
                nzShowIcon
                [nzExpandedIcon]="expandedIconTpl">
                <ng-template
                    #expandedIconTpl
                    let-node
                    let-origin="origin">
                    @if (!origin.isLeaf) {
                        <nz-icon
                            [nzType]="node.isExpanded ? 'folder-open' : 'folder'"
                            class="ant-tree-switcher-line-icon" />
                    } @else {
                        <nz-icon
                            nzType="file"
                            class="ant-tree-switcher-line-icon" />
                    }
                </ng-template>
            </nz-tree>
        </div>

        <div class="tree-section">
            <h2>Directory</h2>
            <nz-tree
                nzBlockNode
                [nzData]="directoryNodes"
                (nzClick)="setActiveNode($event)"
                (nzDblClick)="toggleFolder($event)"
                [nzTreeTemplate]="directoryTemplate"></nz-tree>
            <ng-template
                #directoryTemplate
                let-node
                let-origin="origin">
                <span class="custom-node">
                    @if (!node.isLeaf) {
                        <span (contextmenu)="openContextMenu($event, menu)">
                            <nz-icon
                                [nzType]="node.isExpanded ? 'folder-open' : 'folder'"
                                (click)="toggleFolder(node)" />
                            <span class="folder-name">{{ node.title }}</span>
                            <span class="folder-desc">created by {{ origin.author | lowercase }}</span>
                        </span>
                    } @else {
                        <span (contextmenu)="openContextMenu($event, menu)">
                            <nz-icon nzType="file" />
                            <span class="file-name">{{ node.title }}</span>
                            <span class="file-desc">modified by {{ origin.author | lowercase }}</span>
                        </span>
                    }
                </span>
            </ng-template>
            <nz-dropdown-menu #menu="nzDropdownMenu">
                <ul nz-menu>
                    <li
                        nz-menu-item
                        (click)="selectContextOption()">
                        Action 1
                    </li>
                    <li
                        nz-menu-item
                        (click)="selectContextOption()">
                        Action 2
                    </li>
                </ul>
            </nz-dropdown-menu>
        </div>

        <div class="tree-section">
            <h2>Draggable</h2>
            <nz-tree
                [nzData]="draggableNodes"
                nzDraggable
                nzBlockNode
                (nzOnDrop)="logEvent($event)"></nz-tree>
        </div>

        <div class="tree-section">
            <h2>Draggable with Confirm</h2>
            <nz-tree
                [nzData]="draggableConfirmNodes"
                nzDraggable
                nzBlockNode
                [nzBeforeDrop]="beforeDrop"></nz-tree>
        </div>

        <div class="tree-section">
            <h2>Dynamic Load</h2>
            <nz-tree
                [nzData]="dynamicNodes"
                nzAsyncData
                (nzClick)="handleDynamic($event)"
                (nzExpandChange)="handleDynamic($event)"></nz-tree>
        </div>

        <div class="tree-section">
            <h2>Line</h2>
            <nz-tree
                [nzData]="lineNodes"
                nzShowLine
                (nzClick)="logEvent($event)"></nz-tree>
        </div>

        <div class="tree-section">
            <h2>Search</h2>
            <nz-input-group [nzSuffix]="suffixIcon">
                <input
                    type="text"
                    nz-input
                    placeholder="Search"
                    [(ngModel)]="searchValue" />
            </nz-input-group>
            <ng-template #suffixIcon>
                <nz-icon nzType="search"></nz-icon>
            </ng-template>
            <br />
            <nz-tree
                [nzData]="searchNodes"
                [nzSearchValue]="searchValue"
                (nzClick)="logEvent($event)"
                (nzExpandChange)="logEvent($event)"
                (nzSearchValueChange)="logEvent($event)"></nz-tree>
        </div>

        <div class="tree-section">
            <h2>Virtual Scroll</h2>
            <nz-tree
                [nzData]="virtualNodes"
                nzBlockNode
                nzVirtualHeight="300px"></nz-tree>
        </div>
    `,
    styles: [
        `
            .tree-section {
                margin-bottom: 32px;
            }

            .custom-node {
                cursor: pointer;
                line-height: 24px;
                margin-left: 4px;
                display: inline-block;
            }

            .file-name,
            .folder-name {
                margin-left: 4px;
            }

            .file-desc,
            .folder-desc {
                padding: 0 8px;
                display: inline-block;
                background: #87ceff;
                color: #ffffff;
                position: relative;
                left: 12px;
            }

            nz-tree {
                margin-top: 12px;
            }
        `,
    ],
})
export class NzTreeDemoComponent implements AfterViewInit {
    private readonly contextMenuService = inject(NzContextMenuService);

    @ViewChild('basicTree', { static: false }) basicTree?: NzTreeComponent;

    basicCheckedKeys = ['10020'];
    basicSelectedKeys = ['10010'];
    basicExpandedKeys = ['100', '1001'];

    basicNodes: NzTreeNodeOptions[] = [
        {
            title: 'parent 1',
            key: '100',
            children: [
                {
                    title: 'parent 1-0',
                    key: '1001',
                    disabled: true,
                    children: [
                        { title: 'leaf 1-0-0', key: '10010', disableCheckbox: true, isLeaf: true },
                        { title: 'leaf 1-0-1', key: '10011', isLeaf: true },
                    ],
                },
                {
                    title: 'parent 1-1',
                    key: '1002',
                    children: [
                        { title: 'leaf 1-1-0', key: '10020', isLeaf: true },
                        { title: 'leaf 1-1-1', key: '10021', isLeaf: true },
                    ],
                },
            ],
        },
    ];

    controlledCheckedKeys = ['0-0-0'];
    controlledSelectedKeys = ['0-0-0'];
    controlledExpandedKeys = ['0-0', '0-0-0', '0-0-1'];

    controlledNodes = [
        {
            title: '0-0',
            key: '0-0',
            expanded: true,
            children: [
                {
                    title: '0-0-0',
                    key: '0-0-0',
                    children: [
                        { title: '0-0-0-0', key: '0-0-0-0', isLeaf: true },
                        { title: '0-0-0-1', key: '0-0-0-1', isLeaf: true },
                        { title: '0-0-0-2', key: '0-0-0-2', isLeaf: true },
                    ],
                },
                {
                    title: '0-0-1',
                    key: '0-0-1',
                    children: [
                        { title: '0-0-1-0', key: '0-0-1-0', isLeaf: true },
                        { title: '0-0-1-1', key: '0-0-1-1', isLeaf: true },
                        { title: '0-0-1-2', key: '0-0-1-2', isLeaf: true },
                    ],
                },
                { title: '0-0-2', key: '0-0-2', isLeaf: true },
            ],
        },
        {
            title: '0-1',
            key: '0-1',
            children: [
                { title: '0-1-0-0', key: '0-1-0-0', isLeaf: true },
                { title: '0-1-0-1', key: '0-1-0-1', isLeaf: true },
                { title: '0-1-0-2', key: '0-1-0-2', isLeaf: true },
            ],
        },
        { title: '0-2', key: '0-2', isLeaf: true },
    ];

    customIconNodes = [
        {
            title: 'parent 1',
            key: '100',
            expanded: true,
            icon: 'smile',
            children: [
                { title: 'leaf', key: '1001', icon: 'meh', isLeaf: true },
                { title: 'leaf', key: '1002', icon: 'frown', isLeaf: true },
            ],
        },
    ];

    directoryNodes = [
        {
            title: 'parent 0',
            key: '100',
            author: 'NG ZORRO',
            expanded: true,
            children: [
                { title: 'leaf 0-0', key: '1000', author: 'NG ZORRO', isLeaf: true },
                { title: 'leaf 0-1', key: '1001', author: 'NG ZORRO', isLeaf: true },
            ],
        },
        {
            title: 'parent 1',
            key: '101',
            author: 'NG ZORRO',
            children: [
                { title: 'leaf 1-0', key: '1010', author: 'NG ZORRO', isLeaf: true },
                { title: 'leaf 1-1', key: '1011', author: 'NG ZORRO', isLeaf: true },
            ],
        },
    ];

    draggableNodes = [
        {
            title: '0-0',
            key: '00',
            expanded: true,
            children: [
                {
                    title: '0-0-0',
                    key: '000',
                    expanded: true,
                    children: [
                        { title: '0-0-0-0', key: '0000', isLeaf: true },
                        { title: '0-0-0-1', key: '0001', isLeaf: true },
                        { title: '0-0-0-2', key: '0002', isLeaf: true },
                    ],
                },
                {
                    title: '0-0-1',
                    key: '001',
                    children: [
                        { title: '0-0-1-0', key: '0010', isLeaf: true },
                        { title: '0-0-1-1', key: '0011', isLeaf: true },
                        { title: '0-0-1-2', key: '0012', isLeaf: true },
                    ],
                },
                { title: '0-0-2', key: '002' },
            ],
        },
        {
            title: '0-1',
            key: '01',
            children: [
                {
                    title: '0-1-0',
                    key: '010',
                    children: [
                        { title: '0-1-0-0', key: '0100', isLeaf: true },
                        { title: '0-1-0-1', key: '0101', isLeaf: true },
                        { title: '0-1-0-2', key: '0102', isLeaf: true },
                    ],
                },
                {
                    title: '0-1-1',
                    key: '011',
                    children: [
                        { title: '0-1-1-0', key: '0110', isLeaf: true },
                        { title: '0-1-1-1', key: '0111', isLeaf: true },
                        { title: '0-1-1-2', key: '0112', isLeaf: true },
                    ],
                },
            ],
        },
        { title: '0-2', key: '02', isLeaf: true },
    ];

    draggableConfirmNodes = [
        {
            title: '0-0',
            key: '100',
            expanded: true,
            children: [
                {
                    title: '0-0-0',
                    key: '1001',
                    children: [
                        { title: '0-0-0-0', key: '10010', isLeaf: true },
                        { title: '0-0-0-1', key: '10011', isLeaf: true },
                    ],
                },
                {
                    title: '0-0-1',
                    key: '1002',
                    children: [{ title: '0-0-1-0', key: '10020', isLeaf: true }],
                },
            ],
        },
    ];

    dynamicNodes = [
        { title: 'Expand to load', key: '0' },
        { title: 'Expand to load', key: '1' },
        { title: 'Tree Node', key: '2', isLeaf: true },
    ];

    lineNodes = [
        {
            title: 'parent 1',
            key: '100',
            expanded: true,
            children: [
                {
                    title: 'parent 1-0',
                    key: '1001',
                    expanded: true,
                    children: [
                        { title: 'leaf', key: '10010', isLeaf: true },
                        { title: 'leaf', key: '10011', isLeaf: true },
                        { title: 'leaf', key: '10012', isLeaf: true },
                    ],
                },
                {
                    title: 'parent 1-1',
                    key: '1002',
                    children: [{ title: 'leaf', key: '10020', isLeaf: true }],
                },
                {
                    title: 'parent 1-2',
                    key: '1003',
                    children: [
                        { title: 'leaf', key: '10030', isLeaf: true },
                        { title: 'leaf', key: '10031', isLeaf: true },
                    ],
                },
            ],
        },
    ];

    searchValue = '';
    searchNodes = [
        {
            title: '0-0',
            key: '0-0',
            children: [
                {
                    title: '0-0-0',
                    key: '0-0-0',
                    children: [
                        { title: '0-0-0-0', key: '0-0-0-0', isLeaf: true },
                        { title: '0-0-0-1', key: '0-0-0-1', isLeaf: true },
                        { title: '0-0-0-2', key: '0-0-0-2', isLeaf: true },
                    ],
                },
                {
                    title: '0-0-1',
                    key: '0-0-1',
                    children: [
                        { title: '0-0-1-0', key: '0-0-1-0', isLeaf: true },
                        { title: '0-0-1-1', key: '0-0-1-1', isLeaf: true },
                        { title: '0-0-1-2', key: '0-0-1-2', isLeaf: true },
                    ],
                },
                { title: '0-0-2', key: '0-0-2', isLeaf: true },
            ],
        },
        {
            title: '0-1',
            key: '0-1',
            children: [
                { title: '0-1-0-0', key: '0-1-0-0', isLeaf: true },
                { title: '0-1-0-1', key: '0-1-0-1', isLeaf: true },
                { title: '0-1-0-2', key: '0-1-0-2', isLeaf: true },
            ],
        },
        { title: '0-2', key: '0-2', isLeaf: true },
    ];

    virtualNodes: NzTreeNodeOptions[] = dig();

    activatedNode?: NzTreeNode;

    ngAfterViewInit(): void {
        if (this.basicTree) {
            console.log(
                this.basicTree.getTreeNodeByKey('10011'),
                this.basicTree.getTreeNodes(),
                this.basicTree.getCheckedNodeList(),
                this.basicTree.getSelectedNodeList(),
                this.basicTree.getExpandedNodeList(),
            );
        }
    }

    logEvent(event: NzFormatEmitEvent): void {
        console.log(event);
    }

    setActiveNode(event: NzFormatEmitEvent): void {
        this.activatedNode = event.node ?? undefined;
    }

    toggleFolder(data: NzTreeNode | NzFormatEmitEvent): void {
        if (data instanceof NzTreeNode) {
            data.isExpanded = !data.isExpanded;
        } else {
            const node = data.node;
            if (node) {
                node.isExpanded = !node.isExpanded;
            }
        }
    }

    openContextMenu(event: MouseEvent, menu: NzDropdownMenuComponent): void {
        this.contextMenuService.create(event, menu);
    }

    selectContextOption(): void {
        console.log('context menu action');
    }

    beforeDrop = (arg: NzFormatBeforeDropEvent): Observable<boolean> => {
        if (arg.pos === 0) {
            return of(true).pipe(delay(1000));
        }
        return of(false);
    };

    handleDynamic(event: NzFormatEmitEvent): void {
        if (event.eventName === 'expand') {
            const node = event.node;
            if (node && node.getChildren().length === 0 && node.isExpanded) {
                this.loadNode().then((children) => node.addChildren(children));
            }
        }
    }

    loadNode(): Promise<NzTreeNodeOptions[]> {
        return new Promise((resolve) => {
            setTimeout(
                () =>
                    resolve([
                        { title: 'Child Node', key: `${Date.now()}-0` },
                        { title: 'Child Node', key: `${Date.now()}-1` },
                    ]),
                1000,
            );
        });
    }
}
