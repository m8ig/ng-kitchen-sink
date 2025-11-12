import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzSwitchModule } from 'ng-zorro-antd/switch';

@Component({
    selector: 'nz-demo-switch-examples',
    imports: [FormsModule, NzButtonModule, NzGridModule, NzSwitchModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>
                <nz-switch [(ngModel)]="basicChecked"></nz-switch>
                <nz-switch
                    [(ngModel)]="basicChecked"
                    nzSize="small"></nz-switch>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Controlled</h2>
                <nz-switch
                    [ngModel]="controlledChecked"
                    (ngModelChange)="onControlledChange($event)"></nz-switch>
                <button
                    nz-button
                    nzType="default"
                    (click)="toggleControlled()">
                    Toggle
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Disabled</h2>
                <nz-switch nzDisabled></nz-switch>
                <nz-switch
                    nzDisabled
                    [ngModel]="true"></nz-switch>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Loading</h2>
                <nz-switch
                    nzLoading
                    [(ngModel)]="loadingChecked"></nz-switch>
                <nz-switch
                    [nzLoading]="loading"
                    [(ngModel)]="loadingChecked"></nz-switch>
                <button
                    nz-button
                    nzType="link"
                    (click)="loading = !loading">
                    Toggle Loading
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>With Text</h2>
                <nz-switch
                    nzCheckedChildren="开"
                    nzUnCheckedChildren="关"
                    [(ngModel)]="textChecked"></nz-switch>
                <nz-switch
                    nzCheckedChildren="1"
                    nzUnCheckedChildren="0"
                    [(ngModel)]="textChecked"></nz-switch>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>With Icon</h2>
                <nz-switch
                    nzCheckedChildren="✓"
                    nzUnCheckedChildren="✗"
                    [(ngModel)]="iconChecked"></nz-switch>
            </div>
        </div>
    `,
    styles: [
        `
            nz-switch,
            button {
                margin-right: 8px;
                margin-bottom: 8px;
            }
        `,
    ],
})
export class NzSwitchDemoComponent {
    basicChecked = true;
    controlledChecked = false;
    loadingChecked = true;
    loading = false;
    textChecked = true;
    iconChecked = true;

    toggleControlled(): void {
        this.controlledChecked = !this.controlledChecked;
    }

    onControlledChange(value: boolean): void {
        this.controlledChecked = value;
    }
}
