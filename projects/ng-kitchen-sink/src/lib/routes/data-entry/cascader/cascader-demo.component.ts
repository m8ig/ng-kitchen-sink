import { CommonModule, JsonPipe } from '@angular/common';
import { Component, ViewEncapsulation, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCascaderModule, NzCascaderOption } from 'ng-zorro-antd/cascader';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import type { NzVariant } from 'ng-zorro-antd/core/types';

interface SimpleOption extends NzCascaderOption {
    label: string;
    value: string;
    children?: SimpleOption[];
    isLeaf?: boolean;
    disabled?: boolean;
}

@Component({
    selector: 'nz-demo-cascader-examples',
    encapsulation: ViewEncapsulation.None,
    imports: [
        CommonModule,
        JsonPipe,
        FormsModule,
        ReactiveFormsModule,
        NzButtonModule,
        NzCascaderModule,
        NzFlexModule,
        NzGridModule,
        NzIconModule,
        NzInputModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-cascader
                    [(ngModel)]="basicSelection"
                    [nzOptions]="basicOptions"></nz-cascader>

                <p class="mt8">Selected: {{ basicSelection?.join(' / ') || 'None' }}</p>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Default Value</h2>

                <nz-cascader
                    [(ngModel)]="defaultValueSelection"
                    [nzOptions]="basicOptions"></nz-cascader>

                <p class="mt8">Selected: {{ defaultValueSelection?.join(' / ') }}</p>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Disabled Options</h2>

                <nz-cascader
                    [(ngModel)]="disabledSelection"
                    [nzOptions]="disabledOptions"></nz-cascader>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Hover Trigger</h2>

                <nz-cascader
                    [(ngModel)]="hoverSelection"
                    [nzOptions]="basicOptions"
                    [nzExpandTrigger]="'hover'"></nz-cascader>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Lazy Load</h2>

                <!-- <nz-cascader
                    [(ngModel)]="lazySelection"
                    [nzOptions]="lazyOptions"
                    [nzLoadData]="loadLazyOptions"></nz-cascader> -->

                <button
                    class="mt8"
                    nz-button
                    nzType="default"
                    (click)="resetLazy()">
                    Reset
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Field Names</h2>

                <nz-cascader
                    [(ngModel)]="customFieldSelection"
                    [nzOptions]="customFieldOptions"></nz-cascader>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Render</h2>

                <nz-cascader
                    [(ngModel)]="customRenderSelection"
                    [nzOptions]="customRenderOptions"
                    [nzShowSearch]="true">
                    <ng-template
                        #nzCascaderOption
                        let-option>
                        <span
                            nz-icon
                            nzType="environment"></span>
                        {{ option.label }}
                    </ng-template>
                </nz-cascader>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Template</h2>

                <nz-cascader
                    [(ngModel)]="customTemplateSelection"
                    [nzOptions]="basicOptions">
                    <ng-template
                        #nzCascaderLabel
                        let-label
                        let-option="option">
                        {{ label }}
                        <ng-container *ngIf="option.children?.length">({{ option.children.length }})</ng-container>
                    </ng-template>
                </nz-cascader>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Multiple Selection</h2>

                <nz-cascader
                    [(ngModel)]="multipleSelection"
                    [nzOptions]="basicOptions"
                    nzPlaceHolder="Please select"
                    nzExpandTrigger="hover"
                    [nzShowSearch]="true"
                    nzAllowClear
                    nzChangeOnSelect
                    nzMode="multiple"></nz-cascader>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Searchable</h2>

                <nz-cascader
                    [(ngModel)]="searchSelection"
                    [nzOptions]="basicOptions"
                    [nzShowSearch]="true"></nz-cascader>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Size</h2>

                <div
                    nz-flex
                    nzVertical
                    nzGap="8px">
                    <nz-cascader
                        [(ngModel)]="sizeSelection"
                        [nzOptions]="basicOptions"
                        nzSize="large"></nz-cascader>

                    <nz-cascader
                        [(ngModel)]="sizeSelection"
                        [nzOptions]="basicOptions"></nz-cascader>

                    <nz-cascader
                        [(ngModel)]="sizeSelection"
                        [nzOptions]="basicOptions"
                        nzSize="small"></nz-cascader>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Status</h2>

                <div
                    nz-flex
                    nzVertical
                    nzGap="8px">
                    <nz-cascader
                        [(ngModel)]="statusSelection"
                        [nzOptions]="basicOptions"
                        nzStatus="error"></nz-cascader>

                    <nz-cascader
                        [(ngModel)]="statusSelection"
                        [nzOptions]="basicOptions"
                        nzStatus="warning"></nz-cascader>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Prefix &amp; Suffix</h2>

                <nz-cascader
                    [(ngModel)]="affixSelection"
                    [nzOptions]="basicOptions"
                    nzPrefixIcon="user"
                    [nzSuffixIcon]="suffixIconTpl"></nz-cascader>

                <ng-template #suffixIconTpl>
                    <span
                        nz-icon
                        nzType="down"></span>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Placement</h2>
                <nz-cascader
                    [(ngModel)]="placementSelection"
                    [nzOptions]="basicOptions"
                    nzPlacement="bottomLeft"></nz-cascader>

                <nz-cascader
                    class="mt8"
                    [(ngModel)]="placementSelection"
                    [nzOptions]="basicOptions"
                    nzPlacement="topLeft"></nz-cascader>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Variant</h2>

                <section
                    nz-flex
                    nzGap="8px">
                    @for (variant of variants(); track variant) {
                        <nz-cascader
                            [(ngModel)]="variantSelection"
                            [nzOptions]="basicOptions"
                            [nzVariant]="variant"
                            nzPlaceHolder="Variant"></nz-cascader>
                    }
                </section>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Trigger Action</h2>

                <nz-cascader
                    [(ngModel)]="triggerSelection"
                    [nzOptions]="basicOptions"
                    [nzTriggerAction]="['hover']"></nz-cascader>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Controlled Open</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="toggleOpen()">
                    Toggle
                </button>

                <nz-cascader
                    class="mt8"
                    [(ngModel)]="openSelection"
                    [nzOptions]="basicOptions"
                    [nzOpen]="openState()"></nz-cascader>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Reactive Form</h2>

                <form
                    nz-flex
                    nzVertical
                    [formGroup]="form">
                    <nz-cascader
                        formControlName="location"
                        [nzOptions]="basicOptions"
                        nzPlaceHolder="Select location"></nz-cascader>

                    <button
                        nz-button
                        nzType="default"
                        (click)="patchForm()"
                        type="button">
                        Patch Value
                    </button>
                </form>

                <p class="mt8">Form value: {{ form.value | json }}</p>
            </div>
        </div>
    `,
    styles: [
        `
            .mt8 {
                margin-top: 8px;
            }
        `,
    ],
})
export class NzCascaderDemoComponent {
    private readonly fb = new FormBuilder();

    basicOptions: SimpleOption[] = [
        {
            value: 'zhejiang',
            label: 'Zhejiang',
            children: [
                {
                    value: 'hangzhou',
                    label: 'Hangzhou',
                    children: [
                        { value: 'xihu', label: 'West Lake' },
                        { value: 'xiasha', label: 'Xiasha' },
                    ],
                },
            ],
        },
        {
            value: 'jiangsu',
            label: 'Jiangsu',
            children: [
                {
                    value: 'nanjing',
                    label: 'Nanjing',
                    children: [{ value: 'zhonghuamen', label: 'Zhong Hua Men' }],
                },
            ],
        },
    ];

    disabledOptions: SimpleOption[] = [
        { value: 'zhejiang', label: 'Zhejiang', disabled: true },
        {
            value: 'jiangsu',
            label: 'Jiangsu',
            children: [
                { value: 'nanjing', label: 'Nanjing', disabled: true },
                { value: 'suzhou', label: 'Suzhou' },
            ],
        },
    ];

    lazyOptions: SimpleOption[] = [
        { value: 'zhejiang', label: 'Zhejiang', isLeaf: false },
        { value: 'jiangsu', label: 'Jiangsu', isLeaf: false },
    ];

    customFieldOptions = [
        {
            code: 'zhejiang',
            name: 'Zhejiang',
            children: [
                {
                    code: 'hangzhou',
                    name: 'Hangzhou',
                    children: [
                        {
                            code: 'xihu',
                            name: 'West Lake',
                            isLeaf: true,
                        },
                    ],
                },
                {
                    code: 'ningbo',
                    name: 'Ningbo',
                    children: [
                        {
                            code: 'dongqianlake',
                            name: 'Dongqian Lake',
                            isLeaf: true,
                        },
                    ],
                },
            ],
        },
        {
            code: 'jiangsu',
            name: 'Jiangsu',
            children: [
                {
                    code: 'nanjing',
                    name: 'Nanjing',
                    children: [
                        {
                            code: 'zhonghuamen',
                            name: 'Zhong Hua Men',
                            isLeaf: true,
                        },
                    ],
                },
            ],
        },
    ];
    customRenderOptions: SimpleOption[] = [...this.basicOptions];

    basicSelection: string[] | null = null;
    defaultValueSelection: string[] | null = ['zhejiang', 'hangzhou', 'xihu'];
    disabledSelection: string[] | null = null;
    hoverSelection: string[] | null = null;
    lazySelection: string[] | null = null;
    customFieldSelection: string[] | null = null;
    customRenderSelection: string[] | null = null;
    customTemplateSelection: string[] | null = null;
    multipleSelection: string[][] | null = null;
    searchSelection: string[] | null = null;
    sizeSelection: string[] | null = null;
    statusSelection: string[] | null = null;
    affixSelection: string[] | null = null;
    placementSelection: string[] | null = null;
    variantSelection: string[] | null = null;
    triggerSelection: string[] | null = null;
    openSelection: string[] | null = null;

    variants = signal<NzVariant[]>(['outlined', 'filled', 'borderless', 'underlined']);
    openState = signal<boolean>(false);

    form = this.fb.group({
        location: [['jiangsu', 'nanjing', 'zhonghuamen']],
    });

    loadLazyOptions = (node: SimpleOption, index: number): Promise<void> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                node.children = node.children || [];
                if (index < 0) {
                    resolve();
                    return;
                }
                node.children = [
                    { value: `${node.value}-child-0`, label: 'Child Node', isLeaf: index >= 1 },
                    { value: `${node.value}-child-1`, label: 'Another Child', isLeaf: index >= 1 },
                ];
                resolve();
            }, 1000);
        });
    };

    resetLazy(): void {
        this.lazyOptions = [
            { value: 'zhejiang', label: 'Zhejiang', isLeaf: false },
            { value: 'jiangsu', label: 'Jiangsu', isLeaf: false },
        ];
        this.lazySelection = null;
    }

    toggleOpen(): void {
        this.openState.set(!this.openState());
    }

    handleOpenChange(open: boolean): void {
        this.openState.set(open);
    }

    patchForm(): void {
        this.form.patchValue({ location: ['zhejiang', 'hangzhou', 'xihu'] });
    }
}
