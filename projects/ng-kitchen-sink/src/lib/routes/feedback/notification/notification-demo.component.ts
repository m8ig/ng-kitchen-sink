import { Component, TemplateRef } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzNotificationComponent, NzNotificationPlacement, NzNotificationService } from 'ng-zorro-antd/notification';
import { NzTagModule } from 'ng-zorro-antd/tag';

@Component({
    selector: 'nz-demo-notification-examples',
    imports: [NzButtonModule, NzGridModule, NzIconModule, NzTagModule],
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
                    Open the notification box
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>With Icon</h2>

                <button
                    nz-button
                    (click)="openWithIcon('success')">
                    Success
                </button>

                <button
                    nz-button
                    (click)="openWithIcon('info')">
                    Info
                </button>

                <button
                    nz-button
                    (click)="openWithIcon('warning')">
                    Warning
                </button>

                <button
                    nz-button
                    (click)="openWithIcon('error')">
                    Error
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Icon</h2>

                <ng-template
                    #customIconTpl
                    let-notification>
                    <div class="ant-notification-notice-content">
                        <div class="ant-notification-notice-with-icon">
                            <span class="ant-notification-notice-icon">
                                <nz-icon
                                    nzType="smile"
                                    style="color: rgb(16, 142, 233);" />
                            </span>

                            <div class="ant-notification-notice-message">Notification Title</div>

                            <div class="ant-notification-notice-description">
                                This is the content of the notification. This is the content of the notification. This
                                is the content of the notification.
                            </div>
                        </div>
                    </div>
                </ng-template>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openCustomIcon(customIconTpl)">
                    Open the notification box
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Style</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openCustomStyle()">
                    Open the notification box
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Duration</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openDuration()">
                    Open the notification box
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Placement</h2>

                <div class="placement-buttons">
                    <button
                        nz-button
                        nzType="primary"
                        (click)="openPlacement('topLeft')">
                        <nz-icon nzType="border-top" />
                        topLeft
                    </button>

                    <button
                        nz-button
                        nzType="primary"
                        (click)="openPlacement('topRight')">
                        <nz-icon nzType="border-top" />
                        topRight
                    </button>

                    <button
                        nz-button
                        nzType="primary"
                        (click)="openPlacement('bottomLeft')">
                        <nz-icon nzType="border-bottom" />
                        bottomLeft
                    </button>

                    <button
                        nz-button
                        nzType="primary"
                        (click)="openPlacement('bottomRight')">
                        <nz-icon nzType="border-bottom" />
                        bottomRight
                    </button>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>With Button</h2>

                <ng-template
                    #notificationBtnTpl
                    let-notification>
                    <button
                        nz-button
                        nzType="primary"
                        nzSize="small"
                        (click)="notification.close()">
                        Confirm
                    </button>
                </ng-template>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openWithButton(notificationBtnTpl)">
                    Open the notification box
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Template</h2>

                <ng-template
                    #template
                    let-data="data">
                    <div class="template-notification">
                        It's a
                        <nz-tag [nzColor]="data.color">{{ data.name }}</nz-tag>
                        <button
                            nz-button
                            nzSize="small">
                            Cut It!
                        </button>
                    </div>
                </ng-template>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openTemplate(template)">
                    Open the notification box
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Update</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openUpdate()">
                    Open the notification box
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
            .placement-buttons {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
            }
            .template-notification button {
                margin-left: 8px;
            }
            :host ::ng-deep .test-class {
                background-color: #f0f5ff;
            }
        `,
    ],
})
export class NzNotificationDemoComponent {
    constructor(private notification: NzNotificationService) {}

    openBasic(): void {
        this.notification
            .blank(
                'Notification Title',
                'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
            )
            .onClick.subscribe(() => {
                console.log('notification clicked!');
            });
    }

    openWithIcon(type: 'success' | 'info' | 'warning' | 'error'): void {
        this.notification.create(
            type,
            'Notification Title',
            'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
        );
    }

    openCustomIcon(template: TemplateRef<{ $implicit: NzNotificationComponent; data: undefined }>): void {
        this.notification.template(template);
    }

    openCustomStyle(): void {
        this.notification.blank(
            'Notification Title',
            'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
            {
                nzStyle: {
                    width: '600px',
                    marginLeft: '-265px',
                },
                nzClass: 'test-class',
            },
        );
    }

    openDuration(): void {
        this.notification.blank(
            'Notification Title',
            'I will never close automatically. This is a purposely very very long description that has many many characters and words.',
            { nzDuration: 0 },
        );
    }

    openPlacement(placement: NzNotificationPlacement): void {
        this.notification
            .blank(
                `Notification ${placement}`,
                'This is the content of the notification. This is the content of the notification.',
                { nzPlacement: placement },
            )
            .onClose.subscribe(() => {
                console.log('notification closed!');
            });
    }

    openWithButton(template: TemplateRef<{ $implicit: NzNotificationComponent }>): void {
        this.notification.blank(
            'Notification Title',
            'A function will be be called after the notification is closed (automatically after the "duration" time of manually).',
            {
                nzButton: template,
            },
        );
    }

    openTemplate(
        template: TemplateRef<{ $implicit: NzNotificationComponent; data: { name: string; color: string } }>,
    ): void {
        const fruits = [
            { name: 'Apple', color: 'red' },
            { name: 'Orange', color: 'orange' },
            { name: 'Watermelon', color: 'green' },
        ];

        fruits.forEach((fruit) => {
            this.notification.template(template, { nzData: fruit });
        });
    }

    openUpdate(): void {
        this.notification.blank('Notification Title', 'Description.', {
            nzKey: 'key',
        });

        setTimeout(() => {
            this.notification.blank('New Title', 'New description', {
                nzKey: 'key',
            });
        }, 1000);
    }
}
