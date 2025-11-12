import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzColorPickerModule } from 'ng-zorro-antd/color-picker';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzInputModule } from 'ng-zorro-antd/input';

@Component({
    selector: 'nz-demo-color-picker-examples',
    imports: [
        FormsModule,
        JsonPipe,
        ReactiveFormsModule,
        NzButtonModule,
        NzColorPickerModule,
        NzFlexModule,
        NzFormModule,
        NzGridModule,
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
                <nz-color-picker></nz-color-picker>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Allow Clear</h2>
                <nz-color-picker
                    nzAllowClear
                    nzTitle="Allow Clear"></nz-color-picker>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Disable Alpha</h2>
                <nz-color-picker nzDisabledAlpha></nz-color-picker>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Disabled</h2>
                <nz-color-picker
                    nzDisabled
                    nzShowText></nz-color-picker>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Flip Flop Trigger</h2>
                <nz-color-picker
                    [nzFlipFlop]="flipFlop"
                    [(ngModel)]="flipFlopColor"></nz-color-picker>
                <ng-template #flipFlop>
                    <button
                        nz-button
                        nzType="primary"
                        [style.background-color]="flipFlopColor">
                        Color
                    </button>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Formats</h2>
                <div
                    nz-flex
                    nzVertical
                    nzGap="12px">
                    <div class="format-item">
                        <nz-color-picker
                            nzFormat="hex"
                            [(ngModel)]="hex"></nz-color-picker>
                        HEX: {{ hex }}
                    </div>
                    <div class="format-item">
                        <nz-color-picker
                            nzFormat="hsb"
                            [(ngModel)]="hsb"></nz-color-picker>
                        HSB: {{ hsb }}
                    </div>
                    <div class="format-item">
                        <nz-color-picker
                            nzFormat="rgb"
                            [(ngModel)]="rgb"></nz-color-picker>
                        RGB: {{ rgb }}
                    </div>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Show Text</h2>
                <nz-color-picker nzShowText></nz-color-picker>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Sizes</h2>
                <div
                    nz-flex
                    nzVertical
                    nzGap="12px">
                    <nz-color-picker nzSize="large"></nz-color-picker>
                    <nz-color-picker></nz-color-picker>
                    <nz-color-picker nzSize="small"></nz-color-picker>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Trigger</h2>
                <nz-color-picker nzTrigger="hover"></nz-color-picker>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Color Blocks</h2>
                <div class="block-row">
                    <nz-color-block nzSize="small"></nz-color-block>
                    <nz-color-block></nz-color-block>
                    <nz-color-block nzSize="large"></nz-color-block>
                </div>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Use with Form</h2>
                <form
                    nz-form
                    [formGroup]="form"
                    (ngSubmit)="submitForm()">
                    <nz-form-item>
                        <nz-form-label [nzSpan]="4">Name</nz-form-label>
                        <nz-form-control [nzSpan]="16">
                            <input
                                nz-input
                                formControlName="username" />
                        </nz-form-control>
                    </nz-form-item>
                    <nz-form-item>
                        <nz-form-label [nzSpan]="4">Color</nz-form-label>
                        <nz-form-control [nzSpan]="16">
                            <nz-color-picker
                                formControlName="colorPicker"
                                nzShowText></nz-color-picker>
                        </nz-form-control>
                    </nz-form-item>
                    <nz-form-item>
                        <nz-form-control
                            [nzSpan]="16"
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
            .format-item {
                display: flex;
                align-items: center;
                gap: 8px;
            }

            nz-color-picker {
                margin-right: 8px;
            }

            .block-row nz-color-block {
                margin-right: 12px;
            }

            .mt8 {
                margin-top: 8px;
            }
        `,
    ],
})
export class NzColorPickerDemoComponent {
    flipFlopColor = '#1677ff';

    hex = '#1677ff';
    hsb = 'hsb(215, 91%, 100%)';
    rgb = 'rgb(22, 119, 255)';

    private readonly formBuilder = inject(FormBuilder);
    form = this.formBuilder.group({
        username: ['color-picker', [Validators.required]],
        colorPicker: ['#1677ff'],
    });

    submitForm(): void {
        console.log(this.form.value);
    }
}
