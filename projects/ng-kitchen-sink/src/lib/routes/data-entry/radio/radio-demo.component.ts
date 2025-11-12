import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzRadioModule } from 'ng-zorro-antd/radio';

interface RadioOption {
    label: string;
    value: string;
    disabled?: boolean;
}

@Component({
    selector: 'nz-demo-radio-examples',
    imports: [FormsModule, NzGridModule, NzRadioModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <label
                    nz-radio
                    [(ngModel)]="basicValue"
                    nzValue="A">
                    A
                </label>

                <label
                    nz-radio
                    [(ngModel)]="basicValue"
                    nzValue="B">
                    B
                </label>

                <label
                    nz-radio
                    [(ngModel)]="basicValue"
                    nzValue="C">
                    C
                </label>

                <label
                    nz-radio
                    [(ngModel)]="basicValue"
                    nzValue="D">
                    D
                </label>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Disabled</h2>

                <label
                    nz-radio
                    nzDisabled>
                    Disabled
                </label>

                <br />

                <label
                    nz-radio
                    nzDisabled
                    [ngModel]="true">
                    Disabled Checked
                </label>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Radio Group</h2>

                <nz-radio-group [(ngModel)]="groupValue">
                    <label
                        nz-radio
                        nzValue="A">
                        A
                    </label>

                    <label
                        nz-radio
                        nzValue="B">
                        B
                    </label>

                    <label
                        nz-radio
                        nzValue="C">
                        C
                    </label>

                    <label
                        nz-radio
                        nzValue="D">
                        D
                    </label>
                </nz-radio-group>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Group Options</h2>

                <!-- <nz-radio-group
                    [(ngModel)]="optionsValue"
                    [nzOptions]="options"></nz-radio-group> -->
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Button Style</h2>

                <nz-radio-group [(ngModel)]="buttonValue">
                    <label
                        nz-radio-button
                        nzValue="Hangzhou">
                        Hangzhou
                    </label>

                    <label
                        nz-radio-button
                        nzValue="Shanghai">
                        Shanghai
                    </label>

                    <label
                        nz-radio-button
                        nzValue="Beijing">
                        Beijing
                    </label>

                    <label
                        nz-radio-button
                        nzValue="Chengdu">
                        Chengdu
                    </label>
                </nz-radio-group>

                <br />
                <br />

                <nz-radio-group
                    [(ngModel)]="solidValue"
                    nzButtonStyle="solid">
                    <label
                        nz-radio-button
                        nzValue="Apple">
                        Apple
                    </label>

                    <label
                        nz-radio-button
                        nzValue="Pear">
                        Pear
                    </label>

                    <label
                        nz-radio-button
                        nzValue="Orange"
                        nzDisabled>
                        Orange
                    </label>
                </nz-radio-group>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Sizes</h2>

                <nz-radio-group
                    nzSize="large"
                    [(ngModel)]="sizeValue">
                    <label
                        nz-radio-button
                        nzValue="small">
                        Large
                    </label>

                    <label
                        nz-radio-button
                        nzValue="default">
                        Default
                    </label>

                    <label
                        nz-radio-button
                        nzValue="big">
                        Big
                    </label>
                </nz-radio-group>

                <br />
                <br />

                <nz-radio-group [(ngModel)]="sizeValue">
                    <label
                        nz-radio-button
                        nzValue="small">
                        Large
                    </label>

                    <label
                        nz-radio-button
                        nzValue="default">
                        Default
                    </label>

                    <label
                        nz-radio-button
                        nzValue="big">
                        Big
                    </label>
                </nz-radio-group>

                <br />
                <br />

                <nz-radio-group
                    nzSize="small"
                    [(ngModel)]="sizeValue">
                    <label
                        nz-radio-button
                        nzValue="small">
                        Large
                    </label>

                    <label
                        nz-radio-button
                        nzValue="default">
                        Default
                    </label>

                    <label
                        nz-radio-button
                        nzValue="big">
                        Big
                    </label>
                </nz-radio-group>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Vertical Group</h2>
                <nz-radio-group [(ngModel)]="verticalValue">
                    <label
                        nz-radio
                        nzValue="A">
                        A
                    </label>

                    <br />

                    <label
                        nz-radio
                        nzValue="B">
                        B
                    </label>

                    <br />

                    <label
                        nz-radio
                        nzValue="C">
                        C
                    </label>
                </nz-radio-group>
            </div>
        </div>
    `,
    styles: [
        `
            label[nz-radio],
            label[nz-radio-button] {
                margin-right: 8px;
            }
        `,
    ],
})
export class NzRadioDemoComponent {
    basicValue = 'A';
    groupValue = 'A';
    optionsValue = 'Pear';
    buttonValue = 'Hangzhou';
    solidValue = 'Apple';
    sizeValue = 'default';
    verticalValue = 'A';

    options: RadioOption[] = [
        { label: 'Apple', value: 'Apple' },
        { label: 'Pear', value: 'Pear' },
        { label: 'Orange', value: 'Orange', disabled: true },
    ];
}
