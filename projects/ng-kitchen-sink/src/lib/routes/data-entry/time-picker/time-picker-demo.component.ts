import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzTimePickerModule } from 'ng-zorro-antd/time-picker';

@Component({
    selector: 'nz-demo-time-picker-examples',
    imports: [FormsModule, NzButtonModule, NzGridModule, NzTimePickerModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-time-picker [(ngModel)]="basicTime"></nz-time-picker>

                <nz-time-picker
                    [(ngModel)]="basicTime"
                    nzUse12Hours
                    nzFormat="h:mm a"></nz-time-picker>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Disabled</h2>

                <nz-time-picker nzDisabled></nz-time-picker>

                <nz-time-picker
                    [(ngModel)]="disabledTime"
                    [nzDisabledHours]="disabledHours"></nz-time-picker>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Hide Columns</h2>

                <nz-time-picker
                    [(ngModel)]="hideColumnTime"
                    [nzHideDisabledOptions]="true"
                    [nzHourStep]="2"
                    [nzMinuteStep]="15"
                    [nzSecondStep]="10"></nz-time-picker>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Interval Options</h2>

                <nz-time-picker
                    [(ngModel)]="intervalTime"
                    [nzHourStep]="1"
                    [nzMinuteStep]="15"
                    [nzSecondStep]="15"></nz-time-picker>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Addon</h2>

                <nz-time-picker [(ngModel)]="addonTime">
                    <ng-template #nzAddon>
                        <button
                            nz-button
                            nzSize="small"
                            nzType="primary"
                            (click)="clearAddon()">
                            Clear
                        </button>
                    </ng-template>
                </nz-time-picker>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Sizes</h2>

                <nz-time-picker
                    nzSize="large"
                    [(ngModel)]="sizeTime"></nz-time-picker>

                <nz-time-picker [(ngModel)]="sizeTime"></nz-time-picker>

                <nz-time-picker
                    nzSize="small"
                    [(ngModel)]="sizeTime"></nz-time-picker>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Status &amp; Variant</h2>

                <nz-time-picker
                    nzStatus="error"
                    [(ngModel)]="statusTime"></nz-time-picker>

                <nz-time-picker
                    nzStatus="warning"
                    [(ngModel)]="statusTime"></nz-time-picker>

                <nz-time-picker
                    nzVariant="borderless"
                    [(ngModel)]="statusTime"></nz-time-picker>
            </div>
        </div>
    `,
    styles: [
        `
            nz-time-picker {
                display: block;
                margin-bottom: 12px;
            }
        `,
    ],
})
export class NzTimePickerDemoComponent {
    basicTime: Date | null = new Date();
    disabledTime: Date | null = new Date();
    hideColumnTime: Date | null = new Date();
    intervalTime: Date | null = new Date();
    addonTime: Date | null = new Date();
    sizeTime: Date | null = new Date();
    statusTime: Date | null = new Date();

    disabledHours = (): number[] => [0, 1, 2];

    clearAddon(): void {
        this.addonTime = null;
    }
}
