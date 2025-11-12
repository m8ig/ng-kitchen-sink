import { CollectionViewer, DataSource, SelectionChange, SelectionModel } from '@angular/cdk/collections';
import { FlatTreeControl, TreeControl } from '@angular/cdk/tree';
import { AfterViewInit, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, Observable, combineLatest, merge, of } from 'rxjs';
import { auditTime, delay, map, tap } from 'rxjs/operators';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzHighlightPipe } from 'ng-zorro-antd/core/highlight';
import { NzNoAnimationDirective } from 'ng-zorro-antd/core/no-animation';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzTreeFlatDataSource, NzTreeFlattener, NzTreeViewModule } from 'ng-zorro-antd/tree-view';

interface BasicTreeNode {
    name: string;
    disabled?: boolean;
    children?: BasicTreeNode[];
}

interface BasicFlatNode {
    expandable: boolean;
    name: string;
    level: number;
    disabled: boolean;
}

interface CheckboxTreeNode {
    name: string;
    disabled?: boolean;
    children?: CheckboxTreeNode[];
}

interface CheckboxFlatNode {
    expandable: boolean;
    name: string;
    level: number;
    disabled: boolean;
}

interface DirectoryNode {
    name: string;
    disabled?: boolean;
    children?: DirectoryNode[];
}

interface DirectoryFlatNode {
    expandable: boolean;
    name: string;
    level: number;
    disabled: boolean;
}

interface DynamicFlatNode {
    expandable: boolean;
    id: number;
    label: string;
    level: number;
    loading?: boolean;
}

interface EditableTreeNode {
    name: string;
    key: string;
    children?: EditableTreeNode[];
}

interface EditableFlatNode {
    expandable: boolean;
    name: string;
    key: string;
    level: number;
}

interface LineTreeNode {
    name: string;
    children?: LineTreeNode[];
}

interface LineFlatNode {
    expandable: boolean;
    name: string;
    level: number;
}

interface SearchTreeNode {
    name: string;
    children?: SearchTreeNode[];
}

interface SearchFlatNode {
    expandable: boolean;
    name: string;
    level: number;
}

interface VirtualTreeNode {
    name: string;
    children?: VirtualTreeNode[];
}

interface VirtualFlatNode {
    expandable: boolean;
    name: string;
    level: number;
}

const BASIC_DATA: BasicTreeNode[] = [
    {
        name: 'parent 1',
        children: [
            {
                name: 'parent 1-0',
                disabled: true,
                children: [{ name: 'leaf' }, { name: 'leaf' }],
            },
            {
                name: 'parent 1-1',
                children: [{ name: 'leaf' }],
            },
        ],
    },
];

const CHECKBOX_DATA: CheckboxTreeNode[] = [
    {
        name: '0-0',
        disabled: true,
        children: [{ name: '0-0-0' }, { name: '0-0-1' }, { name: '0-0-2' }],
    },
    {
        name: '0-1',
        children: [
            {
                name: '0-1-0',
                children: [{ name: '0-1-0-0' }, { name: '0-1-0-1' }],
            },
            {
                name: '0-1-1',
                children: [{ name: '0-1-1-0' }, { name: '0-1-1-1' }],
            },
        ],
    },
];

const DIRECTORY_DATA: DirectoryNode[] = [
    {
        name: 'Fruit',
        children: [{ name: 'Apple' }, { name: 'Banana', disabled: true }, { name: 'Fruit loops' }],
    },
    {
        name: 'Vegetables',
        children: [
            {
                name: 'Green',
                children: [{ name: 'Broccoli' }, { name: 'Brussels sprouts' }],
            },
            {
                name: 'Orange',
                children: [{ name: 'Pumpkins' }, { name: 'Carrots' }],
            },
        ],
    },
];

const EDITABLE_DATA: EditableTreeNode[] = [
    {
        name: 'parent 1',
        key: '1',
        children: [
            {
                name: 'parent 1-0',
                key: '1-0',
                children: [
                    { name: 'leaf', key: '1-0-0' },
                    { name: 'leaf', key: '1-0-1' },
                ],
            },
            {
                name: 'parent 1-1',
                key: '1-1',
                children: [{ name: 'leaf', key: '1-1-0' }],
            },
        ],
    },
    {
        key: '2',
        name: 'parent 2',
        children: [{ name: 'leaf', key: '2-0' }],
    },
];

