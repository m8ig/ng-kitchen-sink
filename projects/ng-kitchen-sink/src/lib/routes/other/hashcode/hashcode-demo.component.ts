import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzHashCodeModule } from 'ng-zorro-antd/hash-code';

@Component({
    selector: 'nz-demo-hashcode-examples',
    imports: [CommonModule, NzGridModule, NzHashCodeModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-hash-code [nzValue]="hashValue"></nz-hash-code>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Primary &amp; Strip</h2>

                <nz-hash-code
                    [nzValue]="hashValue"
                    nzType="primary"></nz-hash-code>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Shapes</h2>

                <nz-hash-code
                    [nzValue]="hashValue"
                    nzShape="circle"></nz-hash-code>

                <nz-hash-code
                    [nzValue]="hashValue"
                    nzShape="rect"></nz-hash-code>

                <nz-hash-code
                    [nzValue]="hashValue"
                    nzSingle></nz-hash-code>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Logo &amp; Copy</h2>

                <nz-hash-code
                    [nzValue]="hashValue"
                    nzLogo="Antd"
                    (nzOnCopy)="handleCopy($event)"></nz-hash-code>
            </div>
        </div>

        <div
            class="logs"
            *ngIf="logs().length">
            <h3>Copy Log</h3>

            <ul>
                @for (entry of logs(); track entry) {
                    <li>{{ entry }}</li>
                }
            </ul>
        </div>
    `,
    styles: [
        `
            nz-hash-code {
                margin-right: 16px;
                margin-bottom: 16px;
            }
            .logs {
                margin-top: 24px;
            }
        `,
    ],
})
export class NzHashCodeDemoComponent {
    hashValue = 'dfb5fe9ef7b99b2b1db102114a6d7d445d992f40a5d575f801c148990199a068';
    logs = signal<string[]>([]);

    handleCopy(value: string): void {
        this.logs.update((list) => [`Copied: ${value}`, ...list]);
    }
}
