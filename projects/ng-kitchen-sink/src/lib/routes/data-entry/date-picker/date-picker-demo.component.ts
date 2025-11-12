import { Component, inject } from '@angular/core';
import { DatePipe, JsonPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { addDays, differenceInCalendarDays, getISOWeek, setHours } from 'date-fns';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { DisabledTimeFn, DisabledTimePartial, NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzI18nService, en_US, zh_CN } from 'ng-zorro-antd/i18n';

type DateMode = 'year' | 'month' | 'date' | 'week' | 'quarter';

@Component({
    selector: 'nz-demo-date-picker-examples',
    imports: [
        DatePipe,
        JsonPipe,
        FormsModule,
        ReactiveFormsModule,
        NzButtonModule,
        NzDatePickerModule,
        NzFlexModule,
        NzFormModule,
        NzGridModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzSpan="24">
                <h2>Basic</h2>

                <div
                    nz-flex
                    nzGap="12px">
                    <nz-date-picker
                        [(ngModel)]="basicDate"
                        (ngModelChange)="logDate($event)"></nz-date-picker>

                    <nz-date-picker
                        nzMode="week"
                        [(ngModel)]="basicDate"
                        (ngModelChange)="logWeek($event)"></nz-date-picker>

                    <nz-date-picker
                        nzMode="month"
                        [(ngModel)]="basicDate"
                        (ngModelChange)="logDate($event)"></nz-date-picker>

                    <nz-date-picker
                        nzMode="quarter"
                        [(ngModel)]="basicDate"
                        (ngModelChange)="logDate($event)"></nz-date-picker>

                    <nz-date-picker
                        nzMode="year"
                        [(ngModel)]="basicDate"
                        (ngModelChange)="logDate($event)"></nz-date-picker>

                    <button
                        nz-button
                        nzType="default"
                        (click)="switchLanguage()">
                        Switch language for all pickers
                    </button>
                </div>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Range Picker</h2>

                <div
                    nz-flex
                    nzGap="12px">
                    <nz-range-picker
                        [(ngModel)]="rangeValue"
                        (ngModelChange)="logRange($event)"></nz-range-picker>

                    <nz-range-picker
                        nzShowTime
                        [(ngModel)]="rangeValue"
                        (ngModelChange)="logRange($event)"></nz-range-picker>

                    <nz-range-picker
                        nzMode="week"
                        [(ngModel)]="rangeValue"
                        (ngModelChange)="logWeekRange($event)"></nz-range-picker>

                    <nz-range-picker
                        nzMode="month"
                        [(ngModel)]="rangeValue"></nz-range-picker>

                    <nz-range-picker
                        nzMode="quarter"
                        [(ngModel)]="rangeValue"></nz-range-picker>

                    <nz-range-picker
                        nzMode="year"
                        [(ngModel)]="rangeValue"></nz-range-picker>
                </div>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Disabled Dates &amp; Times</h2>

                <div
                    nz-flex
                    nzGap="12px">
                    <nz-date-picker
                        nzFormat="yyyy-MM-dd HH:mm:ss"
                        [nzDisabledDate]="disabledDate"
                        [nzDisabledTime]="disabledTime"
                        [nzShowTime]="{ nzDefaultOpenValue: timeDefaultValue }"></nz-date-picker>

                    <nz-date-picker
                        nzMode="month"
                        [nzDisabledDate]="disabledDate"></nz-date-picker>

                    <nz-date-picker
                        nzMode="quarter"
                        [nzDisabledDate]="disabledDate"></nz-date-picker>

                    <nz-date-picker
                        nzMode="year"
                        [nzDisabledDate]="disabledDate"></nz-date-picker>

                    <nz-range-picker
                        nzFormat="yyyy-MM-dd HH:mm:ss"
                        [nzShowTime]="{ nzHideDisabledOptions: true, nzDefaultOpenValue: timeDefaultValue }"
                        [nzDisabledDate]="disabledDate"
                        [nzDisabledTime]="disabledRangeTime"></nz-range-picker>
                </div>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Date Render</h2>

                <nz-date-picker [(ngModel)]="customDate">
                    <ng-template
                        #nzDateCell
                        let-current>
                        <div
                            class="custom-cell"
                            [class.highlight]="isWeekend(current)">
                            {{ current | date: 'd' }}
                        </div>
                    </ng-template>
                </nz-date-picker>

                <nz-range-picker [(ngModel)]="customRange">
                    <ng-template
                        #nzDateCell
                        let-current>
                        <div
                            class="custom-cell"
                            [class.highlight]="isWeekend(current)">
                            {{ current | date: 'd' }}
                        </div>
                    </ng-template>
                </nz-range-picker>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Extra Footer</h2>

                <div
                    nz-flex
                    nzWrap="wrap"
                    nzGap="12px">
                    <nz-date-picker [nzRenderExtraFooter]="footerRender"></nz-date-picker>

                    <nz-date-picker
                        nzShowTime
                        [nzRenderExtraFooter]="plainFooter"></nz-date-picker>
                    <nz-range-picker [nzRenderExtraFooter]="footerRender"></nz-range-picker>

                    <nz-range-picker
                        nzShowTime
                        [nzRenderExtraFooter]="plainFooter"></nz-range-picker>

                    <nz-date-picker
                        nzMode="month"
                        [nzRenderExtraFooter]="footerRender"></nz-date-picker>
                </div>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Format &amp; Time</h2>

                <div
                    nz-flex
                    nzWrap="wrap"
                    nzGap="12px">
                    <nz-date-picker
                        nzFormat="yyyy/MM/dd"
                        [(ngModel)]="formatDate"></nz-date-picker>

                    <nz-range-picker
                        nzShowTime
                        [(ngModel)]="timeRange"></nz-range-picker>

                    <nz-date-picker
                        nzShowTime
                        [(ngModel)]="timeDate"></nz-date-picker>
                </div>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Inline Calendar</h2>

                <nz-date-picker
                    nzOpen
                    nzInline
                    [(ngModel)]="inlineDate"></nz-date-picker>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Placement</h2>

                <div
                    nz-flex
                    nzWrap="wrap"
                    nzGap="12px">
                    <nz-date-picker nzPlacement="bottomLeft"></nz-date-picker>

                    <nz-date-picker nzPlacement="topLeft"></nz-date-picker>

                    <nz-range-picker nzPlacement="bottomRight"></nz-range-picker>

                    <nz-range-picker nzPlacement="topRight"></nz-range-picker>
                </div>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Preset Ranges</h2>

                <nz-range-picker
                    [nzRanges]="presetRanges"
                    [(ngModel)]="rangeValue"></nz-range-picker>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Start &amp; End</h2>
                <div
                    nz-flex
                    nzWrap="wrap"
                    nzGap="12px">
                    <nz-date-picker
                        [(ngModel)]="startValue"
                        [nzDisabledDate]="startDisabledDate"
                        (nzOnOpenChange)="handleStartOpenChange($event)"></nz-date-picker>

                    <nz-date-picker
                        [(ngModel)]="endValue"
                        [nzDisabledDate]="endDisabledDate"
                        [nzOpen]="endOpen"
                        (nzOnOpenChange)="handleEndOpenChange($event)"></nz-date-picker>
                </div>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Status</h2>
                <div
                    nz-flex
                    nzWrap="wrap"
                    nzGap="12px">
                    <nz-date-picker nzStatus="error"></nz-date-picker>

                    <nz-date-picker nzStatus="warning"></nz-date-picker>

                    <nz-range-picker nzStatus="error"></nz-range-picker>

                    <nz-range-picker nzStatus="warning"></nz-range-picker>
                </div>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Mode Switch</h2>

                <!-- <nz-date-picker
                    [nzMode]="switchMode"
                    [(ngModel)]="switchDate"
                    (nzOnPanelChange)="handlePanelChange($event.date, $event.mode)"></nz-date-picker> -->
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Week Number</h2>

                <nz-date-picker
                    nzFormat="yyyy-ww"
                    nzShowWeekNumber
                    [(ngModel)]="weekDate"></nz-date-picker>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Size &amp; Variant</h2>
                <div
                    nz-flex
                    nzWrap="wrap"
                    nzGap="12px">
                    <nz-date-picker
                        nzSize="large"
                        [(ngModel)]="sizeDate"></nz-date-picker>

                    <nz-date-picker [(ngModel)]="sizeDate"></nz-date-picker>

                    <nz-date-picker
                        nzSize="small"
                        [(ngModel)]="sizeDate"></nz-date-picker>

                    <nz-date-picker nzVariant="borderless"></nz-date-picker>

                    <nz-date-picker nzVariant="filled"></nz-date-picker>

                    <nz-date-picker nzVariant="underlined"></nz-date-picker>
                </div>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Reactive Form</h2>
                <form
                    nz-form
                    [formGroup]="form"
                    (ngSubmit)="submitForm()">
                    <nz-form-item>
                        <nz-form-label [nzSpan]="4">Name</nz-form-label>

                        <nz-form-control [nzSpan]="8">
                            <input
                                nz-input
                                formControlName="username" />
                        </nz-form-control>

                        <nz-form-label [nzSpan]="4">Date</nz-form-label>

                        <nz-form-control [nzSpan]="8">
                            <nz-date-picker formControlName="date"></nz-date-picker>
                        </nz-form-control>
                    </nz-form-item>

                    <nz-form-item>
                        <nz-form-control
                            [nzSpan]="8"
                            [nzOffset]="4">
                            <button
                                nz-button
                                nzType="primary">
                                Submit
                            </button>
                        </nz-form-control>
                    </nz-form-item>
                </form>

                <p class="mt8">Form value: {{ form.value | json }}</p>
            </div>
        </div>
    `,
    styles: [
        `
            nz-date-picker,
            nz-range-picker,
            button {
                margin-bottom: 8px;
            }
            .custom-cell {
                height: 24px;
                width: 24px;
                line-height: 24px;
                border-radius: 50%;
                text-align: center;
            }
            .custom-cell.highlight {
                background: #e6f4ff;
                color: #1677ff;
            }
            .format-item nz-date-picker {
                margin-right: 8px;
            }
            .block-row nz-color-block:last-child {
                margin-right: 0;
            }
            .mt8 {
                margin-top: 8px;
            }
        `,
    ],
})
export class NzDatePickerDemoComponent {
    private readonly i18n = inject(NzI18nService);
    private readonly fb = inject(FormBuilder);

    basicDate: Date | null = null;
    isEnglish = false;

    rangeValue: Date[] | null = null;
    customDate: Date | null = null;
    customRange: Date[] | null = null;
    formatDate: Date | null = null;
    timeDate: Date | null = null;
    timeRange: Date[] | null = null;
    inlineDate: Date | null = new Date();
    presetRanges = {
        Today: [addDays(new Date(), 0), addDays(new Date(), 0)],
        'This Month': [addDays(new Date(), -15), addDays(new Date(), 15)],
    } satisfies Record<string, Date[]>;

    startValue: Date | null = null;
    endValue: Date | null = null;
    endOpen = false;

    switchDate: Date | null = null;
    switchMode: DateMode = 'month';
    weekDate: Date | null = null;
    sizeDate: Date | null = null;

    timeDefaultValue = setHours(new Date(), 0);

    form = this.fb.group({
        username: ['date-picker', [Validators.required]],
        date: [null, Validators.required],
    });

    footerRender = (): string => 'extra footer';
    plainFooter = 'plain extra footer';

    logDate(result: Date | null): void {
        console.log('Changed:', result);
    }

    logWeek(result: Date | null): void {
        if (result) {
            console.log('Week:', getISOWeek(result));
        }
    }

    logRange(result: Date[] | null): void {
        console.log('Range:', result);
    }

    logWeekRange(result: Date[] | null): void {
        if (!result) {
            return;
        }
        console.log(
            'Week Range:',
            result.map((item) => getISOWeek(item)),
        );
    }

    switchLanguage(): void {
        this.isEnglish = !this.isEnglish;
        this.i18n.setLocale(this.isEnglish ? en_US : zh_CN);
    }

    disabledDate = (current: Date): boolean => {
        if (!current) {
            return false;
        }
        return differenceInCalendarDays(current, new Date()) > 0;
    };

    disabledTime: DisabledTimeFn = () => ({
        nzDisabledHours: () => this.range(0, 24).splice(4, 20),
        nzDisabledMinutes: () => this.range(30, 60),
        nzDisabledSeconds: () => [55, 56],
    });

    disabledRangeTime: DisabledTimeFn = (_value, type?: DisabledTimePartial) => {
        if (type === 'start') {
            return {
                nzDisabledHours: () => this.range(0, 24).splice(4, 20),
                nzDisabledMinutes: () => this.range(30, 60),
                nzDisabledSeconds: () => [55, 56],
            };
        }
        return {
            nzDisabledHours: () => this.range(0, 24).splice(20, 4),
            nzDisabledMinutes: () => this.range(0, 31),
            nzDisabledSeconds: () => [55, 56],
        };
    };

    isWeekend(date: Date): boolean {
        const day = date.getDay();
        return day === 0 || day === 6;
    }

    startDisabledDate = (startValue: Date): boolean => {
        if (!startValue || !this.endValue) {
            return false;
        }
        return startValue.getTime() > this.endValue.getTime();
    };

    endDisabledDate = (endValue: Date): boolean => {
        if (!endValue || !this.startValue) {
            return false;
        }
        return endValue.getTime() <= this.startValue.getTime();
    };

    handleStartOpenChange(open: boolean): void {
        if (!open) {
            this.endOpen = true;
        }
    }

    handleEndOpenChange(open: boolean): void {
        this.endOpen = open;
    }

    handlePanelChange(_: Date | Date[], mode: DateMode | DateMode[]): void {
        this.switchMode = Array.isArray(mode) ? mode[0] : mode;
    }

    submitForm(): void {
        console.log(this.form.value);
    }

    private range(start: number, end: number): number[] {
        const result: number[] = [];
        for (let i = start; i < end; i += 1) {
            result.push(i);
        }
        return result;
    }
}
