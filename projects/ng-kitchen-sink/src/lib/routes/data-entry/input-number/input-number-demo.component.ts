import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSpaceModule } from 'ng-zorro-antd/space';
import { NzGridModule } from 'ng-zorro-antd/grid';

@Component({
    selector: 'nz-demo-input-number-examples',
    imports: [
        FormsModule,
        NzButtonModule,
        NzCheckboxModule,
        NzIconModule,
        NzInputNumberModule,
        NzSelectModule,
        NzSpaceModule,
        NzGridModule,
    ],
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
                    [nzMax]="10"></nz-input-number>

                <nz-input-number
                    [(ngModel)]="basicValue"
                    nzSize="large"></nz-input-number>

                <nz-input-number
                    [(ngModel)]="basicValue"
                    nzSize="small"></nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Digits</h2>

                <nz-input-number
                    nzStep="0.1"
                    [nzPrecision]="2"
                    [(ngModel)]="digitValue"></nz-input-number>

                <nz-input-number
                    nzStep="0.01"
                    [nzPrecision]="3"
                    [(ngModel)]="digitValue"></nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Formatter</h2>

                <nz-input-number
                    [(ngModel)]="dollarValue"
                    [nzFormatter]="formatterDollar"
                    [nzParser]="parserDollar"></nz-input-number>

                <nz-input-number
                    [(ngModel)]="percentValue"
                    [nzFormatter]="formatterPercent"
                    [nzParser]="parserPercent"
                    nzMin="0"
                    nzMax="100"></nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Prefix &amp; Icon</h2>

                <nz-input-number
                    nzPrefix="￥"
                    [style.width.%]="100"></nz-input-number>

                <nz-input-number [style.width.%]="100">
                    <span nzInputPrefix>￥</span>
                </nz-input-number>

                <nz-input-number [style.width.%]="100">
                    <nz-icon
                        nzInputAddonBefore
                        nzType="user"></nz-icon>
                    <span nzInputPrefix>￥</span>
                </nz-input-number>

                <nz-input-number
                    nzPrefix="￥"
                    nzDisabled
                    [style.width.%]="100"></nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Handler Icons</h2>

                <nz-input-number [(ngModel)]="handlerValue">
                    <nz-icon
                        nzInputNumberUpIcon
                        nzType="arrow-up"></nz-icon>

                    <nz-icon
                        nzInputNumberDownIcon
                        nzType="arrow-down"></nz-icon>
                </nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Keyboard Toggle</h2>

                <nz-input-number
                    [(ngModel)]="keyboardValue"
                    [nzKeyboard]="keyboardEnabled"
                    nzMin="1"
                    nzMax="10"></nz-input-number>

                <label
                    nz-checkbox
                    [(ngModel)]="keyboardEnabled">
                    Toggle Keyboard
                </label>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Disabled &amp; Readonly</h2>

                <nz-input-number nzDisabled></nz-input-number>

                <nz-input-number
                    [ngModel]="8"
                    [nzReadOnly]="true"></nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Out of Range</h2>

                <nz-input-number
                    [(ngModel)]="outOfRangeValue"
                    nzMin="1"
                    nzMax="10"></nz-input-number>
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

                <nz-input-number
                    nzStatus="error"
                    [style.width.%]="100">
                    <nz-icon
                        nzInputPrefix
                        nzType="clock-circle"></nz-icon>
                </nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Variant</h2>

                <nz-space
                    nzDirection="vertical"
                    style="width: 100%">
                    <nz-input-number
                        *nzSpaceItem
                        [ngModel]="variantValue"></nz-input-number>

                    <nz-input-number
                        *nzSpaceItem
                        nzVariant="filled"
                        [ngModel]="variantValue"></nz-input-number>

                    <nz-input-number
                        *nzSpaceItem
                        nzVariant="borderless"
                        [ngModel]="variantValue"></nz-input-number>

                    <nz-input-number
                        *nzSpaceItem
                        nzVariant="underlined"
                        [ngModel]="variantValue"></nz-input-number>
                </nz-space>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Add-on</h2>

                <nz-input-number
                    nzAddonBefore="-"
                    nzAddonAfter="+"
                    [(ngModel)]="addonNumber"></nz-input-number>

                <nz-input-number [(ngModel)]="addonNumber">
                    <span nzInputAddonBefore>Min</span>
                    <span nzInputAddonAfter>Max</span>
                </nz-input-number>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Digit Control</h2>

                <nz-input-number
                    nzStep="0.0001"
                    nzMin="-100"
                    nzMax="100"
                    [nzPrecision]="4"
                    [(ngModel)]="precisionValue"></nz-input-number>
            </div>
        </div>
    `,
    styles: [
        `
            nz-input-number,
            label {
                margin-right: 8px;
                margin-bottom: 8px;
            }
        `,
    ],
})
export class NzInputNumberDemoComponent {
    basicValue = 3;
    digitValue = 0.1;
    dollarValue = 1000;
    percentValue = 100;
    handlerValue = 3;
    keyboardValue = 3;
    keyboardEnabled = true;
    outOfRangeValue = 99;
    variantValue = 3;
    addonNumber = 1;
    precisionValue = 0.0001;

    formatterDollar = (value: number): string => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    parserDollar = (value: string): number => +value?.replace(/\$\s?|(,*)/g, '');
    formatterPercent = (value: number): string => `${value}%`;
    parserPercent = (value: string): number => +value?.replace('%', '');
}
