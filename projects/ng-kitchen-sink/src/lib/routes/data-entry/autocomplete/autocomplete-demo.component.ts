import { Component, OnInit, ViewEncapsulation, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzAutocompleteModule } from 'ng-zorro-antd/auto-complete';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import type { NzVariant } from 'ng-zorro-antd/core/types';

interface AutocompleteOptionGroup {
    title: string;
    count?: number;
    children?: AutocompleteOptionGroup[];
}

interface AutocompleteObjectOption {
    label: string;
    value: string;
    age: number;
}

@Component({
    selector: 'nz-demo-autocomplete-examples',
    imports: [
        FormsModule,
        NzAutocompleteModule,
        NzButtonModule,
        NzFlexModule,
        NzGridModule,
        NzIconModule,
        NzInputModule,
    ],
    encapsulation: ViewEncapsulation.None,
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>
                <div class="example-input">
                    <input
                        placeholder="input here"
                        nz-input
                        [(ngModel)]="basicInputValue"
                        (input)="onBasicInput($event)"
                        [nzAutocomplete]="basicAuto" />
                    <nz-autocomplete
                        [nzDataSource]="basicOptions"
                        nzBackfill
                        #basicAuto></nz-autocomplete>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Certain Category</h2>
                <div class="example-input">
                    <nz-input-group
                        nzSize="large"
                        [nzSuffix]="suffixIcon">
                        <input
                            placeholder="input here"
                            nz-input
                            [(ngModel)]="certainInputValue"
                            (ngModelChange)="onCertainChange($event)"
                            [nzAutocomplete]="certainAuto" />
                    </nz-input-group>
                    <ng-template #suffixIcon>
                        <nz-icon nzType="search" />
                    </ng-template>
                    <nz-autocomplete #certainAuto>
                        @for (group of certainOptionGroups; track group.title) {
                            <nz-auto-optgroup [nzLabel]="groupTitle">
                                <ng-template #groupTitle>
                                    <span>
                                        {{ group.title }}
                                        <a
                                            class="more-link"
                                            href="https://www.google.com/search?q=ng+zorro"
                                            target="_blank">
                                            更多
                                        </a>
                                    </span>
                                </ng-template>
                                @for (option of group.children; track option.title) {
                                    <nz-auto-option
                                        [nzLabel]="option.title"
                                        [nzValue]="option.title">
                                        {{ option.title }}
                                        <span class="certain-search-item-count">{{ option.count }} 人 关注</span>
                                    </nz-auto-option>
                                }
                            </nz-auto-optgroup>
                        }
                    </nz-autocomplete>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom</h2>
                <div class="example-input">
                    <textarea
                        placeholder="input here"
                        nz-input
                        rows="4"
                        [(ngModel)]="customInputValue"
                        (input)="onCustomInput($event)"
                        [nzAutocomplete]="customAuto"></textarea>
                    <nz-autocomplete #customAuto>
                        @for (option of customOptions; track $index) {
                            <nz-auto-option [nzValue]="option">{{ option }}</nz-auto-option>
                        }
                    </nz-autocomplete>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Non Case Sensitive</h2>
                <div class="example-input">
                    <input
                        placeholder='try to type "b"'
                        nz-input
                        [(ngModel)]="nonCaseInputValue"
                        (ngModelChange)="onNonCaseChange($event)"
                        [nzAutocomplete]="nonCaseAuto" />
                    <nz-autocomplete
                        [nzDataSource]="nonCaseFilteredOptions"
                        #nonCaseAuto></nz-autocomplete>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Object Value</h2>
                <div class="example-input">
                    <input
                        placeholder="input here"
                        nz-input
                        [(ngModel)]="objectInputValue"
                        [nzAutocomplete]="objectAuto" />
                    <nz-autocomplete
                        #objectAuto
                        [compareWith]="compareObjectOption">
                        @for (option of objectOptions; track option.value) {
                            <nz-auto-option
                                [nzValue]="option"
                                [nzLabel]="option.label">
                                {{ option.label }}
                            </nz-auto-option>
                        }
                    </nz-autocomplete>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Email Options</h2>
                <div class="example-input">
                    <input
                        placeholder="input here"
                        nz-input
                        [(ngModel)]="optionsInputValue"
                        (input)="onOptionsInput($event)"
                        [nzAutocomplete]="optionsAuto" />
                    <nz-autocomplete #optionsAuto>
                        @for (option of optionsOptions; track option) {
                            <nz-auto-option [nzValue]="option">{{ option }}</nz-auto-option>
                        }
                    </nz-autocomplete>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Status</h2>
                <div class="example-input">
                    <input
                        nz-input
                        [(ngModel)]="statusValue"
                        [nzAutocomplete]="statusAuto"
                        nzStatus="error" />
                    <br />
                    <br />
                    <input
                        nz-input
                        [(ngModel)]="statusValue"
                        [nzAutocomplete]="statusAuto"
                        nzStatus="warning" />
                    <nz-autocomplete
                        [nzDataSource]="statusOptions"
                        #statusAuto></nz-autocomplete>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Uncertain Category</h2>
                <div class="example-input">
                    <nz-input-group
                        nzSearch
                        nzSize="large"
                        [nzAddOnAfter]="searchButton">
                        <input
                            placeholder="input here"
                            nz-input
                            [(ngModel)]="uncertainInputValue"
                            (input)="onUncertainInput($event)"
                            [nzAutocomplete]="uncertainAuto" />
                    </nz-input-group>
                    <ng-template #searchButton>
                        <button
                            nz-button
                            nzType="primary"
                            nzSize="large"
                            nzSearch>
                            <nz-icon
                                nzType="search"
                                nzTheme="outline" />
                        </button>
                    </ng-template>
                    <nz-autocomplete #uncertainAuto>
                        @for (option of uncertainOptions; track option.category) {
                            <nz-auto-option
                                class="search-item"
                                [nzValue]="option.category">
                                Found {{ option.value }} on
                                <a
                                    class="search-item-desc"
                                    [href]="'https://s.taobao.com/search?q=' + option.value"
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    {{ option.category }}
                                </a>
                                <span class="search-item-count">{{ option.count }} results</span>
                            </nz-auto-option>
                        }
                    </nz-autocomplete>
                </div>
            </div>

            <div
                nz-col
                nzXs="24">
                <h2>Variants</h2>
                <section
                    nz-flex
                    nzVertical
                    nzGap="1rem">
                    @for (variant of variants(); track variant) {
                        <div class="example-input">
                            <input
                                placeholder="input here"
                                nz-input
                                [(ngModel)]="variantInput"
                                (input)="onVariantInput($event)"
                                [nzAutocomplete]="variantAuto"
                                [nzVariant]="variant" />
                            <nz-autocomplete
                                [nzDataSource]="variantOptions()"
                                nzBackfill
                                #variantAuto></nz-autocomplete>
                        </div>
                    }
                </section>
            </div>
        </div>
    `,
    styles: [
        `
            .example-input {
                display: block;
            }

            .certain-search-item-count {
                position: absolute;
                color: #999;
                right: 16px;
            }

            .more-link {
                float: right;
            }

            .search-item {
                display: flex;
            }

            .search-item-desc {
                flex: auto;
                text-overflow: ellipsis;
                overflow: hidden;
            }

            .search-item-count {
                flex: none;
            }
        `,
    ],
})
export class NzAutocompleteDemoComponent implements OnInit {
    basicInputValue?: string;
    basicOptions: string[] = [];

    certainInputValue?: string;
    certainOptionGroups: AutocompleteOptionGroup[] = [];

    customInputValue?: string;
    customOptions: string[] = [];

    nonCaseInputValue?: string;
    nonCaseOptions: string[] = ['Burns Bay Road', 'Downing Street', 'Wall Street'];
    nonCaseFilteredOptions: string[] = [...this.nonCaseOptions];

    objectInputValue: AutocompleteObjectOption = { label: 'Lucy', value: 'lucy', age: 20 };
    objectOptions: AutocompleteObjectOption[] = [
        { label: 'Lucy', value: 'lucy', age: 20 },
        { label: 'Jack', value: 'jack', age: 22 },
    ];
    compareObjectOption = (
        o1: AutocompleteObjectOption | string | undefined,
        o2: AutocompleteObjectOption,
    ): boolean => {
        if (!o1) {
            return false;
        }
        return typeof o1 === 'string' ? o1 === o2.label : o1.value === o2.value;
    };

    optionsInputValue?: string;
    optionsOptions: string[] = [];

    statusValue?: string;
    statusOptions = ['12345', '23456', '34567'];

    uncertainInputValue?: string;
    uncertainOptions: Array<{ value: string; category: string; count: number }> = [];

    variants = signal<NzVariant[]>(['outlined', 'filled', 'borderless', 'underlined']);
    variantOptions = signal<string[]>([]);
    variantInput = model<string>('');

    ngOnInit(): void {
        setTimeout(() => {
            this.certainOptionGroups = [
                {
                    title: '话题',
                    children: [
                        { title: 'AntDesign', count: 10000 },
                        { title: 'AntDesign UI', count: 10600 },
                    ],
                },
                {
                    title: '问题',
                    children: [
                        { title: 'AntDesign UI 有多好', count: 60100 },
                        { title: 'AntDesign 是啥', count: 30010 },
                    ],
                },
                {
                    title: '文章',
                    children: [{ title: 'AntDesign 是一个设计语言', count: 100000 }],
                },
            ];
        }, 1000);
    }

    onBasicInput(event: Event): void {
        const value = (event.target as HTMLInputElement).value;
        this.basicOptions = value ? [value, value + value, value + value + value] : [];
    }

    onCertainChange(value: string): void {
        console.log(value);
    }

    onCustomInput(event: Event): void {
        const value = (event.target as HTMLInputElement).value;
        this.customOptions = value ? [value, value + value, value + value + value] : [];
    }

    onNonCaseChange(value: string): void {
        this.nonCaseFilteredOptions = this.nonCaseOptions.filter((option) =>
            option.toLowerCase().includes(value.toLowerCase()),
        );
    }

    onOptionsInput(event: Event): void {
        const value = (event.target as HTMLInputElement).value;
        if (!value || value.includes('@')) {
            this.optionsOptions = [];
        } else {
            this.optionsOptions = ['gmail.com', '163.com', 'qq.com'].map((domain) => `${value}@${domain}`);
        }
    }

    onUncertainInput(event: Event): void {
        const value = (event.target as HTMLInputElement).value;
        this.uncertainOptions = value
            ? new Array(this.getRandomInt(5, 15)).fill(null).map((_, idx) => ({
                  value,
                  category: `${value}${idx}`,
                  count: this.getRandomInt(200, 100),
              }))
            : [];
    }

    onVariantInput(event: Event): void {
        const value = (event.target as HTMLInputElement).value;
        this.variantOptions.set(value ? [value, value + value, value + value + value] : []);
    }

    private getRandomInt(max: number, min: number = 0): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}