const LINE_DATA: LineTreeNode[] = [
    {
        name: 'parent 1',
        children: [
            {
                name: 'parent 1-0',
                children: [{ name: 'leaf' }, { name: 'leaf' }],
            },
            {
                name: 'parent 1-1',
                children: [
                    { name: 'leaf' },
                    {
                        name: 'parent 1-1-0',
                        children: [{ name: 'leaf' }, { name: 'leaf' }],
                    },
                    { name: 'leaf' },
                ],
            },
        ],
    },
    {
        name: 'parent 2',
        children: [{ name: 'leaf' }, { name: 'leaf' }],
    },
];

const SEARCH_DATA: SearchTreeNode[] = [
    {
        name: '0-0',
        children: [{ name: '0-0-0' }, { name: '0-0-1' }, { name: '0-0-2' }],
    },
    {
        name: '0-1',
        children: [
            {
                name: '0-1-0',
                children: [{ name: '0-1-0-0' }, { name: '0-1-0-1' }],
            },
            {
                name: '0-1-1',
                children: [{ name: '0-1-1-0' }, { name: '0-1-1-1' }],
            },
        ],
    },
];

function digVirtual(path = '0', level = 3): VirtualTreeNode[] {
    const list: VirtualTreeNode[] = [];
    for (let i = 0; i < 10; i += 1) {
        const name = `${path}-${i}`;
        const node: VirtualTreeNode = { name };
        if (level > 0) {
            node.children = digVirtual(name, level - 1);
        }
        list.push(node);
    }
    return list;
}

const VIRTUAL_DATA: VirtualTreeNode[] = digVirtual();

class DynamicDataSource implements DataSource<DynamicFlatNode> {
    private flattenedData = new BehaviorSubject<DynamicFlatNode[]>(TREE_DYNAMIC_DATA);
    private childrenLoadedSet = new Set<DynamicFlatNode>();

    constructor(
        private treeControl: TreeControl<DynamicFlatNode>,
        initData: DynamicFlatNode[],
    ) {
        this.flattenedData = new BehaviorSubject<DynamicFlatNode[]>(initData);
        this.treeControl.dataNodes = initData;
    }

    connect(collectionViewer: CollectionViewer): Observable<DynamicFlatNode[]> {
        const changes = [
            collectionViewer.viewChange,
            this.treeControl.expansionModel.changed.pipe(tap((change) => this.handleExpansionChange(change))),
            this.flattenedData.asObservable(),
        ];
        return merge(...changes).pipe(map(() => this.expandFlattenedNodes(this.flattenedData.getValue())));
    }

    disconnect(): void {
        this.flattenedData.complete();
    }

    private expandFlattenedNodes(nodes: DynamicFlatNode[]): DynamicFlatNode[] {
        const treeControl = this.treeControl;
        const results: DynamicFlatNode[] = [];
        const currentExpand: boolean[] = [];
        currentExpand[0] = true;

        nodes.forEach((node) => {
            let expand = true;
            for (let i = 0; i <= treeControl.getLevel(node); i++) {
                expand = expand && currentExpand[i];
            }
            if (expand) {
                results.push(node);
            }
            if (treeControl.isExpandable(node)) {
                currentExpand[treeControl.getLevel(node) + 1] = treeControl.isExpanded(node);
            }
        });
        return results;
    }

    private handleExpansionChange(change: SelectionChange<DynamicFlatNode>): void {
        if (change.added) {
            change.added.forEach((node) => this.loadChildren(node));
        }
    }

    private loadChildren(node: DynamicFlatNode): void {
        if (this.childrenLoadedSet.has(node)) {
            return;
        }
        node.loading = true;
        getDynamicChildren(node).subscribe((children) => {
            node.loading = false;
            const flattenedData = this.flattenedData.getValue();
            const index = flattenedData.indexOf(node);
            if (index !== -1) {
                flattenedData.splice(index + 1, 0, ...children);
                this.childrenLoadedSet.add(node);
            }
            this.flattenedData.next(flattenedData);
        });
    }
}

const TREE_DYNAMIC_DATA: DynamicFlatNode[] = [
    {
        id: 0,
        label: 'Expand to load',
        level: 0,
        expandable: true,
    },
    {
        id: 1,
        label: 'Expand to load',
        level: 0,
        expandable: true,
    },
];

function getDynamicChildren(node: DynamicFlatNode): Observable<DynamicFlatNode[]> {
    return of([
        {
            id: Date.now(),
            label: `Child Node (level-${node.level + 1})`,
            level: node.level + 1,
            expandable: true,
        },
        {
            id: Date.now(),
            label: `Child Node (level-${node.level + 1})`,
            level: node.level + 1,
            expandable: true,
        },
        {
            id: Date.now(),
            label: `Leaf Node (level-${node.level + 1})`,
            level: node.level + 1,
            expandable: false,
        },
    ]).pipe(delay(500));
}

