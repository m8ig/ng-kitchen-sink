import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzCalendarMode, NzCalendarModule } from 'ng-zorro-antd/calendar';
import { NzGridModule } from 'ng-zorro-antd/grid';

@Component({
    selector: 'nz-demo-calendar-examples',
    imports: [DatePipe, FormsModule, NzAlertModule, NzBadgeModule, NzCalendarModule, NzGridModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-calendar
                    [(ngModel)]="basicDate"
                    [(nzMode)]="basicMode"
                    (nzPanelChange)="onBasicPanelChange($event)"></nz-calendar>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Card Mode</h2>

                <div class="card-container">
                    <nz-calendar
                        [nzFullscreen]="false"
                        (nzSelectChange)="onCardSelect($event)"
                        (nzPanelChange)="onCardPanelChange($event)"></nz-calendar>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Header</h2>

                <div class="card-container">
                    <nz-calendar
                        [nzFullscreen]="false"
                        [nzCustomHeader]="customHeader"></nz-calendar>
                </div>

                <ng-template #customHeader>
                    <div style="padding: 8px">
                        <h4>Custom header</h4>
                    </div>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Selection</h2>

                <nz-alert nzMessage="Your selected date: {{ selectedValue | date: 'yyyy-MM-dd' }}"></nz-alert>

                <nz-calendar
                    [(ngModel)]="selectedValue"
                    (nzSelectChange)="onSelectChange($event)"></nz-calendar>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Notice Calendar</h2>

                <nz-calendar>
                    <ul
                        *nzDateCell="let date"
                        class="events">
                        @switch (date.getDate()) {
                            @case (8) {
                                @for (item of listDataMap.eight; track $index) {
                                    <li>
                                        <nz-badge
                                            [nzStatus]="item.type"
                                            [nzText]="item.content"></nz-badge>
                                    </li>
                                }
                            }

                            @case (10) {
                                @for (item of listDataMap.ten; track $index) {
                                    <li>
                                        <nz-badge
                                            [nzStatus]="item.type"
                                            [nzText]="item.content"></nz-badge>
                                    </li>
                                }
                            }

                            @case (11) {
                                @for (item of listDataMap.eleven; track $index) {
                                    <li>
                                        <nz-badge
                                            [nzStatus]="item.type"
                                            [nzText]="item.content"></nz-badge>
                                    </li>
                                }
                            }
                        }
                    </ul>

                    <ng-container *nzMonthCell="let month">
                        @if (getMonthData(month); as monthData) {
                            <div class="notes-month">
                                <section>{{ monthData }}</section>
                                <span>Backlog number</span>
                            </div>
                        }
                    </ng-container>
                </nz-calendar>
            </div>
        </div>
    `,
    styles: [
        `
            .card-container {
                width: 300px;
                border: 1px solid #d9d9d9;
                border-radius: 4px;
            }
            .events {
                list-style: none;
                margin: 0;
                padding: 0;
            }
            .events .ant-badge-status {
                overflow: hidden;
                white-space: nowrap;
                width: 100%;
                text-overflow: ellipsis;
                font-size: 12px;
            }
            .notes-month {
                text-align: center;
                padding: 8px 0;
            }
            .notes-month section {
                font-size: 28px;
            }
        `,
    ],
})
export class NzCalendarDemoComponent {
    basicDate = new Date(2012, 11, 21);
    basicMode: NzCalendarMode = 'month';

    selectedValue = new Date('2017-01-25');

    readonly listDataMap = {
        eight: [
            { type: 'warning', content: 'This is warning event.' },
            { type: 'success', content: 'This is usual event.' },
        ],
        ten: [
            { type: 'warning', content: 'This is warning event.' },
            { type: 'success', content: 'This is usual event.' },
            { type: 'error', content: 'This is error event.' },
        ],
        eleven: [
            { type: 'warning', content: 'This is warning event' },
            { type: 'success', content: 'This is very long usual event........' },
            { type: 'error', content: 'This is error event 1.' },
            { type: 'error', content: 'This is error event 2.' },
            { type: 'error', content: 'This is error event 3.' },
            { type: 'error', content: 'This is error event 4.' },
        ],
    };

    onBasicPanelChange(change: { date: Date; mode: string }): void {
        console.log(change.date, change.mode);
    }

    onCardSelect(value: Date): void {
        console.log(`Current value: ${value}`);
    }

    onCardPanelChange(change: { date: Date; mode: string }): void {
        console.log(`Current value: ${change.date}`);
        console.log(`Current mode: ${change.mode}`);
    }

    onSelectChange(select: Date): void {
        console.log(`Select value: ${select}`);
    }

    getMonthData(date: Date): number | null {
        if (date.getMonth() === 8) {
            return 1394;
        }
        return null;
    }
}
