import { Component, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NZ_MODAL_DATA, NzModalModule, NzModalRef, NzModalService } from 'ng-zorro-antd/modal';

interface ModalServiceData {
    favoriteLibrary: string;
    favoriteFramework: string;
}

@Component({
    selector: 'nz-demo-modal-examples',
    imports: [NzButtonModule, NzGridModule, NzModalModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openBasic()">
                    Show Modal
                </button>

                <nz-modal
                    nzTitle="The first Modal"
                    [(nzVisible)]="basicVisible"
                    (nzOnCancel)="closeBasic()"
                    (nzOnOk)="confirmBasic()">
                    <ng-container *nzModalContent>
                        <p>Content one</p>
                        <p>Content two</p>
                        <p>Content three</p>
                    </ng-container>
                </nz-modal>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Async</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openAsync()">
                    Show Modal
                </button>

                <nz-modal
                    [(nzVisible)]="asyncVisible"
                    nzTitle="Modal Title"
                    [nzOkLoading]="asyncOkLoading"
                    (nzOnCancel)="closeAsync()"
                    (nzOnOk)="confirmAsync()">
                    <p *nzModalContent>Modal Content</p>
                </nz-modal>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Draggable</h2>

                <button
                    nz-button
                    (click)="openDraggable()">
                    Open Draggable Modal
                </button>

                <nz-modal
                    nzDraggable
                    nzCentered
                    [(nzVisible)]="draggableVisible"
                    nzTitle="Draggable Modal"
                    (nzOnCancel)="closeDraggable()"
                    (nzOnOk)="confirmDraggable()">
                    <ng-container *nzModalContent>
                        <p>Just don't learn physics at school and your life will be full of magic and miracles.</p>

                        <p>Day before yesterday I saw a rabbit, and yesterday a deer, and today, you.</p>
                    </ng-container>
                </nz-modal>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Position</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openTop()">
                    Display a modal dialog at 20px to Top
                </button>

                <nz-modal
                    [nzStyle]="{ top: '20px' }"
                    [(nzVisible)]="topVisible"
                    nzTitle="20px to Top"
                    (nzOnCancel)="closeTop()"
                    (nzOnOk)="confirmTop()">
                    <ng-container *nzModalContent>
                        <p>some contents...</p>
                        <p>some contents...</p>
                        <p>some contents...</p>
                    </ng-container>
                </nz-modal>

                <br />
                <br />

                <button
                    nz-button
                    nzType="primary"
                    (click)="openCentered()">
                    Vertically centered modal dialog
                </button>

                <nz-modal
                    [(nzVisible)]="centerVisible"
                    nzTitle="Vertically centered modal dialog"
                    nzCentered
                    (nzOnCancel)="closeCentered()"
                    (nzOnOk)="confirmCentered()">
                    <ng-container *nzModalContent>
                        <p>some contents...</p>
                        <p>some contents...</p>
                        <p>some contents...</p>
                    </ng-container>
                </nz-modal>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Footer Templates</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openFooter()">
                    Show Modal
                </button>

                <nz-modal
                    [(nzVisible)]="footerVisible"
                    [nzTitle]="footerTitle"
                    [nzContent]="footerContent"
                    [nzFooter]="footerButtons"
                    (nzOnCancel)="closeFooter()">
                    <ng-template #footerTitle>Custom Modal Title</ng-template>

                    <ng-template #footerContent>
                        <p>Modal Content</p>
                        <p>Modal Content</p>
                        <p>Modal Content</p>
                        <p>Modal Content</p>
                        <p>Modal Content</p>
                    </ng-template>

                    <ng-template #footerButtons>
                        <span>Modal Footer:</span>

                        <button
                            nz-button
                            nzType="default"
                            (click)="closeFooter()">
                            Custom Callback
                        </button>

                        <button
                            nz-button
                            nzType="primary"
                            (click)="confirmFooter()"
                            [nzLoading]="footerConfirmLoading">
                            Custom Submit
                        </button>
                    </ng-template>
                </nz-modal>

                <br />
                <br />

                <button
                    nz-button
                    nzType="primary"
                    (click)="openFooterTemplate()">
                    In Template
                </button>

                <br />
                <br />

                <button
                    nz-button
                    nzType="primary"
                    (click)="openFooterComponent()">
                    In Component
                </button>

                <nz-modal
                    nzTitle="Custom Modal Title"
                    [(nzVisible)]="footerTemplateVisible"
                    (nzOnCancel)="closeFooterTemplate()">
                    <div *nzModalContent>
                        <p>Modal Content</p>
                        <p>Modal Content</p>
                        <p>Modal Content</p>
                        <p>Modal Content</p>
                        <p>Modal Content</p>
                    </div>

                    <div *nzModalFooter>
                        <span>Modal Footer:</span>

                        <button
                            nz-button
                            nzType="default"
                            (click)="closeFooterTemplate()">
                            Custom Callback
                        </button>

                        <button
                            nz-button
                            nzType="primary"
                            (click)="confirmFooterTemplate()"
                            [nzLoading]="footerTemplateLoading">
                            Custom Submit
                        </button>
                    </div>
                </nz-modal>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Locale</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openLocale()">
                    Modal
                </button>
                <nz-modal
                    [(nzVisible)]="localeVisible"
                    nzTitle="Modal"
                    nzOkText="Ok"
                    nzCancelText="Cancel"
                    (nzOnOk)="confirmLocale()"
                    (nzOnCancel)="closeLocale()">
                    <ng-container *nzModalContent>
                        <p>Bla bla ...</p>
                        <p>Bla bla ...</p>
                        <p>Bla bla ...</p>
                    </ng-container>
                </nz-modal>
                <br />
                <br />
                <button
                    nz-button
                    nzType="primary"
                    (click)="confirmLocaleModal()">
                    Confirm
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Info / Manual</h2>

                <div class="button-stack">
                    <button
                        nz-button
                        (click)="info()">
                        Info
                    </button>
                    <button
                        nz-button
                        (click)="success()">
                        Success
                    </button>
                    <button
                        nz-button
                        (click)="error()">
                        Error
                    </button>
                    <button
                        nz-button
                        (click)="warning()">
                        Warning
                    </button>
                </div>

                <button
                    nz-button
                    (click)="manualSuccess()">
                    Manual Success
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Confirm Variants</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="showConfirm()">
                    Confirm
                </button>

                <button
                    nz-button
                    nzType="dashed"
                    (click)="showDeleteConfirm()">
                    Delete
                </button>

                <button
                    nz-button
                    nzType="primary"
                    (click)="showPromiseConfirm()">
                    Promise Confirm
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Service</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="createStringModal()">
                    String
                </button>

                <button
                    nz-button
                    nzType="primary"
                    (click)="createTemplateModal(tplTitle, tplContent, tplFooter)">
                    Template
                </button>

                <ng-template #tplTitle>
                    <span>Title Template</span>
                </ng-template>

                <ng-template
                    #tplContent
                    let-params>
                    <p>some contents...</p>
                    <p>some contents...</p>
                    <p>{{ params?.value }}</p>
                </ng-template>

                <ng-template
                    #tplFooter
                    let-ref="modalRef">
                    <button
                        nz-button
                        (click)="ref.destroy()">
                        Destroy
                    </button>

                    <button
                        nz-button
                        nzType="primary"
                        (click)="destroyTplModal(ref)"
                        [nzLoading]="tplModalButtonLoading">
                        Close after submit
                    </button>
                </ng-template>

                <br />
                <br />

                <button
                    nz-button
                    nzType="primary"
                    (click)="createComponentModal()">
                    Use Component
                </button>

                <button
                    nz-button
                    nzType="primary"
                    (click)="createCustomButtonModal()">
                    Custom Button
                </button>

                <br />
                <br />

                <button
                    nz-button
                    nzType="primary"
                    (click)="openAndCloseAll()">
                    Open more modals then close all after 2s
                </button>
            </div>
        </div>
    `,
    styles: [
        `
            button {
                margin-right: 8px;
                margin-bottom: 8px;
            }
            .button-stack button {
                display: inline-block;
            }
        `,
    ],
})
export class NzModalDemoComponent {
    basicVisible = false;

    asyncVisible = false;
    asyncOkLoading = false;

    draggableVisible = false;

    topVisible = false;
    centerVisible = false;

    footerVisible = false;
    footerConfirmLoading = false;

    footerTemplateVisible = false;
    footerTemplateLoading = false;

    localeVisible = false;

    tplModalButtonLoading = false;

    constructor(
        private modal: NzModalService,
        private viewContainerRef: ViewContainerRef,
    ) {}

    openBasic(): void {
        this.basicVisible = true;
    }

    confirmBasic(): void {
        console.log('Button ok clicked!');
        this.basicVisible = false;
    }

    closeBasic(): void {
        console.log('Button cancel clicked!');
        this.basicVisible = false;
    }

    openAsync(): void {
        this.asyncVisible = true;
    }

    confirmAsync(): void {
        this.asyncOkLoading = true;
        setTimeout(() => {
            this.asyncVisible = false;
            this.asyncOkLoading = false;
        }, 3000);
    }

    closeAsync(): void {
        this.asyncVisible = false;
    }

    openDraggable(): void {
        this.draggableVisible = true;
    }

    confirmDraggable(): void {
        console.log('Button ok clicked!');
        this.draggableVisible = false;
    }

    closeDraggable(): void {
        console.log('Button cancel clicked!');
        this.draggableVisible = false;
    }

    openTop(): void {
        this.topVisible = true;
    }

    confirmTop(): void {
        console.log('点击了确定');
        this.topVisible = false;
    }

    closeTop(): void {
        this.topVisible = false;
    }

    openCentered(): void {
        this.centerVisible = true;
    }

    confirmCentered(): void {
        console.log('click ok');
        this.centerVisible = false;
    }

    closeCentered(): void {
        this.centerVisible = false;
    }

    openFooter(): void {
        this.footerVisible = true;
    }

    confirmFooter(): void {
        this.footerConfirmLoading = true;
        setTimeout(() => {
            this.footerVisible = false;
            this.footerConfirmLoading = false;
        }, 1000);
    }

    closeFooter(): void {
        this.footerVisible = false;
    }

    openFooterTemplate(): void {
        this.footerTemplateVisible = true;
    }

    confirmFooterTemplate(): void {
        this.footerTemplateLoading = true;
        setTimeout(() => {
            this.footerTemplateVisible = false;
            this.footerTemplateLoading = false;
        }, 3000);
    }

    closeFooterTemplate(): void {
        this.footerTemplateVisible = false;
    }

    openFooterComponent(): void {
        this.modal.create({
            nzTitle: 'Modal Title',
            nzContent: NzModalCustomFooterComponent,
        });
    }

    openLocale(): void {
        this.localeVisible = true;
    }

    confirmLocale(): void {
        this.localeVisible = false;
    }

    closeLocale(): void {
        this.localeVisible = false;
    }

    confirmLocaleModal(): void {
        this.modal.confirm({
            nzTitle: 'Confirm',
            nzContent: 'Bla bla ...',
            nzOkText: 'OK',
            nzCancelText: 'Cancel',
        });
    }

    info(): void {
        this.modal.info({
            nzTitle: 'This is a notification message',
            nzContent: '<p>some messages...some messages...</p><p>some messages...some messages...</p>',
            nzOnOk: () => console.log('Info OK'),
        });
    }

    success(): void {
        this.modal.success({
            nzTitle: 'This is a success message',
            nzContent: 'some messages...some messages...',
        });
    }

    error(): void {
        this.modal.error({
            nzTitle: 'This is an error message',
            nzContent: 'some messages...some messages...',
        });
    }

    warning(): void {
        this.modal.warning({
            nzTitle: 'This is an warning message',
            nzContent: 'some messages...some messages...',
        });
    }

    manualSuccess(): void {
        const modalRef = this.modal.success({
            nzTitle: 'This is a notification message',
            nzContent: 'This modal will be destroyed after 1 second',
        });

        setTimeout(() => modalRef.destroy(), 1000);
    }

    showConfirm(): void {
        this.modal.confirm({
            nzTitle: '<i>Do you Want to delete these items?</i>',
            nzContent: '<b>Some descriptions</b>',
            nzOnOk: () => console.log('OK'),
        });
    }

    showDeleteConfirm(): void {
        this.modal.confirm({
            nzTitle: 'Are you sure delete this task?',
            nzContent: '<b style="color: red;">Some descriptions</b>',
            nzOkText: 'Yes',
            nzOkType: 'primary',
            nzOkDanger: true,
            nzOnOk: () => console.log('OK'),
            nzCancelText: 'No',
            nzOnCancel: () => console.log('Cancel'),
        });
    }

    showPromiseConfirm(): void {
        this.modal.confirm({
            nzTitle: 'Do you Want to delete these items?',
            nzContent: 'When clicked the OK button, this dialog will be closed after 1 second',
            nzOnOk: () =>
                new Promise((resolve, reject) => {
                    setTimeout(Math.random() > 0.5 ? resolve : reject, 1000);
                }).catch(() => console.log('Oops errors!')),
        });
    }

    createStringModal(): void {
        this.modal.create({
            nzTitle: 'Modal Title',
            nzContent: 'string, will close after 1 sec',
            nzClosable: false,
            nzOnOk: () => new Promise((resolve) => setTimeout(resolve, 1000)),
        });
    }

    createTemplateModal(
        tplTitle: TemplateRef<{}>,
        tplContent: TemplateRef<{ value?: string }>,
        tplFooter: TemplateRef<{ modalRef: NzModalRef }>,
    ): void {
        this.modal.create({
            nzTitle: tplTitle,
            nzContent: tplContent,
            nzFooter: tplFooter,
            nzMaskClosable: false,
            nzClosable: false,
            nzOnOk: () => console.log('Click ok'),
        });
    }

    destroyTplModal(modalRef: NzModalRef): void {
        this.tplModalButtonLoading = true;
        setTimeout(() => {
            this.tplModalButtonLoading = false;
            modalRef.destroy();
        }, 1000);
    }

    createComponentModal(): void {
        const modal = this.modal.create<NzModalCustomComponent, ModalServiceData>({
            nzTitle: 'Modal Title',
            nzContent: NzModalCustomComponent,
            nzViewContainerRef: this.viewContainerRef,
            nzData: {
                favoriteLibrary: 'angular',
                favoriteFramework: 'angular',
            },
            nzOnOk: () => new Promise((resolve) => setTimeout(resolve, 1000)),
            nzFooter: [
                {
                    label: 'change component title from outside',
                    onClick: (componentInstance) => {
                        componentInstance!.title = 'title in inner component is changed';
                    },
                },
            ],
        });

        const instance = modal.getContentComponent();
        modal.afterOpen.subscribe(() => console.log('[afterOpen] emitted!'));
        modal.afterClose.subscribe((result) => console.log('[afterClose] The result is:', result));

        setTimeout(() => {
            instance.subtitle = 'sub title is changed';
        }, 2000);
    }

    createCustomButtonModal(): void {
        const modalRef: NzModalRef = this.modal.create({
            nzTitle: 'custom button demo',
            nzContent: 'pass array of button config to nzFooter to create multiple buttons',
            nzFooter: [
                {
                    label: 'Close',
                    shape: 'round',
                    onClick: () => modalRef.destroy(),
                },
                {
                    label: 'Confirm',
                    type: 'primary',
                    onClick: () =>
                        this.modal.confirm({
                            nzTitle: 'Confirm Modal Title',
                            nzContent: 'Confirm Modal Content',
                        }),
                },
                {
                    label: 'Change Button Status',
                    type: 'primary',
                    danger: true,
                    loading: false,
                    onClick(): void {
                        this.loading = true;
                        setTimeout(() => (this.loading = false), 1000);
                        setTimeout(() => {
                            this.loading = false;
                            this.disabled = true;
                            this.label = 'can not be clicked！';
                        }, 2000);
                    },
                },
                {
                    label: 'async load',
                    type: 'dashed',
                    onClick: () => new Promise((resolve) => setTimeout(resolve, 2000)),
                },
            ],
        });
    }

    openAndCloseAll(): void {
        let pos = 0;

        ['create', 'info', 'success', 'error'].forEach((method) =>
            // @ts-ignore
            this.modal[method]({
                nzMask: false,
                nzTitle: `Test ${method} title`,
                nzContent: `Test content: <b>${method}</b>`,
                nzStyle: {
                    position: 'absolute',
                    top: `${pos * 70}px`,
                    left: `${pos++ * 300}px`,
                },
            }),
        );

        this.modal.afterAllClose.subscribe(() => console.log('afterAllClose emitted!'));

        setTimeout(() => this.modal.closeAll(), 2000);
    }
}

@Component({
    selector: 'nz-modal-custom-component',
    imports: [NzButtonModule],
    template: `
        <div>
            <h2>{{ title }}</h2>
            <h4>{{ subtitle }}</h4>
            <p>
                My favorite framework is {{ nzModalData.favoriteFramework }} and my favorite library is
                {{ nzModalData.favoriteLibrary }}
            </p>
            <p>
                <span>Get Modal instance in component</span>
                <button
                    nz-button
                    nzType="primary"
                    (click)="destroyModal()">
                    destroy modal in the component
                </button>
            </p>
        </div>
    `,
})
export class NzModalCustomComponent {
    @Input() title?: string;
    @Input() subtitle?: string;

    readonly #modal = inject(NzModalRef);
    readonly nzModalData: ModalServiceData = inject(NZ_MODAL_DATA);

    destroyModal(): void {
        this.#modal.destroy({ data: 'this the result data' });
    }
}

@Component({
    selector: 'nz-modal-custom-footer-component',
    imports: [NzButtonModule, NzModalModule],
    template: `
        <div>
            <p>Modal Content</p>
            <p>Modal Content</p>
            <p>Modal Content</p>
            <p>Modal Content</p>
            <p>Modal Content</p>
        </div>
        <div *nzModalFooter>
            <button
                nz-button
                nzType="default"
                (click)="destroyModal()">
                Custom Callback
            </button>
            <button
                nz-button
                nzType="primary"
                (click)="destroyModal()">
                Custom Submit
            </button>
        </div>
    `,
})
export class NzModalCustomFooterComponent {
    constructor(private modal: NzModalRef) {}

    destroyModal(): void {
        this.modal.destroy();
    }
}