class FilteredTreeResult {
    constructor(
        public treeData: SearchTreeNode[],
        public needsToExpanded: SearchTreeNode[] = [],
    ) {}
}

function filterTreeData(data: SearchTreeNode[], value: string): FilteredTreeResult {
    const needsToExpanded = new Set<SearchTreeNode>();
    const _filter = (node: SearchTreeNode, result: SearchTreeNode[]): SearchTreeNode[] => {
        if (node.name.search(value) !== -1) {
            result.push(node);
            return result;
        }
        if (Array.isArray(node.children)) {
            const nodes = node.children.reduce((a, b) => _filter(b, a), [] as SearchTreeNode[]);
            if (nodes.length) {
                const parentNode = { ...node, children: nodes };
                needsToExpanded.add(parentNode);
                result.push(parentNode);
            }
        }
        return result;
    };
    const treeData = data.reduce((a, b) => _filter(b, a), [] as SearchTreeNode[]);
    return new FilteredTreeResult(treeData, [...needsToExpanded]);
}

@Component({
    selector: 'nz-demo-tree-view-examples',
    imports: [
        FormsModule,
        NzButtonModule,
        NzIconModule,
        NzInputModule,
        NzSwitchModule,
        NzTreeViewModule,
        NzNoAnimationDirective,
        NzHighlightPipe,
    ],
    template: `
        <div class="section">
            <h2>Basic</h2>
            <nz-tree-view
                [nzTreeControl]="basicControl"
                [nzDataSource]="basicDataSource">
                <nz-tree-node
                    *nzTreeNodeDef="let node"
                    nzTreeNodePadding>
                    <nz-tree-node-toggle nzTreeNodeNoopToggle></nz-tree-node-toggle>
                    <nz-tree-node-option
                        [nzDisabled]="node.disabled"
                        [nzSelected]="basicSelection.isSelected(node)"
                        (nzClick)="basicSelection.toggle(node)">
                        {{ node.name }}
                    </nz-tree-node-option>
                </nz-tree-node>
                <nz-tree-node
                    *nzTreeNodeDef="let node; when: basicHasChild"
                    nzTreeNodePadding>
                    <nz-tree-node-toggle>
                        <nz-icon
                            nzType="caret-down"
                            nzTreeNodeToggleRotateIcon></nz-icon>
                    </nz-tree-node-toggle>
                    <nz-tree-node-option
                        [nzDisabled]="node.disabled"
                        [nzSelected]="basicSelection.isSelected(node)"
                        (nzClick)="basicSelection.toggle(node)">
                        {{ node.name }}
                    </nz-tree-node-option>
                </nz-tree-node>
            </nz-tree-view>
        </div>

        <div class="section">
            <h2>Checkbox</h2>
            <nz-tree-view
                [nzTreeControl]="checkboxControl"
                [nzDataSource]="checkboxDataSource">
                <nz-tree-node
                    *nzTreeNodeDef="let node"
                    nzTreeNodePadding>
                    <nz-tree-node-toggle nzTreeNodeNoopToggle></nz-tree-node-toggle>
                    <nz-tree-node-checkbox
                        [nzDisabled]="node.disabled"
                        [nzChecked]="checkboxSelection.isSelected(node)"
                        (nzClick)="toggleLeaf(node)"></nz-tree-node-checkbox>
                    <nz-tree-node-option
                        [nzDisabled]="node.disabled"
                        (nzClick)="toggleLeaf(node)">
                        {{ node.name }}
                    </nz-tree-node-option>
                </nz-tree-node>
                <nz-tree-node
                    *nzTreeNodeDef="let node; when: checkboxHasChild"
                    nzTreeNodePadding>
                    <nz-tree-node-toggle>
                        <nz-icon
                            nzType="caret-down"
                            nzTreeNodeToggleRotateIcon></nz-icon>
                    </nz-tree-node-toggle>
                    <nz-tree-node-checkbox
                        [nzDisabled]="node.disabled"
                        [nzChecked]="descendantsAllSelected(node)"
                        [nzIndeterminate]="descendantsPartiallySelected(node)"
                        (nzClick)="toggleParent(node)"></nz-tree-node-checkbox>
                    <nz-tree-node-option
                        [nzDisabled]="node.disabled"
                        (nzClick)="toggleParent(node)">
                        {{ node.name }}
                    </nz-tree-node-option>
                </nz-tree-node>
            </nz-tree-view>
        </div>

        <div class="section">
            <h2>Directory</h2>
            <nz-tree-view
                [nzTreeControl]="directoryControl"
                [nzDataSource]="directoryDataSource"
                [nzDirectoryTree]="true">
                <nz-tree-node
                    *nzTreeNodeDef="let node"
                    nzTreeNodePadding>
                    <nz-tree-node-toggle nzTreeNodeNoopToggle></nz-tree-node-toggle>
                    <nz-tree-node-option
                        [nzDisabled]="node.disabled"
                        [nzSelected]="directorySelection.isSelected(node)"
                        (nzClick)="directorySelection.toggle(node)">
                        <nz-icon
                            nzType="file"
                            nzTheme="outline"></nz-icon>
                        {{ node.name }}
                    </nz-tree-node-option>
                </nz-tree-node>
                <nz-tree-node
                    *nzTreeNodeDef="let node; when: directoryHasChild"
                    nzTreeNodePadding>
                    <nz-tree-node-toggle>
                        <nz-icon
                            nzType="caret-down"
                            nzTreeNodeToggleRotateIcon></nz-icon>
                    </nz-tree-node-toggle>
                    <nz-tree-node-option
                        [nzDisabled]="node.disabled"
                        [nzSelected]="directorySelection.isSelected(node)"
                        (nzClick)="directorySelection.toggle(node)">
                        <nz-icon
                            [nzType]="directoryControl.isExpanded(node) ? 'folder-open' : 'folder'"
                            nzTheme="outline"></nz-icon>
                        {{ node.name }}
                    </nz-tree-node-option>
                </nz-tree-node>
            </nz-tree-view>
        </div>

        <div class="section">
            <h2>Dynamic</h2>
            <nz-tree-view
                [nzTreeControl]="dynamicControl"
                [nzDataSource]="dynamicDataSource">
                <nz-tree-node
                    *nzTreeNodeDef="let node"
                    nzTreeNodePadding>
                    {{ node.label }}
                </nz-tree-node>
                <nz-tree-node
                    *nzTreeNodeDef="let node; when: dynamicHasChild"
                    nzTreeNodePadding>
                    @if (!node.loading) {
                        <nz-tree-node-toggle>
                            <nz-icon
                                nzType="caret-down"
                                nzTreeNodeToggleRotateIcon></nz-icon>
                        </nz-tree-node-toggle>
                    } @else {
                        <nz-tree-node-toggle nzTreeNodeNoopToggle>
                            <nz-icon
                                nzType="loading"
                                nzTreeNodeToggleActiveIcon></nz-icon>
                        </nz-tree-node-toggle>
                    }
                    {{ node.label }}
                </nz-tree-node>
            </nz-tree-view>
        </div>

        <div class="section">
            <h2>Editable</h2>
            <nz-tree-view
                [nzTreeControl]="editableControl"
                [nzDataSource]="editableDataSource"
                [trackBy]="trackByEditable">
                <nz-tree-node
                    *nzTreeNodeDef="let node"
                    nzTreeNodeIndentLine>
                    <nz-tree-node-option
                        [nzSelected]="editableSelection.isSelected(node)"
                        (nzClick)="editableSelection.toggle(node)">
                        {{ node.name }}
                    </nz-tree-node-option>
                    <button
                        nz-button
                        nzType="text"
                        nzSize="small"
                        (click)="deleteNode(node)">
                        <nz-icon
                            nzType="minus"
                            nzTheme="outline"></nz-icon>
                    </button>
                </nz-tree-node>

                <nz-tree-node
                    *nzTreeNodeDef="let node; when: editableHasNoContent"
                    nzTreeNodeIndentLine>
                    <input
                        nz-input
                        placeholder="Input node name"
                        nzSize="small"
                        #inputElement />
                    &nbsp;
                    <button
                        nz-button
                        nzSize="small"
                        (click)="saveEditableNode(node, inputElement.value)">
                        Add
                    </button>
                </nz-tree-node>

                <nz-tree-node
                    *nzTreeNodeDef="let node; when: editableHasChild"
                    nzTreeNodeIndentLine>
                    <nz-tree-node-toggle>
                        <nz-icon
                            nzType="caret-down"
                            nzTreeNodeToggleRotateIcon></nz-icon>
                    </nz-tree-node-toggle>
                    {{ node.name }}
                    <button
                        nz-button
                        nzType="text"
                        nzSize="small"
                        (click)="addEditableNode(node)">
                        <nz-icon
                            nzType="plus"
                            nzTheme="outline"></nz-icon>
                    </button>
                </nz-tree-node>
            </nz-tree-view>
        </div>

        <div class="section">
            <h2>Line</h2>
            Show Leaf Icon:
            <nz-switch [(ngModel)]="showLeafIcon"></nz-switch>
            <nz-tree-view
                [nzTreeControl]="lineControl"
                [nzDataSource]="lineDataSource">
                <nz-tree-node
                    *nzTreeNodeDef="let node"
                    nzTreeNodeIndentLine>
                    @if (showLeafIcon) {
                        <nz-tree-node-toggle nzTreeNodeNoopToggle>
                            <nz-icon
                                nzType="file"
                                nzTheme="outline"></nz-icon>
                        </nz-tree-node-toggle>
                    }
                    <nz-tree-node-option>
                        {{ node.name }}
                    </nz-tree-node-option>
                </nz-tree-node>
                <nz-tree-node
                    *nzTreeNodeDef="let node; when: lineHasChild"
                    nzTreeNodeIndentLine>
                    <nz-tree-node-toggle>
                        <nz-icon
                            [nzType]="lineControl.isExpanded(node) ? 'minus-square' : 'plus-square'"
                            nzTheme="outline"></nz-icon>
                    </nz-tree-node-toggle>
                    <nz-tree-node-option>
                        {{ node.name }}
                    </nz-tree-node-option>
                </nz-tree-node>
            </nz-tree-view>
        </div>

        <div class="section">
            <h2>Search</h2>
            <nz-input-group [nzSuffix]="suffixIcon">
                <input
                    type="text"
                    nz-input
                    placeholder="Search"
                    ngModel
                    (ngModelChange)="searchValue$.next($event)" />
            </nz-input-group>
            <ng-template #suffixIcon>
                <nz-icon nzType="search"></nz-icon>
            </ng-template>
            <nz-tree-view
                [nzTreeControl]="searchControl"
                [nzDataSource]="searchDataSource"
                nzNoAnimation>
                <nz-tree-node
                    *nzTreeNodeDef="let node"
                    nzTreeNodePadding>
                    <nz-tree-node-toggle nzTreeNodeNoopToggle></nz-tree-node-toggle>
                    <span [innerHTML]="node.name | nzHighlight: searchValue : 'i' : 'highlight'"></span>
                </nz-tree-node>
                <nz-tree-node
                    *nzTreeNodeDef="let node; when: searchHasChild"
                    nzTreeNodePadding>
                    <nz-tree-node-toggle>
                        <nz-icon
                            nzType="caret-down"
                            nzTreeNodeToggleRotateIcon></nz-icon>
                    </nz-tree-node-toggle>
                    <span [innerHTML]="node.name | nzHighlight: searchValue : 'i' : 'highlight'"></span>
                </nz-tree-node>
            </nz-tree-view>
        </div>

        <div class="section">
            <h2>Virtual Scroll</h2>
            <nz-tree-virtual-scroll-view
                class="virtual-scroll-tree"
                [nzTreeControl]="virtualControl"
                [nzDataSource]="virtualDataSource">
                <nz-tree-node
                    *nzTreeNodeDef="let node"
                    nzTreeNodePadding>
                    <nz-tree-node-toggle nzTreeNodeNoopToggle></nz-tree-node-toggle>
                    {{ node.name }}
                </nz-tree-node>
                <nz-tree-node
                    *nzTreeNodeDef="let node; when: virtualHasChild"
                    nzTreeNodePadding>
                    <nz-tree-node-toggle>
                        <nz-icon
                            nzType="caret-down"
                            nzTreeNodeToggleRotateIcon></nz-icon>
                    </nz-tree-node-toggle>
                    {{ node.name }}
                </nz-tree-node>
            </nz-tree-virtual-scroll-view>
        </div>
    `,
    styles: [
        `
            .section {
                margin-bottom: 32px;
            }

            nz-input-group {
                margin-bottom: 8px;
            }

            ::ng-deep .highlight {
                color: #f50;
            }

            .virtual-scroll-tree {
                height: 200px;
            }
        `,
    ],
})
export class NzTreeViewDemoComponent implements AfterViewInit {
    private basicTransformer = (node: BasicTreeNode, level: number): BasicFlatNode => ({
        expandable: !!node.children && node.children.length > 0,
        name: node.name,
        level,
        disabled: !!node.disabled,
    });

