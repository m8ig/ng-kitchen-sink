import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzSwitchModule } from 'ng-zorro-antd/switch';

@Component({
    selector: 'nz-demo-popconfirm-examples',
    imports: [FormsModule, NzButtonModule, NzGridModule, NzIconModule, NzPopconfirmModule, NzSwitchModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <a
                    nz-popconfirm
                    nzPopconfirmTitle="Are you sure delete this task?"
                    (nzOnConfirm)="confirm()"
                    (nzOnCancel)="cancel()">
                    Delete
                </a>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Async Observable</h2>

                <button
                    nz-button
                    nzType="primary"
                    nz-popconfirm
                    nzPopconfirmTitle="Title"
                    [nzBeforeConfirm]="beforeConfirmObservable"
                    (nzOnConfirm)="confirm()"
                    (nzOnCancel)="cancel()">
                    Open Popconfirm with async logic
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Async Promise</h2>

                <button
                    nz-button
                    nzType="primary"
                    nz-popconfirm
                    nzPopconfirmTitle="Title"
                    [nzBeforeConfirm]="beforeConfirmPromise"
                    (nzOnConfirm)="confirm()"
                    (nzOnCancel)="cancel()">
                    Open Popconfirm with Promise
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Icon</h2>

                <a
                    nz-popconfirm
                    nzPopconfirmTitle="Are you sure?"
                    [nzIcon]="iconTpl">
                    Delete
                </a>

                <ng-template #iconTpl>
                    <nz-icon
                        nzType="question-circle-o"
                        style="color: red;" />
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Hide Arrow</h2>

                <a
                    nz-popconfirm
                    nzPopconfirmTitle="Are you sure?"
                    [nzPopconfirmShowArrow]="false">
                    Delete
                </a>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Dynamic Trigger</h2>

                <a
                    nz-popconfirm
                    nzPopconfirmTitle="Are you sure delete this task?"
                    [nzCondition]="switchValue"
                    (nzOnConfirm)="confirm()"
                    (nzOnCancel)="cancel()">
                    Delete a task
                </a>

                <br />
                <br />

                Whether directly execute:

                <nz-switch [(ngModel)]="switchValue"></nz-switch>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Locale</h2>

                <a
                    nz-popconfirm
                    nzPopconfirmTitle="Are you sure?"
                    nzOkText="ok"
                    nzCancelText="cancel"
                    (nzOnConfirm)="confirm()"
                    (nzOnCancel)="cancel()">
                    delete
                </a>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Placement</h2>

                <div class="placement-container">
                    <div class="placement-row">
                        <button
                            nz-popconfirm
                            nzPopconfirmTitle="Are you sure delete this task?"
                            (nzOnConfirm)="confirm()"
                            (nzOnCancel)="cancel()"
                            nzPopconfirmPlacement="topLeft"
                            nz-button>
                            TL
                        </button>

                        <button
                            nz-popconfirm
                            nzPopconfirmTitle="Are you sure delete this task?"
                            (nzOnConfirm)="confirm()"
                            (nzOnCancel)="cancel()"
                            nzPopconfirmPlacement="top"
                            nz-button>
                            Top
                        </button>

                        <button
                            nz-popconfirm
                            nzPopconfirmTitle="Are you sure delete this task?"
                            (nzOnConfirm)="confirm()"
                            (nzOnCancel)="cancel()"
                            nzPopconfirmPlacement="topRight"
                            nz-button>
                            TR
                        </button>
                    </div>

                    <div class="placement-row middle">
                        <button
                            nz-popconfirm
                            nzPopconfirmTitle="Are you sure delete this task?"
                            (nzOnConfirm)="confirm()"
                            (nzOnCancel)="cancel()"
                            nzPopconfirmPlacement="leftTop"
                            nz-button>
                            LT
                        </button>

                        <button
                            nz-popconfirm
                            nzPopconfirmTitle="Are you sure delete this task?"
                            (nzOnConfirm)="confirm()"
                            (nzOnCancel)="cancel()"
                            nzPopconfirmPlacement="left"
                            nz-button>
                            Left
                        </button>

                        <button
                            nz-popconfirm
                            nzPopconfirmTitle="Are you sure delete this task?"
                            (nzOnConfirm)="confirm()"
                            (nzOnCancel)="cancel()"
                            nzPopconfirmPlacement="leftBottom"
                            nz-button>
                            LB
                        </button>

                        <button
                            nz-popconfirm
                            nzPopconfirmTitle="Are you sure delete this task?"
                            (nzOnConfirm)="confirm()"
                            (nzOnCancel)="cancel()"
                            nzPopconfirmPlacement="rightTop"
                            nz-button>
                            RT
                        </button>

                        <button
                            nz-popconfirm
                            nzPopconfirmTitle="Are you sure delete this task?"
                            (nzOnConfirm)="confirm()"
                            (nzOnCancel)="cancel()"
                            nzPopconfirmPlacement="right"
                            nz-button>
                            Right
                        </button>

                        <button
                            nz-popconfirm
                            nzPopconfirmTitle="Are you sure delete this task?"
                            (nzOnConfirm)="confirm()"
                            (nzOnCancel)="cancel()"
                            nzPopconfirmPlacement="rightBottom"
                            nz-button>
                            RB
                        </button>
                    </div>

                    <div class="placement-row">
                        <button
                            nz-popconfirm
                            nzPopconfirmTitle="Are you sure delete this task?"
                            (nzOnConfirm)="confirm()"
                            (nzOnCancel)="cancel()"
                            nzPopconfirmPlacement="bottomLeft"
                            nz-button>
                            BL
                        </button>

                        <button
                            nz-popconfirm
                            nzPopconfirmTitle="Are you sure delete this task?"
                            (nzOnConfirm)="confirm()"
                            (nzOnCancel)="cancel()"
                            nzPopconfirmPlacement="bottom"
                            nz-button>
                            Bottom
                        </button>

                        <button
                            nz-popconfirm
                            nzPopconfirmTitle="Are you sure delete this task?"
                            (nzOnConfirm)="confirm()"
                            (nzOnCancel)="cancel()"
                            nzPopconfirmPlacement="bottomRight"
                            nz-button>
                            BR
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `,
    styles: [
        `
            button {
                margin-right: 8px;
                margin-bottom: 8px;
            }
            .placement-container {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 12px;
            }
            .placement-row {
                display: flex;
                justify-content: center;
                gap: 8px;
            }
            .placement-row.middle {
                gap: 16px;
                flex-wrap: wrap;
            }
        `,
    ],
})
export class NzPopconfirmDemoComponent {
    switchValue = false;

    constructor(private nzMessageService: NzMessageService) {}

    cancel(): void {
        this.nzMessageService.info('click cancel');
    }

    confirm(): void {
        this.nzMessageService.info('click confirm');
    }

    beforeConfirmObservable = (): Observable<boolean> =>
        new Observable((observer) => {
            setTimeout(() => {
                observer.next(true);
                observer.complete();
            }, 3000);
        });

    beforeConfirmPromise = (): Promise<boolean> =>
        new Promise((resolve) => {
            setTimeout(() => resolve(true), 3000);
        });
}
