import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule, NzSelectOptionInterface } from 'ng-zorro-antd/select';

interface CityOption {
    label: string;
    value: string;
    disabled?: boolean;
}

@Component({
    selector: 'nz-demo-select-examples',
    imports: [FormsModule, NzButtonModule, NzCheckboxModule, NzGridModule, NzInputModule, NzSelectModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-select
                    nzPlaceHolder="Select a person"
                    [(ngModel)]="basicValue"
                    [nzOptions]="people"></nz-select>

                <br />
                <br />

                <nz-select
                    nzAllowClear
                    nzPlaceHolder="Allow clear"
                    [(ngModel)]="basicValue"
                    [nzOptions]="people"></nz-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Searchable</h2>

                <nz-select
                    nzShowSearch
                    nzPlaceHolder="Search to Select"
                    [nzOptions]="searchOptions"
                    [(ngModel)]="searchValue"
                    (nzOnSearch)="onSearch($event)"></nz-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Multiple</h2>

                <nz-select
                    nzMode="multiple"
                    nzPlaceHolder="Select cities"
                    [nzOptions]="cityOptions"
                    [(ngModel)]="multipleValue"></nz-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Tags</h2>

                <nz-select
                    nzMode="tags"
                    nzPlaceHolder="Tag Mode"
                    [(ngModel)]="tagValue"
                    (ngModelChange)="log($event)">
                    <nz-option
                        *ngFor="let option of tagOptions"
                        [nzLabel]="option"
                        [nzValue]="option"></nz-option>
                </nz-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Template</h2>

                <!-- <nz-select
                    nzPlaceHolder="Select Framework"
                    [(ngModel)]="frameworkValue"
                    [nzValueWith]="valueWith">
                    <nz-option
                        *ngFor="let item of frameworks"
                        [nzLabel]="item.name"
                        [nzValue]="item"></nz-option>

                    <ng-template
                        #nzOptionTemplate
                        let-item>
                        <span>{{ item.name }}</span>
                        <span class="option-desc">{{ item.language }}</span>
                    </ng-template>
                </nz-select> -->
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Optgroup</h2>

                <nz-select
                    nzPlaceHolder="Select team"
                    [(ngModel)]="groupValue">
                    <nz-option-group nzLabel="Manager">
                        <nz-option
                            nzValue="jack"
                            nzLabel="Jack"></nz-option>

                        <nz-option
                            nzValue="lucy"
                            nzLabel="Lucy"></nz-option>
                    </nz-option-group>

                    <nz-option-group nzLabel="Engineer">
                        <nz-option
                            nzValue="tom"
                            nzLabel="Tom"></nz-option>
                    </nz-option-group>
                </nz-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Label In Value</h2>

                <nz-select
                    nzLabelInValue
                    [(ngModel)]="labelValue"
                    [nzOptions]="people"></nz-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Prefix &amp; Suffix</h2>
                <nz-select
                    nzPrefixIcon="search"
                    nzSuffixIcon="down"
                    [(ngModel)]="prefixValue"
                    [nzOptions]="people"></nz-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Sizes</h2>

                <nz-select
                    nzSize="large"
                    [(ngModel)]="sizeValue"
                    [nzOptions]="people"></nz-select>

                <br />
                <br />

                <nz-select
                    [(ngModel)]="sizeValue"
                    [nzOptions]="people"></nz-select>

                <br />
                <br />

                <nz-select
                    nzSize="small"
                    [(ngModel)]="sizeValue"
                    [nzOptions]="people"></nz-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Status</h2>

                <nz-select
                    nzStatus="error"
                    nzPlaceHolder="Error"
                    [nzOptions]="people"></nz-select>

                <br />
                <br />

                <nz-select
                    nzStatus="warning"
                    nzPlaceHolder="Warning"
                    [nzOptions]="people"></nz-select>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Placement &amp; Variant</h2>

                <nz-select
                    nzPlacement="topLeft"
                    nzPlaceHolder="Top Left"
                    [nzOptions]="people"></nz-select>

                <br />
                <br />

                <nz-select
                    nzVariant="borderless"
                    nzPlaceHolder="Borderless"
                    [nzOptions]="people"></nz-select>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Coordinate Search (Custom Content)</h2>

                <!-- <nz-select
                    nzShowSearch
                    nzAllowClear
                    nzPlaceHolder="Select people"
                    [(ngModel)]="coordinateValue"
                    nzFilterOption="false"
                    (nzOnSearch)="filterCoordinate($event)">
                    <nz-option
                        *ngFor="let option of coordinateOptions"
                        [nzLabel]="option.label"
                        [nzValue]="option.value"></nz-option>
                </nz-select> -->

                <button
                    nz-button
                    nzType="link"
                    (click)="resetCoordinate()">
                    Reset
                </button>
            </div>
        </div>
    `,
    styles: [
        `
            nz-select {
                width: 100%;
                margin-bottom: 12px;
            }
            .option-desc {
                color: rgba(0, 0, 0, 0.45);
                margin-left: 8px;
            }
        `,
    ],
})
export class NzSelectDemoComponent {
    basicValue?: string;
    searchValue?: string;
    multipleValue: string[] = ['Hangzhou', 'Shanghai'];
    tagValue: string[] = ['Angular'];
    frameworkValue?: { name: string; language: string };
    groupValue?: string;
    labelValue?: { label: string; value: string };
    prefixValue?: string;
    sizeValue?: string;
    coordinateValue?: string;

    people: NzSelectOptionInterface[] = [
        { label: 'Jack', value: 'jack' },
        { label: 'Lucy', value: 'lucy' },
        { label: 'Tom', value: 'tom', disabled: true },
    ];

    searchOptions: NzSelectOptionInterface[] = [...this.people];

    cityOptions: CityOption[] = [
        { label: 'Hangzhou', value: 'Hangzhou' },
        { label: 'Shanghai', value: 'Shanghai' },
        { label: 'Beijing', value: 'Beijing' },
        { label: 'Chengdu', value: 'Chengdu', disabled: true },
    ];

    tagOptions: string[] = ['Angular', 'React', 'Vue'];

    frameworks = [
        { name: 'Angular', language: 'TypeScript' },
        { name: 'React', language: 'JavaScript' },
        { name: 'Vue', language: 'JavaScript' },
    ];

    coordinateOptions: NzSelectOptionInterface[] = [...this.people];

    valueWith = (item: { name: string }): string => item.name;

    onSearch(value: string): void {
        const input = value.toLowerCase();
        this.searchOptions = this.people.filter((option) => this.normalizeLabel(option).includes(input));
    }

    filterCoordinate(value: string): void {
        if (!value) {
            this.coordinateOptions = [...this.people];
            return;
        }
        const input = value.toLowerCase();
        this.coordinateOptions = this.people.filter((option) => this.normalizeLabel(option).includes(input));
    }

    resetCoordinate(): void {
        this.coordinateValue = undefined;
        this.coordinateOptions = [...this.people];
    }

    log(value: unknown): void {
        console.log(value);
    }

    private normalizeLabel(option: NzSelectOptionInterface): string {
        const label = option.label;
        if (label == null) {
            return '';
        }
        if (typeof label === 'string') {
            return label.toLowerCase();
        }
        if (typeof label === 'number') {
            return label.toString().toLowerCase();
        }
        return '';
    }
}