    basicSelection = new SelectionModel<BasicFlatNode>(true);
    basicControl = new FlatTreeControl<BasicFlatNode>(
        (node) => node.level,
        (node) => node.expandable,
    );
    private basicFlattener = new NzTreeFlattener<BasicTreeNode, BasicFlatNode>(
        this.basicTransformer,
        (node) => node.level,
        (node) => node.expandable,
        (node) => node.children,
    );
    basicDataSource = new NzTreeFlatDataSource(this.basicControl, this.basicFlattener);
    basicHasChild = (_: number, node: BasicFlatNode): boolean => node.expandable;

    private checkboxFlatNodeMap = new Map<CheckboxFlatNode, CheckboxTreeNode>();
    private checkboxNestedNodeMap = new Map<CheckboxTreeNode, CheckboxFlatNode>();
    private checkboxTransformer = (node: CheckboxTreeNode, level: number): CheckboxFlatNode => {
        const existingNode = this.checkboxNestedNodeMap.get(node);
        const flatNode =
            existingNode && existingNode.name === node.name
                ? existingNode
                : {
                      expandable: !!node.children && node.children.length > 0,
                      name: node.name,
                      level,
                      disabled: !!node.disabled,
                  };
        flatNode.disabled = !!node.disabled;
        this.checkboxFlatNodeMap.set(flatNode, node);
        this.checkboxNestedNodeMap.set(node, flatNode);
        return flatNode;
    };
    checkboxSelection = new SelectionModel<CheckboxFlatNode>(true);
    checkboxControl = new FlatTreeControl<CheckboxFlatNode>(
        (node) => node.level,
        (node) => node.expandable,
    );
    private checkboxFlattener = new NzTreeFlattener<CheckboxTreeNode, CheckboxFlatNode>(
        this.checkboxTransformer,
        (node) => node.level,
        (node) => node.expandable,
        (node) => node.children,
    );
    checkboxDataSource = new NzTreeFlatDataSource(this.checkboxControl, this.checkboxFlattener);
    checkboxHasChild = (_: number, node: CheckboxFlatNode): boolean => node.expandable;

