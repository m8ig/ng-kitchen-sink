import { Component, OnInit } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzGridModule } from 'ng-zorro-antd/grid';
import {
    NzTableFilterFn,
    NzTableFilterList,
    NzTableModule,
    NzTableSortFn,
    NzTableSortOrder,
} from 'ng-zorro-antd/table';

interface BasicPerson {
    key: string;
    name: string;
    age: number;
    address: string;
}

interface SortFilterItem {
    name: string;
    age: number;
    address: string;
}

interface SortFilterColumn {
    name: string;
    sortOrder: NzTableSortOrder | null;
    sortFn: NzTableSortFn<SortFilterItem> | null;
    listOfFilter: NzTableFilterList;
    filterFn: NzTableFilterFn<SortFilterItem> | null;
    filterMultiple: boolean;
    sortDirections: NzTableSortOrder[];
}

interface MultipleSorterItem {
    name: string;
    chinese: number;
    math: number;
    english: number;
}

interface MultipleSorterColumn {
    title: string;
    compare: (a: MultipleSorterItem, b: MultipleSorterItem) => number;
    priority: boolean | number;
}

interface ResetFilterItem {
    name: string;
    age: number;
    address: string;
}

interface ResetFilterColumn {
    name: string;
    sortOrder: NzTableSortOrder | null;
    sortFn: NzTableSortFn<ResetFilterItem> | null;
    listOfFilter: NzTableFilterList;
    filterFn: NzTableFilterFn<ResetFilterItem> | null;
}

interface ColspanRowspanItem {
    key: string;
    name: string;
    age: number;
    tel: string;
    phone: number;
    address: string;
}

interface RowSelectionItem {
    id: number;
    name: string;
    age: number;
    address: string;
    disabled: boolean;
}

