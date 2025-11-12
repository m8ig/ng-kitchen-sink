import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { NzAffixModule } from 'ng-zorro-antd/affix';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';

@Component({
    selector: 'nz-demo-affix-examples',
    imports: [CommonModule, NzAffixModule, NzButtonModule, NzGridModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Affix To Viewport</h2>

                <nz-affix
                    [nzOffsetTop]="120"
                    (nzChange)="handleChange($event)">
                    <button
                        nz-button
                        nzType="primary">
                        120px to affix top
                    </button>
                </nz-affix>

                <nz-affix [nzOffsetBottom]="120">
                    <button
                        nz-button
                        nzType="default">
                        120px to affix bottom
                    </button>
                </nz-affix>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Affix Inside Container</h2>

                <div
                    class="scrollable"
                    #container>
                    <div class="scrollable-inner">
                        <nz-affix [nzTarget]="container">
                            <button
                                nz-button
                                nzType="primary">
                                Fixed at container top
                            </button>
                        </nz-affix>
                    </div>
                </div>
            </div>
        </div>

        <div
            class="logs"
            *ngIf="logs().length">
            <h3>Change Events</h3>

            <ul>
                @for (entry of logs(); track entry) {
                    <li>{{ entry }}</li>
                }
            </ul>
        </div>
    `,
    styles: [
        `
            .scrollable {
                height: 200px;
                overflow-y: auto;
                border: 1px solid #f0f0f0;
            }
            .scrollable-inner {
                height: 400px;
                padding-top: 80px;
                background: linear-gradient(180deg, #fafafa 0%, #e6f7ff 100%);
            }
            .logs {
                margin-top: 24px;
            }
        `,
    ],
})
export class NzAffixDemoComponent {
    logs = signal<string[]>([]);

    handleChange(status: boolean): void {
        const prefix = status ? 'Affixed' : 'Unaffixed';
        this.logs.update((list) => [`${prefix} at ${new Date().toLocaleTimeString()}`, ...list]);
    }
}
