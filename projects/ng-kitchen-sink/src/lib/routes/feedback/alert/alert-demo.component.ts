import { Component } from '@angular/core';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzSpaceModule } from 'ng-zorro-antd/space';

@Component({
    selector: 'nz-demo-alert-examples',
    imports: [NzAlertModule, NzButtonModule, NzGridModule, NzSpaceModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-alert
                    nzType="success"
                    nzMessage="Success Text"></nz-alert>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Closable</h2>

                <nz-alert
                    nzType="warning"
                    nzCloseable
                    nzMessage="Warning Text Warning Text Warning Text Warning Text Warning Text Warning Text Warning Text"
                    (nzOnClose)="afterClose()"></nz-alert>

                <nz-alert
                    nzType="error"
                    nzCloseable
                    nzMessage="Error Text"
                    nzDescription="Error Description Error Description Error Description Error Description Error Description Error Description"
                    (nzOnClose)="afterClose()"></nz-alert>

                <nz-alert
                    nzType="info"
                    nzMessage="Info Text"
                    nzCloseText="Close Now"></nz-alert>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Description</h2>

                <nz-alert
                    nzType="success"
                    nzMessage="Success Text"
                    nzDescription="Success Description Success Description Success Description"></nz-alert>

                <nz-alert
                    nzType="info"
                    nzMessage="Info Text"
                    nzDescription="Info Description Info Description Info Description Info Description"></nz-alert>

                <nz-alert
                    nzType="warning"
                    nzMessage="Warning Text"
                    nzDescription="Warning Description Warning Description Warning Description Warning Description"></nz-alert>

                <nz-alert
                    nzType="error"
                    nzMessage="Error Text"
                    nzDescription="Error Description Error Description Error Description Error Description"></nz-alert>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Icon</h2>

                <nz-alert
                    nzType="success"
                    nzMessage="Success Tips"
                    nzShowIcon></nz-alert>

                <nz-alert
                    nzType="info"
                    nzMessage="Informational Notes"
                    nzShowIcon></nz-alert>

                <nz-alert
                    nzType="warning"
                    nzMessage="Warning"
                    nzShowIcon></nz-alert>

                <nz-alert
                    nzType="error"
                    nzMessage="Error"
                    nzShowIcon></nz-alert>

                <nz-alert
                    nzType="success"
                    nzMessage="Success Tips"
                    nzDescription="Detailed description and advices about successful copywriting."
                    nzShowIcon></nz-alert>

                <nz-alert
                    nzType="info"
                    nzMessage="Informational Notes"
                    nzDescription="Additional description and informations about copywriting."
                    nzShowIcon></nz-alert>

                <nz-alert
                    nzType="warning"
                    nzMessage="Warning"
                    nzDescription="This is a warning notice about copywriting."
                    nzShowIcon></nz-alert>

                <nz-alert
                    nzType="error"
                    nzMessage="Error"
                    nzDescription="This is an error message about copywriting."
                    nzShowIcon></nz-alert>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Icon</h2>

                <nz-alert
                    nzType="success"
                    nzMessage="Success Tips"
                    nzDescription="Detailed description and advices about successful copywriting."
                    [nzIcon]="customIconTemplate"
                    nzShowIcon></nz-alert>

                <ng-template #customIconTemplate>
                    <div>S</div>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Banner</h2>

                <nz-alert
                    nzBanner
                    nzMessage="Warning text"></nz-alert>

                <nz-alert
                    nzBanner
                    nzMessage="Very long warning text warning text text text text text text text"
                    nzCloseable></nz-alert>

                <nz-alert
                    nzBanner
                    nzMessage="Warning text without icon"
                    [nzShowIcon]="false"></nz-alert>

                <nz-alert
                    nzBanner
                    nzType="error"
                    nzMessage="Error text"></nz-alert>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Style</h2>

                <nz-alert
                    nzType="success"
                    nzMessage="Success Text"></nz-alert>

                <nz-alert
                    nzType="info"
                    nzMessage="Info Text"></nz-alert>

                <nz-alert
                    nzType="warning"
                    nzMessage="Warning Text"></nz-alert>

                <nz-alert
                    nzType="error"
                    nzMessage="Error Text"></nz-alert>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Action</h2>

                <nz-alert
                    nzShowIcon
                    nzType="success"
                    nzMessage="Success Text"
                    [nzAction]="actionTemplate1"></nz-alert>

                <ng-template #actionTemplate1>
                    <button
                        nz-button
                        nzSize="small"
                        nzType="text"
                        (click)="doAction('undo')">
                        Undo
                    </button>
                </ng-template>

                <br />

                <nz-alert
                    nzShowIcon
                    nzType="error"
                    nzMessage="Error Text"
                    [nzDescription]="descriptionTemplate1"
                    [nzAction]="actionTemplate2"></nz-alert>

                <ng-template #descriptionTemplate1>
                    <p>Error Description Error Description Error Description Error Description</p>
                </ng-template>

                <ng-template #actionTemplate2>
                    <button
                        nz-button
                        nzSize="small"
                        nzType="default"
                        nzDanger
                        (click)="doAction('detail')">
                        Detail
                    </button>
                </ng-template>

                <br />

                <nz-alert
                    nzCloseable
                    nzType="warning"
                    nzMessage="Warning Text"
                    [nzAction]="actionTemplate3"></nz-alert>

                <ng-template #actionTemplate3>
                    <button
                        nz-button
                        nzSize="small"
                        nzType="primary"
                        nzGhost
                        (click)="doAction('ignore')">
                        Ignore
                    </button>
                </ng-template>

                <br />

                <nz-alert
                    nzShowIcon
                    nzType="info"
                    nzMessage="Info Text"
                    [nzDescription]="descriptionTemplate2"
                    [nzAction]="actionTemplate4"></nz-alert>

                <ng-template #descriptionTemplate2>
                    <p>Info Description Info Description Info Description Info Description</p>
                </ng-template>

                <ng-template #actionTemplate4>
                    <nz-space nzDirection="vertical">
                        <button
                            *nzSpaceItem
                            nz-button
                            nzSize="small"
                            nzType="primary"
                            (click)="doAction('accept')">
                            Accept
                        </button>

                        <button
                            *nzSpaceItem
                            nz-button
                            nzSize="small"
                            nzType="default"
                            nzDanger
                            (click)="doAction('decline')">
                            Decline
                        </button>
                    </nz-space>
                </ng-template>
            </div>
        </div>
    `,
    styles: [
        `
            nz-alert {
                margin-bottom: 16px;
            }
        `,
    ],
})
export class NzAlertDemoComponent {
    afterClose(): void {
        console.log('close');
    }

    doAction(action: string): void {
        console.log(`Do alert's action: ${action}`);
    }
}
