import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzRateModule } from 'ng-zorro-antd/rate';

@Component({
    selector: 'nz-demo-rate-examples',
    imports: [FormsModule, NzGridModule, NzIconModule, NzRateModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>
                <nz-rate [(ngModel)]="basicValue"></nz-rate>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Half Star</h2>
                <nz-rate
                    nzAllowHalf
                    [(ngModel)]="halfValue"></nz-rate>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Disabled</h2>
                <nz-rate
                    nzDisabled
                    [(ngModel)]="disabledValue"></nz-rate>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Allow Clear</h2>
                <nz-rate
                    nzAllowClear
                    [(ngModel)]="clearValue"></nz-rate>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Text</h2>
                <nz-rate
                    [(ngModel)]="textValue"
                    (ngModelChange)="updateText($event)"></nz-rate>
                <span class="rate-text">{{ textDescriptions[textValue - 1] || '' }}</span>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Character</h2>
                <nz-rate
                    [(ngModel)]="characterValue"
                    [nzCharacter]="customCharacter"></nz-rate>
                <ng-template #customCharacter>
                    <i
                        nz-icon
                        nzType="heart"></i>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Character Array</h2>
                <nz-rate [(ngModel)]="customizeValue">
                    <ng-template
                        #nzCharacter
                        let-index>
                        <svg
                            viewBox="64 64 896 896"
                            focusable="false"
                            width="1em"
                            height="1em"
                            fill="currentColor"
                            aria-hidden="true">
                            <path
                                d="M908.1 353.1L660.3 312 548.1 92.4c-11.7-22.6-45.6-22.6-57.3 0L363.7 312 115.9 353.1c-24.6 3.9-34.5 33.9-16.7 51.4l180.5 176.1-42.6 248.4c-4.2 24.5 21.6 43 43.4 31.5L512 750.3l221.5 116.2c21.8 11.4 47.6-7 43.4-31.5l-42.6-248.4L914.8 404.5c17.8-17.5 7.9-47.5-16.7-51.4z" />
                        </svg>
                    </ng-template>
                </nz-rate>
            </div>
        </div>
    `,
    styles: [
        `
            nz-rate {
                display: block;
            }

            .rate-text {
                margin-left: 8px;
            }
        `,
    ],
})
export class NzRateDemoComponent {
    basicValue = 3;
    halfValue = 2.5;
    disabledValue = 2;
    clearValue = 3;
    textValue = 3;
    customizeValue = 3;
    characterValue = 3;

    textDescriptions = ['terrible', 'bad', 'normal', 'good', 'wonderful'];

    updateText(value: number): void {
        this.textValue = value;
    }
}