    private directoryTransformer = (node: DirectoryNode, level: number): DirectoryFlatNode => ({
        expandable: !!node.children && node.children.length > 0,
        name: node.name,
        level,
        disabled: !!node.disabled,
    });
    directorySelection = new SelectionModel<DirectoryFlatNode>();
    directoryControl = new FlatTreeControl<DirectoryFlatNode>(
        (node) => node.level,
        (node) => node.expandable,
    );
    private directoryFlattener = new NzTreeFlattener<DirectoryNode, DirectoryFlatNode>(
        this.directoryTransformer,
        (node) => node.level,
        (node) => node.expandable,
        (node) => node.children,
    );
    directoryDataSource = new NzTreeFlatDataSource(this.directoryControl, this.directoryFlattener);
    directoryHasChild = (_: number, node: DirectoryFlatNode): boolean => node.expandable;

    dynamicControl = new FlatTreeControl<DynamicFlatNode>(
        (node) => node.level,
        (node) => node.expandable,
    );
    dynamicDataSource = new DynamicDataSource(this.dynamicControl, TREE_DYNAMIC_DATA);
    dynamicHasChild = (_: number, node: DynamicFlatNode): boolean => node.expandable;

    editableTreeData: EditableTreeNode[] = JSON.parse(JSON.stringify(EDITABLE_DATA)) as EditableTreeNode[];
    private editableFlatNodeMap = new Map<EditableFlatNode, EditableTreeNode>();
    private editableNestedNodeMap = new Map<EditableTreeNode, EditableFlatNode>();
    editableSelection = new SelectionModel<EditableFlatNode>(true);
    private editableTransformer = (node: EditableTreeNode, level: number): EditableFlatNode => {
        const existingNode = this.editableNestedNodeMap.get(node);
        const flatNode =
            existingNode && existingNode.key === node.key
                ? existingNode
                : {
                      expandable: !!node.children && node.children.length > 0,
                      name: node.name,
                      key: node.key,
                      level,
                  };
        flatNode.name = node.name;
        this.editableFlatNodeMap.set(flatNode, node);
        this.editableNestedNodeMap.set(node, flatNode);
        return flatNode;
    };
    editableControl = new FlatTreeControl<EditableFlatNode>(
        (node) => node.level,
        (node) => node.expandable,
    );
    private editableFlattener = new NzTreeFlattener<EditableTreeNode, EditableFlatNode>(
        this.editableTransformer,
        (node) => node.level,
        (node) => node.expandable,
        (node) => node.children,
    );
    editableDataSource = new NzTreeFlatDataSource(this.editableControl, this.editableFlattener);
    editableHasChild = (_: number, node: EditableFlatNode): boolean => node.expandable;
    editableHasNoContent = (_: number, node: EditableFlatNode): boolean => node.name === '';
    trackByEditable = (_: number, node: EditableFlatNode): string => `${node.key}-${node.name}`;

