import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzSliderModule } from 'ng-zorro-antd/slider';

@Component({
    selector: 'nz-demo-slider-examples',
    imports: [FormsModule, NzGridModule, NzIconModule, NzInputNumberModule, NzSliderModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>
                <nz-slider [(ngModel)]="basicValue"></nz-slider>
                <nz-slider
                    [(ngModel)]="rangeValue"
                    nzRange></nz-slider>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>With Input Number</h2>
                <div class="input-number-row">
                    <nz-slider
                        class="flex-slider"
                        [(ngModel)]="inputValue"></nz-slider>
                    <nz-input-number
                        [ngModel]="inputValue"
                        (ngModelChange)="inputValue = $event"
                        [nzMin]="0"
                        [nzMax]="100"></nz-input-number>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Icon Slider</h2>
                <div class="icon-slider">
                    <nz-icon nzType="frown"></nz-icon>
                    <nz-slider [(ngModel)]="iconValue"></nz-slider>
                    <nz-icon nzType="smile"></nz-icon>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Marks</h2>
                <nz-slider
                    [(ngModel)]="markValue"
                    [nzMarks]="marks"></nz-slider>
                <nz-slider
                    [(ngModel)]="markRangeValue"
                    [nzMarks]="marks"
                    nzRange></nz-slider>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Tooltip Formatter</h2>
                <nz-slider
                    [(ngModel)]="tipValue"
                    [nzTipFormatter]="tipFormatter"></nz-slider>
                <nz-slider
                    [(ngModel)]="tipValue"
                    [nzTipFormatter]="null"></nz-slider>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Events</h2>
                <nz-slider
                    nzRange
                    [nzMin]="0"
                    [nzMax]="100"
                    [(ngModel)]="eventValue"
                    (nzOnAfterChange)="logChange($event)"></nz-slider>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Reverse</h2>
                <nz-slider
                    [(ngModel)]="reverseValue"
                    nzReverse></nz-slider>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Vertical</h2>
                <div class="vertical-wrapper">
                    <nz-slider
                        nzVertical
                        [(ngModel)]="verticalValue"></nz-slider>
                    <nz-slider
                        nzVertical
                        nzRange
                        [(ngModel)]="verticalRange"></nz-slider>
                </div>
            </div>
        </div>
    `,
    styles: [
        `
            .input-number-row {
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .flex-slider {
                flex: 1;
            }

            .icon-slider {
                display: flex;
                align-items: center;
                gap: 16px;
            }

            .vertical-wrapper {
                height: 200px;
                display: flex;
                gap: 24px;
            }

            nz-slider {
                margin-bottom: 16px;
            }
        `,
    ],
})
export class NzSliderDemoComponent {
    basicValue = 30;
    rangeValue: [number, number] = [20, 50];
    inputValue = 50;
    iconValue = 40;
    markValue = 26;
    markRangeValue: [number, number] = [26, 37];
    tipValue = 70;
    eventValue: [number, number] = [20, 80];
    reverseValue = 30;
    verticalValue = 50;
    verticalRange: [number, number] = [20, 80];

    marks = {
        0: '0°C',
        26: '26°C',
        37: '37°C',
        100: {
            style: {
                color: '#f50',
            },
            label: '<strong>100°C</strong>',
        },
    };

    tipFormatter = (value: number): string => `${value}%`;

    logChange(value: number | number[]): void {
        console.log('After change', value);
    }
}
