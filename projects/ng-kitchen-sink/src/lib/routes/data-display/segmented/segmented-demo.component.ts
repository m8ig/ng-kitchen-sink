import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSegmentedModule, NzSegmentedOptions } from 'ng-zorro-antd/segmented';

type NzSizeLDSType = 'small' | 'default' | 'large';

@Component({
    selector: 'nz-demo-segmented-examples',
    imports: [FormsModule, NzAvatarModule, NzButtonModule, NzGridModule, NzIconModule, NzSegmentedModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-segmented
                    [nzOptions]="basicOptions"
                    (nzValueChange)="handleBasicValueChange($event)"></nz-segmented>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Value Binding</h2>

                <nz-segmented
                    [nzOptions]="basicOptions"
                    [(ngModel)]="selectedValue"
                    (ngModelChange)="handleModelChange($event)"></nz-segmented>

                <br />

                Selected value: {{ selectedValue }}
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Block</h2>

                <nz-segmented
                    [nzOptions]="basicOptions"
                    [nzBlock]="true"></nz-segmented>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Sizes</h2>

                <nz-segmented
                    [nzOptions]="basicOptions"
                    nzSize="small"></nz-segmented>

                <br />

                <nz-segmented [nzOptions]="basicOptions"></nz-segmented>

                <br />

                <nz-segmented
                    [nzOptions]="basicOptions"
                    nzSize="large"></nz-segmented>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Disabled Options</h2>

                <nz-segmented
                    [nzOptions]="disabledOptions"
                    nzName="group"></nz-segmented>

                <br />

                <nz-segmented
                    [nzOptions]="['Map', 'Transit', 'Satellite']"
                    nzDisabled></nz-segmented>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Dynamic Options</h2>

                <div class="button-group">
                    <button
                        nz-button
                        nzType="default"
                        (click)="setDynamicSize('small')">
                        Small
                    </button>

                    <button
                        nz-button
                        nzType="default"
                        (click)="setDynamicSize('default')">
                        Default
                    </button>

                    <button
                        nz-button
                        nzType="default"
                        (click)="setDynamicSize('large')">
                        Large
                    </button>
                </div>

                <nz-segmented [nzOptions]="dynamicOptions"></nz-segmented>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Icon Options</h2>

                <nz-segmented [nzOptions]="iconOptions"></nz-segmented>

                <br />

                <nz-segmented [nzOptions]="iconOnlyOptions"></nz-segmented>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Content</h2>

                <nz-segmented>
                    <label
                        nz-segmented-item
                        nzValue="user1">
                        <nz-avatar nzSrc="https://api.dicebear.com/7.x/miniavs/svg?seed=8"></nz-avatar>

                        <div>User 1</div>
                    </label>

                    <label
                        nz-segmented-item
                        nzValue="user2">
                        <nz-avatar
                            nzText="K"
                            [style.background]="'#f56a00'"></nz-avatar>

                        <div>User 2</div>
                    </label>

                    <label
                        nz-segmented-item
                        nzValue="user3">
                        <nz-avatar
                            nzIcon="user"
                            [style.background]="'#87d068'"></nz-avatar>

                        <div>User 3</div>
                    </label>
                </nz-segmented>

                <br />
                <nz-segmented>
                    <label
                        nz-segmented-item
                        nzValue="spring">
                        <div>Spring</div>

                        <div>Jan-Mar</div>
                    </label>

                    <label
                        nz-segmented-item
                        nzValue="summer">
                        <div>Summer</div>

                        <div>Apr-Jun</div>
                    </label>

                    <label
                        nz-segmented-item
                        nzValue="autumn">
                        <div>Autumn</div>

                        <div>Jul-Sept</div>
                    </label>

                    <label
                        nz-segmented-item
                        nzValue="winter">
                        <div>Winter</div>

                        <div>Oct-Dec</div>
                    </label>
                </nz-segmented>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Shapes</h2>

                <div class="button-group">
                    <label>Size:</label>

                    <nz-segmented
                        [nzOptions]="shapeSizes"
                        [(ngModel)]="currentSize"></nz-segmented>
                </div>

                <nz-segmented
                    class="shape-group"
                    [nzOptions]="iconOptions"
                    [nzSize]="currentSize"></nz-segmented>

                <nz-segmented
                    class="shape-group"
                    [nzOptions]="iconOptions"
                    nzShape="round"
                    [nzSize]="currentSize"></nz-segmented>

                <nz-segmented
                    class="shape-group"
                    [nzOptions]="iconOptions"
                    nzShape="default"
                    [nzSize]="currentSize"></nz-segmented>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Vertical</h2>

                <nz-segmented
                    [nzOptions]="verticalOptions"
                    nzVertical></nz-segmented>
            </div>
        </div>
    `,
    styles: [
        `
            .button-group {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 12px;
            }
            nz-segmented {
                margin-bottom: 12px;
            }
            .shape-group {
                display: block;
                width: fit-content;
                margin-bottom: 16px;
            }
        `,
    ],
})
export class NzSegmentedDemoComponent {
    basicOptions = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
    selectedValue = 'Weekly';

    disabledOptions: Array<string | { label: string; value: string; disabled?: boolean }> = [
        'Daily',
        { label: 'Weekly', value: 'Weekly', disabled: true },
        'Monthly',
        { label: 'Quarterly', value: 'Quarterly', disabled: true },
        'Yearly',
    ];

    dynamicOptions = [...this.basicOptions];

    iconOptions: NzSegmentedOptions = [
        { value: 'List', icon: 'bars' },
        { value: 'Kanban', icon: 'appstore' },
    ];

    iconOnlyOptions: NzSegmentedOptions = [
        { value: 'List', icon: 'bars' },
        { value: 'Kanban', icon: 'appstore' },
    ];

    shapeSizes: NzSegmentedOptions = [
        { value: 'small', label: 'Small' },
        { value: 'default', label: 'Medium' },
        { value: 'large', label: 'Large' },
    ];

    currentSize: NzSizeLDSType = 'default';

    verticalOptions: NzSegmentedOptions = [
        { value: 'List', icon: 'bars' },
        { value: 'Kanban', icon: 'appstore' },
    ];

    handleBasicValueChange(value: string | number): void {
        console.log(value);
    }

    handleModelChange(value: string): void {
        console.log(value);
    }

    setDynamicSize(size: NzSizeLDSType): void {
        if (size === 'small') {
            this.dynamicOptions = ['Daily', 'Weekly', 'Monthly'];
        } else if (size === 'default') {
            this.dynamicOptions = [...this.basicOptions];
        } else {
            this.dynamicOptions = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly', 'Decade'];
        }
    }
}
