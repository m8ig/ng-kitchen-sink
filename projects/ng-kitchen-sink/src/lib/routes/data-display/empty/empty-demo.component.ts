import { Component, TemplateRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCascaderModule } from 'ng-zorro-antd/cascader';
import { NzConfigService } from 'ng-zorro-antd/core/config';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTransferModule } from 'ng-zorro-antd/transfer';
import { NzTreeSelectModule } from 'ng-zorro-antd/tree-select';

@Component({
    selector: 'nz-demo-empty-examples',
    imports: [
        FormsModule,
        NzButtonModule,
        NzCascaderModule,
        NzDividerModule,
        NzEmptyModule,
        NzGridModule,
        NzIconModule,
        NzListModule,
        NzSelectModule,
        NzSwitchModule,
        NzTableModule,
        NzTransferModule,
        NzTreeSelectModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-empty></nz-empty>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Simple Image</h2>

                <nz-empty nzNotFoundImage="simple"></nz-empty>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>No Description</h2>

                <nz-empty [nzNotFoundContent]="null"></nz-empty>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Customize</h2>

                <nz-empty
                    nzNotFoundImage="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
                    [nzNotFoundContent]="customContent"
                    [nzNotFoundFooter]="customFooter"></nz-empty>

                <ng-template #customContent>
                    <span>
                        Customize
                        <a href="#API">Description</a>
                    </span>
                </ng-template>

                <ng-template #customFooter>
                    <button
                        nz-button
                        nzType="primary"
                        (click)="handleCreate()">
                        Create Now
                    </button>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Global Config</h2>

                <nz-switch
                    [nzUnCheckedChildren]="'default'"
                    [nzCheckedChildren]="'customize'"
                    [(ngModel)]="customize"
                    (ngModelChange)="onConfigChange()"></nz-switch>

                <nz-divider></nz-divider>

                <h3>Select</h3>

                <nz-select style="width: 200px;"></nz-select>

                <h3>TreeSelect</h3>

                <nz-tree-select style="width: 200px;"></nz-tree-select>

                <h3>Cascader</h3>

                <nz-cascader
                    style="width: 200px;"
                    [nzShowSearch]="true"
                    [nzOptions]="[]"></nz-cascader>

                <h3>Transfer</h3>

                <nz-transfer></nz-transfer>

                <h3>Table</h3>

                <nz-table [nzData]="[]">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Age</th>
                        </tr>
                    </thead>
                    <tbody></tbody>
                </nz-table>

                <h3>List</h3>

                <nz-list [nzDataSource]="[]"></nz-list>

                <ng-template
                    #customTpl
                    let-name>
                    <div class="config-empty">
                        <nz-icon
                            nzType="smile"
                            style="font-size: 20px;"></nz-icon>
                        <p>Data Not Found in {{ name }}</p>
                    </div>
                </ng-template>
            </div>
        </div>
    `,
    styles: [
        `
            .config-empty {
                text-align: center;
            }
        `,
    ],
})
export class NzEmptyDemoComponent {
    // TemplateRef<any> to align with NzConfigService empty configuration expectations.
    @ViewChild('customTpl', { static: false }) customTpl?: TemplateRef<any>; // eslint-disable-line @typescript-eslint/no-explicit-any

    customize = false;

    constructor(private readonly nzConfigService: NzConfigService) {}

    handleCreate(): void {
        console.log('clicked');
    }

    onConfigChange(): void {
        if (this.customize) {
            this.nzConfigService.set('empty', { nzDefaultEmptyContent: this.customTpl });
        } else {
            this.nzConfigService.set('empty', { nzDefaultEmptyContent: undefined });
        }
    }
}