    private lineTransformer = (node: LineTreeNode, level: number): LineFlatNode => ({
        expandable: !!node.children && node.children.length > 0,
        name: node.name,
        level,
    });
    showLeafIcon = false;
    lineControl = new FlatTreeControl<LineFlatNode>(
        (node) => node.level,
        (node) => node.expandable,
    );
    private lineFlattener = new NzTreeFlattener<LineTreeNode, LineFlatNode>(
        this.lineTransformer,
        (node) => node.level,
        (node) => node.expandable,
        (node) => node.children,
    );
    lineDataSource = new NzTreeFlatDataSource(this.lineControl, this.lineFlattener);
    lineHasChild = (_: number, node: LineFlatNode): boolean => node.expandable;

    private searchFlatNodeMap = new Map<SearchFlatNode, SearchTreeNode>();
    private searchNestedNodeMap = new Map<SearchTreeNode, SearchFlatNode>();
    private searchExpandedNodes: SearchTreeNode[] = [];
    searchValue = '';
    private searchOriginData$ = new BehaviorSubject<SearchTreeNode[]>(SEARCH_DATA);
    searchValue$ = new BehaviorSubject<string>('');
    private searchTransformer = (node: SearchTreeNode, level: number): SearchFlatNode => {
        const existingNode = this.searchNestedNodeMap.get(node);
        const flatNode =
            existingNode && existingNode.name === node.name
                ? existingNode
                : {
                      expandable: !!node.children && node.children.length > 0,
                      name: node.name,
                      level,
                  };
        this.searchFlatNodeMap.set(flatNode, node);
        this.searchNestedNodeMap.set(node, flatNode);
        return flatNode;
    };
    searchControl = new FlatTreeControl<SearchFlatNode, SearchTreeNode>(
        (node) => node.level,
        (node) => node.expandable,
        {
            trackBy: (flatNode) => this.searchFlatNodeMap.get(flatNode)!,
        },
    );
    private searchFlattener = new NzTreeFlattener<SearchTreeNode, SearchFlatNode, SearchTreeNode>(
        this.searchTransformer,
        (node) => node.level,
        (node) => node.expandable,
        (node) => node.children,
    );
    searchDataSource = new NzTreeFlatDataSource(this.searchControl, this.searchFlattener);
    filteredData$: Observable<FilteredTreeResult> = combineLatest([
        this.searchOriginData$,
        this.searchValue$.pipe(
            auditTime(300),
            map((value) => (this.searchValue = value)),
        ),
    ]).pipe(map(([data, value]) => (value ? filterTreeData(data, value) : new FilteredTreeResult(data))));
    searchHasChild = (_: number, node: SearchFlatNode): boolean => node.expandable;

