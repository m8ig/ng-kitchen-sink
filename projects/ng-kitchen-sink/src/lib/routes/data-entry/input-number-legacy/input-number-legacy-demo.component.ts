import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputNumberLegacyModule } from 'ng-zorro-antd/input-number-legacy';
import { NzSpaceModule } from 'ng-zorro-antd/space';
import { NzGridModule } from 'ng-zorro-antd/grid';

@Component({
    selector: 'nz-demo-input-number-legacy-examples',
    imports: [FormsModule, NzIconModule, NzInputNumberLegacyModule, NzSpaceModule, NzGridModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-input-number
                    [(ngModel)]="basicValue"
                    [nzMin]="1"
                    [nzMax]="10"
                    [nzStep]="1"></nz-input-number>

                <nz-input-number
                    nzDisabled
                    [nzStep]="1"></nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Size</h2>

                <nz-input-number
                    nzSize="large"
                    [ngModel]="3"></nz-input-number>

                <nz-input-number [ngModel]="3"></nz-input-number>

                <nz-input-number
                    nzSize="small"
                    [ngModel]="3"></nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Precision</h2>

                <nz-input-number
                    nzStep="0.1"
                    [nzPrecision]="2"
                    [(ngModel)]="precisionValue"></nz-input-number>

                <nz-input-number
                    nzStep="1"
                    [nzPrecision]="0"
                    [(ngModel)]="precisionValue"></nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Formatter</h2>

                <nz-input-number-group nzPrefix="￥">
                    <nz-input-number
                        [(ngModel)]="dollarValue"
                        [nzFormatter]="formatterDollar"
                        [nzParser]="parserDollar"
                        [nzStep]="100"></nz-input-number>
                </nz-input-number-group>

                <nz-input-number-group nzSuffix="%">
                    <nz-input-number
                        [(ngModel)]="percentValue"
                        nzMin="0"
                        nzMax="100"
                        [nzFormatter]="formatterPercent"
                        [nzParser]="parserPercent"></nz-input-number>
                </nz-input-number-group>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Prefix / Add-on</h2>

                <nz-space
                    nzDirection="vertical"
                    style="width: 100%">
                    <nz-input-number-group
                        *nzSpaceItem
                        nzPrefix="￥"
                        style="width: 100%">
                        <nz-input-number [nzStep]="1"></nz-input-number>
                    </nz-input-number-group>

                    <nz-input-number-group
                        *nzSpaceItem
                        nzAddOnBeforeIcon="user"
                        nzPrefix="￥"
                        style="width: 100%">
                        <nz-input-number [nzStep]="1"></nz-input-number>
                    </nz-input-number-group>

                    <nz-input-number-group
                        *nzSpaceItem
                        nzPrefix="￥"
                        style="width: 100%">
                        <nz-input-number
                            nzDisabled
                            [nzStep]="1"></nz-input-number>
                    </nz-input-number-group>
                </nz-space>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Status</h2>

                <nz-input-number
                    nzStatus="error"
                    [style.width.%]="100"></nz-input-number>

                <nz-input-number
                    nzStatus="warning"
                    [style.width.%]="100"></nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Borderless</h2>

                <nz-input-number
                    nzBorderless
                    [ngModel]="3"></nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Digit Control</h2>

                <nz-input-number
                    [(ngModel)]="digitValue"
                    nzStep="0.1"
                    nzMin="0"
                    nzMax="10"></nz-input-number>
            </div>
        </div>
    `,
    styles: [
        `
            nz-input-number {
                margin-right: 8px;
                margin-bottom: 8px;
            }
        `,
    ],
})
export class NzInputNumberLegacyDemoComponent {
    basicValue = 3;
    precisionValue = 2.3;
    dollarValue = 1000;
    percentValue = 30;
    digitValue = 0.5;

    formatterDollar = (value: number): string => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    parserDollar = (value: string): string => value?.replace(/\$\s?|(,*)/g, '');
    formatterPercent = (value: number): string => `${value}%`;
    parserPercent = (value: string): string => value?.replace('%', '');
}
