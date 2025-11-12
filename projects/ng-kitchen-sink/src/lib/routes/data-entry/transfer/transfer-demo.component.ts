import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzInputModule } from 'ng-zorro-antd/input';
import { TransferChange, TransferDirection, TransferItem, NzTransferModule } from 'ng-zorro-antd/transfer';

interface PersonItem extends TransferItem {
    description: string;
}

// Combined transfer demos pulled from the upstream ng-zorro project templates.

@Component({
    selector: 'nz-demo-transfer-examples',
    imports: [
        CommonModule,
        FormsModule,
        NzButtonModule,
        NzCheckboxModule,
        NzGridModule,
        NzInputModule,
        NzTransferModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzSpan="24">
                <h2>Basic</h2>

                <nz-transfer
                    [nzDataSource]="list"
                    [(ngModel)]="targetKeys"
                    (nzChange)="handleChange($event)"
                    (nzSelectChange)="handleSelectChange($event)"></nz-transfer>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Searchable</h2>

                <nz-transfer
                    nzShowSearch
                    [nzFilterOption]="filterOption"
                    [nzDataSource]="searchList"
                    [(ngModel)]="searchTargetKeys"></nz-transfer>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>One Way</h2>

                <nz-transfer
                    nzOneWay
                    [nzDataSource]="oneWayList"
                    [(ngModel)]="oneWayTargetKeys"></nz-transfer>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Custom Item</h2>

                <nz-transfer
                    [nzDataSource]="customList"
                    [(ngModel)]="customTargetKeys"
                    (nzChange)="log($event)">
                    <ng-template
                        #nzRender
                        let-item>
                        {{ item.title }}
                        <span class="item-desc">{{ item.description }}</span>
                    </ng-template>
                </nz-transfer>
            </div>
        </div>
    `,
    styles: [
        `
            nz-transfer {
                margin-bottom: 24px;
            }
            .item-desc {
                color: rgba(0, 0, 0, 0.45);
                margin-left: 8px;
            }
            .advanced-controls {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 12px;
            }
            .item-list {
                list-style: none;
                padding: 0;
                margin: 0;
            }
        `,
    ],
})
export class NzTransferDemoComponent {
    list: TransferItem[] = this.generateData();
    targetKeys = this.list.filter((item) => item.direction === 'right').map((item) => `${item['key']}`);

    searchList: TransferItem[] = this.generateData();
    searchTargetKeys: string[] = [];

    oneWayList: TransferItem[] = this.generateData();
    oneWayTargetKeys: string[] = [];

    customList: PersonItem[] = this.generateData().map((item) => ({
        ...item,
        description: `Description of ${item.title}`,
    }));
    customTargetKeys: string[] = [];

    advancedList: TransferItem[] = this.generateData();
    advancedTargetKeys: string[] = [];
    advancedDisabled = false;

    filterOption = (inputValue: string, item: TransferItem): boolean =>
        item.title.toLowerCase().includes(inputValue.toLowerCase());

    generateData(): TransferItem[] {
        const ret: TransferItem[] = [];
        for (let i = 0; i < 20; i += 1) {
            ret.push({
                key: `${i}`,
                title: `content${i + 1}`,
                description: `description of content${i + 1}`,
                disabled: i % 3 === 0,
                direction: i % 2 === 0 ? 'right' : 'left',
            });
        }
        return ret;
    }

    handleChange({ from, to, list }: TransferChange): void {
        console.log('Transfer change', from, to, list);
    }

    handleSelectChange(event: { direction: TransferDirection; checked: boolean; list: TransferItem[] }): void {
        console.log('Select change', event);
    }

    log(event: unknown): void {
        console.log('Transfer event', event);
    }

    reloadData(): void {
        this.advancedList = this.generateData();
        this.advancedTargetKeys = [];
    }
}