    private virtualTransformer = (node: VirtualTreeNode, level: number): VirtualFlatNode => ({
        expandable: !!node.children && node.children.length > 0,
        name: node.name,
        level,
    });
    virtualControl = new FlatTreeControl<VirtualFlatNode>(
        (node) => node.level,
        (node) => node.expandable,
    );
    private virtualFlattener = new NzTreeFlattener<VirtualTreeNode, VirtualFlatNode>(
        this.virtualTransformer,
        (node) => node.level,
        (node) => node.expandable,
        (node) => node.children,
    );
    virtualDataSource = new NzTreeFlatDataSource(this.virtualControl, this.virtualFlattener);
    virtualHasChild = (_: number, node: VirtualFlatNode): boolean => node.expandable;

    constructor() {
        this.basicDataSource.setData(BASIC_DATA);
        this.basicControl.expandAll();

        this.checkboxDataSource.setData(CHECKBOX_DATA);

        this.directoryDataSource.setData(DIRECTORY_DATA);

        this.refreshEditableTree();
        this.editableControl.expandAll();

        this.lineDataSource.setData(LINE_DATA);
        this.lineControl.expandAll();

        this.searchDataSource.setData(SEARCH_DATA);

        this.virtualDataSource.setData(VIRTUAL_DATA);
        this.virtualControl.expandAll();

        this.filteredData$.subscribe((result) => {
            this.searchDataSource.setData(result.treeData);

            if (this.searchValue) {
                if (this.searchExpandedNodes.length === 0) {
                    this.searchExpandedNodes = this.searchControl.expansionModel.selected;
                    this.searchControl.expansionModel.clear();
                }
                this.searchControl.expansionModel.select(...result.needsToExpanded);
            } else if (this.searchExpandedNodes.length) {
                this.searchControl.expansionModel.clear();
                this.searchControl.expansionModel.select(...this.searchExpandedNodes);
                this.searchExpandedNodes = [];
            }
        });
    }

