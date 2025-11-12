import { Component, TemplateRef, ViewChild } from '@angular/core';
import { concatMap } from 'rxjs/operators';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzMessageComponent, NzMessageService } from 'ng-zorro-antd/message';

@Component({
    selector: 'nz-demo-message-examples',
    imports: [NzButtonModule, NzGridModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Info</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="showInfo()">
                    Display normal message
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Types</h2>

                <button
                    nz-button
                    (click)="showType('success')">
                    Success
                </button>

                <button
                    nz-button
                    (click)="showType('error')">
                    Error
                </button>

                <button
                    nz-button
                    (click)="showType('warning')">
                    Warning
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Duration</h2>

                <button
                    nz-button
                    (click)="showDuration()">
                    Customized display duration
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Loading</h2>

                <button
                    nz-button
                    (click)="showLoading()">
                    Display a loading indicator
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Sequential Close</h2>

                <button
                    nz-button
                    (click)="startSequence()">
                    Display a sequence of messages
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Style</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="showCustom()">
                    Open the notification box
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Template</h2>

                <button
                    nz-button
                    (click)="showTemplate()">
                    Display a custom template
                </button>

                <ng-template
                    #customTemplate
                    let-data="data">
                    My Favorite Framework is {{ data }}
                </ng-template>
            </div>
        </div>
    `,
    styles: [
        `
            button {
                margin-right: 8px;
                margin-bottom: 8px;
            }
            :host ::ng-deep .custom-class {
                color: #0c7a43;
            }
        `,
    ],
})
export class NzMessageDemoComponent {
    @ViewChild('customTemplate', { static: true })
    customTemplate!: TemplateRef<{
        $implicit: NzMessageComponent;
        data: string;
    }>;

    constructor(private readonly messageService: NzMessageService) {}

    showInfo(): void {
        this.messageService.info('This is a normal message');
    }

    showType(type: 'success' | 'error' | 'warning'): void {
        this.messageService.create(type, `This is a message of ${type}`);
    }

    showDuration(): void {
        this.messageService.success('This message will disappear in 10 seconds', {
            nzDuration: 10000,
        });
    }

    showLoading(): void {
        const id = this.messageService.loading('Action in progress..', { nzDuration: 0 }).messageId;
        setTimeout(() => {
            this.messageService.remove(id);
        }, 2500);
    }

    startSequence(): void {
        this.messageService
            .loading('Action in progress', { nzDuration: 2500 })
            .onClose!.pipe(
                concatMap(() => this.messageService.success('Loading finished', { nzDuration: 2500 }).onClose!),
                concatMap(
                    () => this.messageService.info('Loading finished is finished', { nzDuration: 2500 }).onClose!,
                ),
            )
            .subscribe(() => {
                console.log('All completed!');
            });
    }

    showCustom(): void {
        this.messageService.success('This is the content of the notification');
    }

    showTemplate(): void {
        this.messageService.success(this.customTemplate, { nzData: 'Angular' });
    }
}
