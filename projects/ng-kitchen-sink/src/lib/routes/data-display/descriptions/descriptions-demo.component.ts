import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDescriptionsModule, NzDescriptionsSize } from 'ng-zorro-antd/descriptions';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzRadioModule } from 'ng-zorro-antd/radio';

@Component({
    selector: 'nz-demo-descriptions-examples',
    imports: [FormsModule, NzBadgeModule, NzButtonModule, NzDescriptionsModule, NzGridModule, NzRadioModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-descriptions nzTitle="User Info">
                    <nz-descriptions-item nzTitle="UserName">Zhou Maomao</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Telephone">18100000000</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Live">Hangzhou, Zhejiang</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Remark">Empty</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Address">
                        No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China
                    </nz-descriptions-item>
                </nz-descriptions>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Bordered</h2>

                <nz-descriptions
                    nzTitle="User Info"
                    nzBordered>
                    <nz-descriptions-item nzTitle="Product">Cloud Database</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Billing Mode">Prepaid</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Automatic Renewal">YES</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Order Time">2018-04-24 18:00:00</nz-descriptions-item>

                    <nz-descriptions-item
                        nzTitle="Usage Time"
                        [nzSpan]="2">
                        2018-04-24 18:00:00 To 2019-04-24 18:00:00
                    </nz-descriptions-item>

                    <nz-descriptions-item
                        nzTitle="Status"
                        [nzSpan]="3">
                        <nz-badge
                            nzStatus="processing"
                            nzText="Running"></nz-badge>
                    </nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Negotiated Amount">$80.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Discount">$20.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Official Receipts">$60.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Config Info">
                        Data disk type: MongoDB
                        <br />
                        Database version: 3.4
                        <br />
                        Package: dds.mongo.mid
                        <br />
                        Storage space: 10 GB
                        <br />
                        Replication_factor:3
                        <br />
                        Region: East China 1
                        <br />
                    </nz-descriptions-item>
                </nz-descriptions>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Size</h2>

                <nz-radio-group [(ngModel)]="size">
                    <label
                        nz-radio
                        nzValue="default">
                        default
                    </label>

                    <label
                        nz-radio
                        nzValue="middle">
                        middle
                    </label>

                    <label
                        nz-radio
                        nzValue="small">
                        small
                    </label>
                </nz-radio-group>

                <br />
                <br />

                <nz-descriptions
                    nzTitle="Custom Size"
                    [nzExtra]="extraTpl"
                    nzBordered
                    [nzSize]="size">
                    <nz-descriptions-item nzTitle="Product">Cloud Database</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Billing">Prepaid</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Time">18:00:00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Amount">$80.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Discount">$20.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Official">$60.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Config Info">
                        Data disk type: MongoDB
                        <br />
                        Database version: 3.4
                        <br />
                        Package: dds.mongo.mid
                        <br />
                        Storage space: 10 GB
                        <br />
                        Replication_factor:3
                        <br />
                        Region: East China 1
                        <br />
                    </nz-descriptions-item>
                </nz-descriptions>

                <br />

                <nz-descriptions
                    nzTitle="Custom Size"
                    [nzSize]="size"
                    [nzExtra]="extraTpl">
                    <nz-descriptions-item nzTitle="Product">Cloud Database</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Billing">Prepaid</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Time">18:00:00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Amount">$80.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Discount">$20.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Official">$60.00</nz-descriptions-item>
                </nz-descriptions>

                <ng-template #extraTpl>
                    <button
                        nz-button
                        nzType="primary">
                        Edit
                    </button>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Responsive</h2>

                <nz-descriptions
                    nzTitle="Responsive Descriptions"
                    nzBordered
                    [nzColumn]="{ xxl: 4, xl: 3, lg: 3, md: 3, sm: 2, xs: 1 }">
                    <nz-descriptions-item nzTitle="Product">Cloud Database</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Billing">Prepaid</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Time">18:00:00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Amount">$80.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Discount">$20.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Official">$60.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Config Info">
                        Data disk type: MongoDB
                        <br />
                        Database version: 3.4
                        <br />
                        Package: dds.mongo.mid
                        <br />
                        Storage space: 10 GB
                        <br />
                        Replication_factor:3
                        <br />
                        Region: East China 1
                        <br />
                    </nz-descriptions-item>
                </nz-descriptions>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Vertical</h2>

                <nz-descriptions
                    nzTitle="User Info"
                    nzLayout="vertical">
                    <nz-descriptions-item nzTitle="UserName">Zhou Maomao</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Telephone">1810000000</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Live">Hangzhou, Zhejiang</nz-descriptions-item>

                    <nz-descriptions-item
                        nzTitle="Address"
                        [nzSpan]="2">
                        No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China
                    </nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Remark">empty</nz-descriptions-item>
                </nz-descriptions>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Vertical Bordered</h2>

                <nz-descriptions
                    nzTitle="User Info"
                    nzBordered
                    nzLayout="vertical">
                    <nz-descriptions-item nzTitle="Product">Cloud Database</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Billing Mode">Prepaid</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Automatic Renewal">YES</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Order Time">2018-04-24 18:00:00</nz-descriptions-item>

                    <nz-descriptions-item
                        nzTitle="Usage Time"
                        [nzSpan]="2">
                        2018-04-24 18:00:00 To 2019-04-24 18:00:00
                    </nz-descriptions-item>

                    <nz-descriptions-item
                        nzTitle="Status"
                        [nzSpan]="3">
                        <nz-badge
                            nzStatus="processing"
                            nzText="Running"></nz-badge>
                    </nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Negotiated Amount">$80.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Discount">$20.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Official Receipts">$60.00</nz-descriptions-item>

                    <nz-descriptions-item nzTitle="Config Info">
                        Data disk type: MongoDB
                        <br />
                        Database version: 3.4
                        <br />
                        Package: dds.mongo.mid
                        <br />
                        Storage space: 10 GB
                        <br />
                        Replication_factor:3
                        <br />
                        Region: East China 1
                        <br />
                    </nz-descriptions-item>
                </nz-descriptions>
            </div>
        </div>
    `,
    styles: [
        `
            nz-descriptions {
                margin-bottom: 16px;
            }
        `,
    ],
})
export class NzDescriptionsDemoComponent {
    size: NzDescriptionsSize = 'default';
}