    ngAfterViewInit(): void {
        setTimeout(() => {
            const vegetables = this.getDirectoryNode('Vegetables');
            if (vegetables) {
                this.directoryControl.expand(vegetables);
            }
        }, 300);
    }

    toggleLeaf(node: CheckboxFlatNode): void {
        this.checkboxSelection.toggle(node);
        this.checkAllParentsSelection(node);
    }

    toggleParent(node: CheckboxFlatNode): void {
        this.checkboxSelection.toggle(node);
        const descendants = this.checkboxControl.getDescendants(node);
        if (this.checkboxSelection.isSelected(node)) {
            this.checkboxSelection.select(...descendants);
        } else {
            this.checkboxSelection.deselect(...descendants);
        }
        this.checkAllParentsSelection(node);
    }

    descendantsAllSelected(node: CheckboxFlatNode): boolean {
        const descendants = this.checkboxControl.getDescendants(node);
        return descendants.length > 0 && descendants.every((child) => this.checkboxSelection.isSelected(child));
    }

    descendantsPartiallySelected(node: CheckboxFlatNode): boolean {
        const descendants = this.checkboxControl.getDescendants(node);
        const someSelected = descendants.some((child) => this.checkboxSelection.isSelected(child));
        return someSelected && !this.descendantsAllSelected(node);
    }

    addEditableNode(node: EditableFlatNode): void {
        const parentNode = this.editableFlatNodeMap.get(node);
        if (!parentNode) {
            return;
        }
        parentNode.children = parentNode.children || [];
        parentNode.children.push({
            name: '',
            key: `${parentNode.key}-${parentNode.children.length}`,
        });
        this.refreshEditableTree();
        this.editableControl.expand(node);
    }

    saveEditableNode(node: EditableFlatNode, value: string): void {
        const nestedNode = this.editableFlatNodeMap.get(node);
        if (!nestedNode) {
            return;
        }
        nestedNode.name = value;
        this.refreshEditableTree();
    }

    deleteNode(node: EditableFlatNode): void {
        const originNode = this.editableFlatNodeMap.get(node);
        if (!originNode) {
            return;
        }
        const parentNode = this.findEditableParentNode(originNode);
        if (parentNode && parentNode.children) {
            parentNode.children = parentNode.children.filter((child) => child !== originNode);
        } else {
            this.editableTreeData = this.editableTreeData.filter((child) => child !== originNode);
        }
        this.refreshEditableTree();
    }

    private checkAllParentsSelection(node: CheckboxFlatNode): void {
        let parent = this.getCheckboxParentNode(node);
        while (parent) {
            this.checkRootNodeSelection(parent);
            parent = this.getCheckboxParentNode(parent);
        }
    }

    private checkRootNodeSelection(node: CheckboxFlatNode): void {
        const nodeSelected = this.checkboxSelection.isSelected(node);
        const descendants = this.checkboxControl.getDescendants(node);
        const allSelected =
            descendants.length > 0 && descendants.every((child) => this.checkboxSelection.isSelected(child));
        if (nodeSelected && !allSelected) {
            this.checkboxSelection.deselect(node);
        } else if (!nodeSelected && allSelected) {
            this.checkboxSelection.select(node);
        }
    }

    private getCheckboxParentNode(node: CheckboxFlatNode): CheckboxFlatNode | null {
        const currentLevel = node.level;
        if (currentLevel < 1) {
            return null;
        }
        const startIndex = this.checkboxControl.dataNodes.indexOf(node) - 1;
        for (let i = startIndex; i >= 0; i -= 1) {
            const currentNode = this.checkboxControl.dataNodes[i];
            if (currentNode.level < currentLevel) {
                return currentNode;
            }
        }
        return null;
    }

    private refreshEditableTree(): void {
        this.editableDataSource.setData(this.editableTreeData);
    }

    private findEditableParentNode(target: EditableTreeNode): EditableTreeNode | null {
        const stack = [...this.editableTreeData];
        while (stack.length) {
            const node = stack.pop()!;
            if (node.children) {
                if (node.children.includes(target)) {
                    return node;
                }
                stack.push(...node.children);
            }
        }
        return null;
    }

    private getDirectoryNode(name: string): DirectoryFlatNode | null {
        return this.directoryControl.dataNodes.find((node) => node.name === name) ?? null;
    }
}
