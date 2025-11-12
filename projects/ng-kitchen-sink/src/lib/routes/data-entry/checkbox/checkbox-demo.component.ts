import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule, NzCheckboxOption } from 'ng-zorro-antd/checkbox';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzGridModule } from 'ng-zorro-antd/grid';

@Component({
    selector: 'nz-demo-checkbox-examples',
    imports: [FormsModule, NzButtonModule, NzCheckboxModule, NzDividerModule, NzGridModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>
                <label
                    nz-checkbox
                    [(ngModel)]="basicChecked">
                    Checkbox
                </label>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Disabled</h2>
                <label
                    nz-checkbox
                    nzDisabled
                    [ngModel]="false"></label>
                <br />
                <label
                    nz-checkbox
                    nzDisabled
                    [ngModel]="true"></label>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Controller</h2>
                <label
                    nz-checkbox
                    [(ngModel)]="controllerChecked"
                    [nzDisabled]="controllerDisabled">
                    {{ controllerChecked ? 'Checked' : 'Unchecked' }} -
                    {{ controllerDisabled ? 'Disabled' : 'Enabled' }}
                </label>
                <br />
                <br />
                <button
                    nz-button
                    nzType="primary"
                    nzSize="small"
                    (click)="toggleChecked()">
                    {{ controllerChecked ? 'Unchecked' : 'Checked' }}
                </button>
                <button
                    nz-button
                    nzType="primary"
                    nzSize="small"
                    (click)="toggleDisabled()">
                    {{ controllerDisabled ? 'Enabled' : 'Disabled' }}
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Check All</h2>
                <label
                    nz-checkbox
                    [(ngModel)]="checkAllState"
                    (ngModelChange)="updateAllChecked()"
                    [nzIndeterminate]="
                        checkAllSelection.length > 0 && checkAllSelection.length !== checkAllOptions.length
                    ">
                    Check all
                </label>
                <nz-divider></nz-divider>
                <nz-checkbox-group
                    [nzOptions]="checkAllOptions"
                    [(ngModel)]="checkAllSelection"
                    (ngModelChange)="updateSingleChecked()"></nz-checkbox-group>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Group</h2>
                <nz-checkbox-group
                    [nzOptions]="groupOptions1"
                    [(ngModel)]="groupValue"
                    (ngModelChange)="log($event)"></nz-checkbox-group>
                <br />
                <br />
                <nz-checkbox-group
                    [nzOptions]="groupOptions2"
                    [(ngModel)]="groupValue"
                    (ngModelChange)="log($event)"></nz-checkbox-group>
                <br />
                <br />
                <nz-checkbox-group
                    nzDisabled
                    [nzOptions]="groupOptions3"
                    [(ngModel)]="groupValue"
                    (ngModelChange)="log($event)"></nz-checkbox-group>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Layout</h2>
                <nz-checkbox-group
                    [(ngModel)]="layoutValue"
                    [style.width.%]="100"
                    (ngModelChange)="log($event)">
                    <nz-row>
                        @for (option of layoutOptions; track option) {
                            <nz-col nzSpan="8">
                                <label
                                    nz-checkbox
                                    [nzValue]="option">
                                    {{ option }}
                                </label>
                            </nz-col>
                        }
                    </nz-row>
                </nz-checkbox-group>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Layout Legacy</h2>
                <nz-checkbox-wrapper
                    style="width: 100%;"
                    (nzOnChange)="log($event)">
                    <nz-row>
                        @for (option of layoutOptions; track option) {
                            <nz-col nzSpan="8">
                                <label
                                    nz-checkbox
                                    [nzValue]="option"
                                    [ngModel]="option === 'A'">
                                    {{ option }}
                                </label>
                            </nz-col>
                        }
                    </nz-row>
                </nz-checkbox-wrapper>
            </div>
        </div>
    `,
})
export class NzCheckboxDemoComponent {
    basicChecked = true;

    controllerChecked = true;
    controllerDisabled = false;

    checkAllState = false;
    checkAllSelection: Array<string | number> = ['Apple', 'Orange'];
    checkAllOptions: NzCheckboxOption[] = [
        { label: 'Apple', value: 'Apple' },
        { label: 'Pear', value: 'Pear' },
        { label: 'Orange', value: 'Orange' },
    ];
    private checkAllFirstChange = true;

    groupValue: string[] = ['Apple'];
    groupOptions1: NzCheckboxOption[] = [
        { label: 'Apple', value: 'Apple' },
        { label: 'Pear', value: 'Pear' },
        { label: 'Orange', value: 'Orange' },
    ];
    groupOptions2: NzCheckboxOption[] = [
        { label: 'Apple', value: 'Apple' },
        { label: 'Pear', value: 'Pear' },
        { label: 'Orange', value: 'Orange', disabled: true },
    ];
    groupOptions3: NzCheckboxOption[] = [
        { label: 'Apple', value: 'Apple' },
        { label: 'Pear', value: 'Pear' },
        { label: 'Orange', value: 'Orange' },
    ];

    layoutValue: string[] = ['A'];
    layoutOptions = ['A', 'B', 'C', 'D', 'E'];

    toggleChecked(): void {
        this.controllerChecked = !this.controllerChecked;
    }

    toggleDisabled(): void {
        this.controllerDisabled = !this.controllerDisabled;
    }

    updateAllChecked(): void {
        if (!this.checkAllFirstChange) {
            this.checkAllSelection = this.checkAllState ? this.checkAllOptions.map((option) => option.value) : [];
        }
        this.checkAllFirstChange = false;
    }

    updateSingleChecked(): void {
        this.checkAllState = this.checkAllSelection.length === this.checkAllOptions.length;
    }

    log(value: unknown): void {
        console.log(value);
    }
}