@Component({
    selector: 'nz-demo-table-examples',
    imports: [NzButtonModule, NzDividerModule, NzGridModule, NzTableModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="24"
                nzLg="12">
                <h2>Basic</h2>

                <nz-table
                    #basicTable
                    [nzData]="basicListOfData">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Address</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        @for (data of basicTable.data; track data) {
                            <tr>
                                <td>{{ data.name }}</td>
                                <td>{{ data.age }}</td>
                                <td>{{ data.address }}</td>
                                <td>
                                    <a>Action 一 {{ data.name }}</a>
                                    <nz-divider nzType="vertical"></nz-divider>
                                    <a>Delete</a>
                                </td>
                            </tr>
                        }
                    </tbody>
                </nz-table>
            </div>

            <div
                nz-col
                nzXs="24"
                nzLg="12">
                <h2>Bordered</h2>

                <nz-table
                    #borderedTable
                    nzBordered
                    nzFooter="Footer"
                    nzTitle="Header"
                    [nzData]="borderedData">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Address</th>
                        </tr>
                    </thead>

                    <tbody>
                        @for (data of borderedTable.data; track data) {
                            <tr>
                                <td>{{ data.name }}</td>
                                <td>{{ data.age }}</td>
                                <td>{{ data.address }}</td>
                            </tr>
                        }
                    </tbody>
                </nz-table>

                <nz-table
                    #outerBordered
                    nzOuterBordered
                    nzFooter="Footer"
                    nzTitle="Header"
                    [nzData]="borderedData">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Address</th>
                        </tr>
                    </thead>

                    <tbody>
                        @for (data of outerBordered.data; track data) {
                            <tr>
                                <td>{{ data.name }}</td>
                                <td>{{ data.age }}</td>
                                <td>{{ data.address }}</td>
                            </tr>
                        }
                    </tbody>
                </nz-table>
            </div>

            <div
                nz-col
                nzXs="24"
                nzLg="12">
                <h2>Size</h2>

                <h4>Middle size table</h4>

                <nz-table
                    #middleTable
                    nzSize="middle"
                    [nzData]="sizeData">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Address</th>
                        </tr>
                    </thead>

                    <tbody>
                        @for (data of middleTable.data; track data) {
                            <tr>
                                <td>{{ data.name }}</td>
                                <td>{{ data.age }}</td>
                                <td>{{ data.address }}</td>
                            </tr>
                        }
                    </tbody>
                </nz-table>

                <h4>Small size table</h4>

                <nz-table
                    #smallTable
                    nzSize="small"
                    [nzData]="sizeData">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Address</th>
                        </tr>
                    </thead>

                    <tbody>
                        @for (data of smallTable.data; track data) {
                            <tr>
                                <td>{{ data.name }}</td>
                                <td>{{ data.age }}</td>
                                <td>{{ data.address }}</td>
                            </tr>
                        }
                    </tbody>
                </nz-table>
            </div>

            <div
                nz-col
                nzXs="24"
                nzLg="12">
                <h2>Sort & Filter</h2>

                <nz-table
                    #filterTable
                    [nzData]="sortFilterData"
                    nzTableLayout="fixed">
                    <thead>
                        <tr>
                            @for (column of sortFilterColumns; track column) {
                                <th
                                    [nzSortOrder]="column.sortOrder"
                                    [nzSortFn]="column.sortFn"
                                    [nzSortDirections]="column.sortDirections"
                                    [nzFilterMultiple]="column.filterMultiple"
                                    [nzFilters]="column.listOfFilter"
                                    [nzFilterFn]="column.filterFn">
                                    {{ column.name }}
                                </th>
                            }
                        </tr>
                    </thead>

                    <tbody>
                        @for (data of filterTable.data; track data) {
                            <tr>
                                <td>{{ data.name }}</td>
                                <td>{{ data.age }}</td>
                                <td>{{ data.address }}</td>
                            </tr>
                        }
                    </tbody>
                </nz-table>
            </div>

            <div
                nz-col
                nzXs="24"
                nzLg="12">
                <h2>Multiple Sorter</h2>
                <nz-table
                    #sortTable
                    [nzData]="multipleSorterData"
                    nzTableLayout="fixed">
                    <thead>
                        <tr>
                            @for (column of multipleSorterColumns; track column) {
                                <th
                                    [nzSortFn]="column.compare"
                                    [nzSortPriority]="column.priority">
                                    {{ column.title }}
                                </th>
                            }
                        </tr>
                    </thead>

                    <tbody>
                        @for (data of sortTable.data; track data) {
                            <tr>
                                <td>{{ data.name }}</td>
                                <td>{{ data.chinese }}</td>
                                <td>{{ data.math }}</td>
                                <td>{{ data.english }}</td>
                            </tr>
                        }
                    </tbody>
                </nz-table>
            </div>

            <div
                nz-col
                nzXs="24"
                nzLg="12">
                <h2>Reset Filters</h2>

                <div class="table-operations">
                    <button
                        nz-button
                        (click)="resetSortByAge()">
                        Sort age
                    </button>

                    <button
                        nz-button
                        (click)="resetFiltersOnly()">
                        Clear filters
                    </button>

                    <button
                        nz-button
                        (click)="resetSortAndFilters()">
                        Clear filters and sorters
                    </button>
                </div>

                <nz-table
                    #resetFilterTable
                    [nzData]="resetFilterData"
                    nzTableLayout="fixed">
                    <thead>
                        <tr>
                            @for (column of resetFilterColumns; track column.name) {
                                <th
                                    [(nzSortOrder)]="column.sortOrder"
                                    [nzSortFn]="column.sortFn"
                                    [nzFilters]="column.listOfFilter"
                                    [nzFilterFn]="column.filterFn">
                                    {{ column.name }}
                                </th>
                            }
                        </tr>
                    </thead>

                    <tbody>
                        @for (data of resetFilterTable.data; track data) {
                            <tr>
                                <td>{{ data.name }}</td>
                                <td>{{ data.age }}</td>
                                <td>{{ data.address }}</td>
                            </tr>
                        }
                    </tbody>
                </nz-table>
            </div>

            <div
                nz-col
                nzXs="24"
                nzLg="12">
                <h2>Colspan & Rowspan</h2>

                <nz-table
                    #colSpanTable
                    [nzData]="colspanRowspanData"
                    nzBordered>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th colspan="2">Home phone</th>
                            <th>Address</th>
                        </tr>
                    </thead>

                    <tbody>
                        @for (data of colSpanTable.data; track data; let i = $index) {
                            <tr>
                                <td>{{ data.name }}</td>

                                @switch (i) {
                                    @case (2) {
                                        <td>{{ data.age }}</td>
                                        <td rowspan="2">{{ data.tel }}</td>
                                        <td>{{ data.phone }}</td>
                                        <td>{{ data.address }}</td>
                                    }
                                    @case (3) {
                                        <td>{{ data.age }}</td>
                                        <td>{{ data.phone }}</td>
                                        <td>{{ data.address }}</td>
                                    }
                                    @case (4) {
                                        <td colspan="5">{{ data.age }}</td>
                                    }
                                    @default {
                                        <td>{{ data.age }}</td>
                                        <td>{{ data.tel }}</td>
                                        <td>{{ data.phone }}</td>
                                        <td>{{ data.address }}</td>
                                    }
                                }
                            </tr>
                        }
                    </tbody>
                </nz-table>
            </div>

            <div
                nz-col
                nzXs="24">
                <h2>Row Selection & Operation</h2>

                <div class="send-request">
                    <button
                        nz-button
                        nzType="primary"
                        [disabled]="rowSelectionCheckedIds.size === 0"
                        [nzLoading]="rowSelectionLoading"
                        (click)="onRowSelectionSendRequest()">
                        Send Request
                    </button>

                    <span>Selected {{ rowSelectionCheckedIds.size }} items</span>
                </div>

                <!-- <nz-table
                    #rowSelectionTable
                    nzShowPagination
                    nzShowSizeChanger
                    [nzData]="rowSelectionData"
                    (nzCurrentPageDataChange)="onRowSelectionCurrentPageDataChange($event)">
                    <thead>
                        <tr>
                            <th
                                [nzChecked]="rowSelectionChecked"
                                [nzIndeterminate]="rowSelectionIndeterminate"
                                nzLabel="Select all"
                                (nzCheckedChange)="onRowSelectionAllChecked($event)"></th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Address</th>
                        </tr>
                    </thead>

                    <tbody>
                        @for (data of rowSelectionTable.data; track data) {
                            <tr>
                                <td
                                    [nzChecked]="rowSelectionCheckedIds.has(data.id)"
                                    [nzDisabled]="data.disabled"
                                    [nzLabel]="data.name"
                                    (nzCheckedChange)="onRowSelectionItemChecked(data.id, $event)"></td>
                                <td>{{ data.name }}</td>
                                <td>{{ data.age }}</td>
                                <td>{{ data.address }}</td>
                            </tr>
                        }
                    </tbody>
                </nz-table> -->
            </div>
        </div>
    `,
    styles: [
        `
            .table-operations {
                margin-bottom: 16px;
            }
            .table-operations > button {
                margin-right: 8px;
            }
            .send-request {
                margin-bottom: 16px;
            }
            .send-request span {
                margin-left: 8px;
            }
        `,
    ],
})
export class NzTableDemoComponent implements OnInit {
    basicListOfData: BasicPerson[] = [
        {
            key: '1',
            name: 'John Brown',
            age: 32,
            address: 'New York No. 1 Lake Park',
        },
        {
            key: '2',
            name: 'Jim Green',
            age: 42,
            address: 'London No. 1 Lake Park',
        },
        {
            key: '3',
            name: 'Joe Black',
            age: 32,
            address: 'Sidney No. 1 Lake Park',
        },
    ];

    borderedData = [
        {
            name: 'John Brown',
            age: 32,
            address: 'New York No. 1 Lake Park',
        },
        {
            name: 'Jim Green',
            age: 42,
            address: 'London No. 1 Lake Park',
        },
        {
            name: 'Joe Black',
            age: 32,
            address: 'Sidney No. 1 Lake Park',
        },
    ];

    sizeData = [
        {
            name: 'John Brown',
            age: 32,
            address: 'New York No. 1 Lake Park',
        },
        {
            name: 'Jim Green',
            age: 42,
            address: 'London No. 1 Lake Park',
        },
        {
            name: 'Joe Black',
            age: 32,
            address: 'Sidney No. 1 Lake Park',
        },
    ];

    sortFilterColumns: SortFilterColumn[] = [
        {
            name: 'Name',
            sortOrder: null,
            sortFn: (a: SortFilterItem, b: SortFilterItem) => a.name.localeCompare(b.name),
            sortDirections: ['ascend', 'descend', null],
            filterMultiple: true,
            listOfFilter: [
                {
                    text: 'Joe',
                    value: 'Joe',
                },
                {
                    text: 'Jim',
                    value: 'Jim',
                    byDefault: true,
                },
            ],
            filterFn: (list: string[], item: SortFilterItem) => list.some((name) => item.name.indexOf(name) !== -1),
        },
        {
            name: 'Age',
            sortOrder: 'descend',
            sortFn: (a: SortFilterItem, b: SortFilterItem) => a.age - b.age,
            sortDirections: ['descend', null],
            listOfFilter: [],
            filterFn: null,
            filterMultiple: true,
        },
        {
            name: 'Address',
            sortOrder: null,
            sortDirections: ['ascend', 'descend', null],
            sortFn: (a: SortFilterItem, b: SortFilterItem) => a.address.length - b.address.length,
            filterMultiple: false,
            listOfFilter: [
                {
                    text: 'London',
                    value: 'London',
                },
                {
                    text: 'Sidney',
                    value: 'Sidney',
                },
            ],
            filterFn: (address: string, item: SortFilterItem) => item.address.indexOf(address) !== -1,
        },
    ];

    sortFilterData: SortFilterItem[] = [
        {
            name: 'John Brown',
            age: 32,
            address: 'New York No. 1 Lake Park',
        },
        {
            name: 'Jim Green',
            age: 42,
            address: 'London No. 1 Lake Park',
        },
        {
            name: 'Joe Black',
            age: 32,
            address: 'Sidney No. 1 Lake Park',
        },
        {
            name: 'Jim Red',
            age: 32,
            address: 'London No. 2 Lake Park',
        },
    ];

    multipleSorterColumns: MultipleSorterColumn[] = [
        {
            title: 'Name',
            compare: (a: MultipleSorterItem, b: MultipleSorterItem) => a.name.localeCompare(b.name),
            priority: false,
        },
        {
            title: 'Chinese Score',
            compare: (a: MultipleSorterItem, b: MultipleSorterItem) => a.chinese - b.chinese,
            priority: 3,
        },
        {
            title: 'Math Score',
            compare: (a: MultipleSorterItem, b: MultipleSorterItem) => a.math - b.math,
            priority: 2,
        },
        {
            title: 'English Score',
            compare: (a: MultipleSorterItem, b: MultipleSorterItem) => a.english - b.english,
            priority: 1,
        },
    ];

    multipleSorterData: MultipleSorterItem[] = [
        {
            name: 'John Brown',
            chinese: 98,
            math: 60,
            english: 70,
        },
        {
            name: 'Jim Green',
            chinese: 98,
            math: 66,
            english: 89,
        },
        {
            name: 'Joe Black',
            chinese: 98,
            math: 90,
            english: 70,
        },
        {
            name: 'Jim Red',
            chinese: 88,
            math: 99,
            english: 89,
        },
    ];

    resetFilterColumns: ResetFilterColumn[] = [
        {
            name: 'Name',
            sortOrder: null,
            sortFn: (a: ResetFilterItem, b: ResetFilterItem) => a.name.localeCompare(b.name),
            listOfFilter: [
                { text: 'Joe', value: 'Joe' },
                { text: 'Jim', value: 'Jim' },
            ],
            filterFn: (list: string[], item: ResetFilterItem) => list.some((name) => item.name.indexOf(name) !== -1),
        },
        {
            name: 'Age',
            sortOrder: null,
            sortFn: (a: ResetFilterItem, b: ResetFilterItem) => a.age - b.age,
            listOfFilter: [],
            filterFn: null,
        },
        {
            name: 'Address',
            sortFn: null,
            sortOrder: null,
            listOfFilter: [
                { text: 'London', value: 'London' },
                { text: 'Sidney', value: 'Sidney' },
            ],
            filterFn: (address: string, item: ResetFilterItem) => item.address.indexOf(address) !== -1,
        },
    ];

    resetFilterData: ResetFilterItem[] = [
        {
            name: 'John Brown',
            age: 32,
            address: 'New York No. 1 Lake Park',
        },
        {
            name: 'Jim Green',
            age: 42,
            address: 'London No. 1 Lake Park',
        },
        {
            name: 'Joe Black',
            age: 32,
            address: 'Sidney No. 1 Lake Park',
        },
        {
            name: 'Jim Red',
            age: 32,
            address: 'London No. 2 Lake Park',
        },
    ];

    colspanRowspanData: ColspanRowspanItem[] = [
        {
            key: '1',
            name: 'John Brown',
            age: 32,
            tel: '0571-22098909',
            phone: 18889898989,
            address: 'New York No. 1 Lake Park',
        },
        {
            key: '2',
            name: 'Jim Green',
            tel: '0571-22098333',
            phone: 18889898888,
            age: 42,
            address: 'London No. 1 Lake Park',
        },
        {
            key: '3',
            name: 'Joe Black',
            age: 32,
            tel: '0575-22098909',
            phone: 18900010002,
            address: 'Sidney No. 1 Lake Park',
        },
        {
            key: '4',
            name: 'Jim Red',
            age: 18,
            tel: '0575-22098909',
            phone: 18900010002,
            address: 'London No. 2 Lake Park',
        },
        {
            key: '5',
            name: 'Jake White',
            age: 18,
            tel: '0575-22098909',
            phone: 18900010002,
            address: 'Dublin No. 2 Lake Park',
        },
    ];

    rowSelectionChecked = false;
    rowSelectionLoading = false;
    rowSelectionIndeterminate = false;
    rowSelectionData: RowSelectionItem[] = [];
    rowSelectionCurrentPageData: RowSelectionItem[] = [];
    rowSelectionCheckedIds = new Set<number>();

    ngOnInit(): void {
        this.rowSelectionData = new Array(100).fill(0).map((_, index) => ({
            id: index,
            name: `Edward King ${index}`,
            age: 32,
            address: `London, Park Lane no. ${index}`,
            disabled: index % 2 === 0,
        }));
    }

    resetSortByAge(): void {
        this.resetFilterColumns.forEach((column) => {
            column.sortOrder = column.name === 'Age' ? 'descend' : null;
        });
    }

    resetFiltersOnly(): void {
        this.resetFilterColumns.forEach((column) => {
            if (column.name === 'Name') {
                column.listOfFilter = [
                    { text: 'Joe', value: 'Joe' },
                    { text: 'Jim', value: 'Jim' },
                ];
            } else if (column.name === 'Address') {
                column.listOfFilter = [
                    { text: 'London', value: 'London' },
                    { text: 'Sidney', value: 'Sidney' },
                ];
            }
        });
    }

    resetSortAndFilters(): void {
        this.resetFilterColumns.forEach((column) => {
            column.sortOrder = null;
        });
        this.resetFiltersOnly();
    }

    onRowSelectionCurrentPageDataChange(data: RowSelectionItem[]): void {
        this.rowSelectionCurrentPageData = data;
        this.refreshRowSelectionStatus();
    }

    onRowSelectionItemChecked(id: number, checked: boolean): void {
        if (checked) {
            this.rowSelectionCheckedIds.add(id);
        } else {
            this.rowSelectionCheckedIds.delete(id);
        }
        this.refreshRowSelectionStatus();
    }

    onRowSelectionAllChecked(checked: boolean): void {
        this.rowSelectionCurrentPageData
            .filter(({ disabled }) => !disabled)
            .forEach(({ id }) => {
                if (checked) {
                    this.rowSelectionCheckedIds.add(id);
                } else {
                    this.rowSelectionCheckedIds.delete(id);
                }
            });
        this.refreshRowSelectionStatus();
    }

    onRowSelectionSendRequest(): void {
        this.rowSelectionLoading = true;
        const selected = this.rowSelectionData.filter((item) => this.rowSelectionCheckedIds.has(item.id));
        console.log(selected);
        setTimeout(() => {
            this.rowSelectionCheckedIds.clear();
            this.refreshRowSelectionStatus();
            this.rowSelectionLoading = false;
        }, 1000);
    }

    private refreshRowSelectionStatus(): void {
        const selectableItems = this.rowSelectionCurrentPageData.filter(({ disabled }) => !disabled);
        this.rowSelectionChecked = selectableItems.every(({ id }) => this.rowSelectionCheckedIds.has(id));
        this.rowSelectionIndeterminate =
            selectableItems.some(({ id }) => this.rowSelectionCheckedIds.has(id)) && !this.rowSelectionChecked;
    }
}
