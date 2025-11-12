import { Component, TemplateRef, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzDrawerModule, NzDrawerPlacement, NzDrawerRef, NzDrawerService, NZ_DRAWER_DATA } from 'ng-zorro-antd/drawer';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSpaceModule } from 'ng-zorro-antd/space';
import { NzTagModule } from 'ng-zorro-antd/tag';

@Component({
    selector: 'nz-demo-drawer-examples',
    imports: [
        FormsModule,
        NzButtonModule,
        NzDatePickerModule,
        NzDescriptionsModule,
        NzDividerModule,
        NzDrawerModule,
        NzFormModule,
        NzInputModule,
        NzListModule,
        NzRadioModule,
        NzSelectModule,
        NzSpaceModule,
        NzTagModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic Right</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openBasic()">Open</button>

                <nz-drawer
                    [nzClosable]="false"
                    [nzVisible]="basicVisible"
                    nzPlacement="right"
                    nzTitle="Basic Drawer"
                    (nzOnClose)="closeBasic()">
                    <ng-container *nzDrawerContent>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                    </ng-container>
                </nz-drawer>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Placement</h2>

                <nz-radio-group [(ngModel)]="placement">
                    <label
                        nz-radio
                        nzValue="top">top</label>

                    <label
                        nz-radio
                        nzValue="right">right</label>

                    <label
                        nz-radio
                        nzValue="bottom">bottom</label>

                    <label
                        nz-radio
                        nzValue="left">left</label>
                </nz-radio-group>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openPlacement()">Open</button>

                <nz-drawer
                    [nzClosable]="false"
                    [nzVisible]="placementVisible"
                    [nzPlacement]="placement"
                    nzTitle="Basic Drawer"
                    (nzOnClose)="closePlacement()">
                    <ng-container *nzDrawerContent>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                    </ng-container>
                </nz-drawer>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Size</h2>

                <nz-space>
                    <button
                        *nzSpaceItem
                        nz-button
                        nzType="primary"
                        (click)="showDefaultSize()">Open Default Size (378px)</button>

                    <button
                        *nzSpaceItem
                        nz-button
                        nzType="primary"
                        (click)="showLargeSize()">Open Large Size (736px)</button>
                </nz-space>

                <nz-drawer
                    [nzSize]="drawerSize"
                    [nzVisible]="sizeVisible"
                    nzPlacement="right"
                    [nzTitle]="sizeTitle"
                    [nzExtra]="sizeExtra"
                    (nzOnClose)="closeSize()">
                    <ng-container *nzDrawerContent>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                    </ng-container>
                </nz-drawer>

                <ng-template #sizeExtra>
                    <button
                        nz-button
                        nzType="default"
                        (click)="closeSize()">Cancel</button>

                    &nbsp;

                    <button
                        nz-button
                        nzType="primary"
                        (click)="closeSize()">OK</button>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Multi-level</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openMultiLevel()">New Cookbook</button>

                <nz-drawer
                    [nzClosable]="false"
                    [nzOffsetX]="multiChildrenVisible ? 180 : 0"
                    [nzWidth]="320"
                    [nzVisible]="multiVisible"
                    nzTitle="Cookbook"
                    (nzOnClose)="closeMultiLevel()">
                    <form
                        *nzDrawerContent
                        nz-form>
                        <div nz-row>
                            <div
                                nz-col
                                nzSpan="24">
                                <nz-form-item>
                                    <nz-form-label>Name</nz-form-label>

                                    <nz-form-control>
                                        <input
                                            nz-input
                                            placeholder="please enter cookbook name" />
                                    </nz-form-control>
                                </nz-form-item>
                            </div>
                        </div>

                        <div nz-row>
                            <div
                                nz-col
                                nzSpan="24">
                                <nz-form-item>
                                    <nz-form-label>Food</nz-form-label>

                                    <nz-form-control>
                                        <nz-tag>potato</nz-tag>
                                        <nz-tag>eggplant</nz-tag>
                                        <nz-tag (click)="openMultiChildren()">+</nz-tag>
                                    </nz-form-control>
                                </nz-form-item>
                            </div>
                        </div>
                    </form>

                    <nz-drawer
                        [nzClosable]="false"
                        [nzVisible]="multiChildrenVisible"
                        nzTitle="Food"
                        (nzOnClose)="closeMultiChildren()">
                        <nz-list
                            *nzDrawerContent
                            [nzDataSource]="vegetables"
                            [nzRenderItem]="item">
                            <ng-template #item let-item>
                                <nz-list-item [nzContent]="item"></nz-list-item>
                            </ng-template>
                        </nz-list>
                    </nz-drawer>
                </nz-drawer>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>From Drawer</h2>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openForm()">Create</button>

                <nz-drawer
                    [nzBodyStyle]="{ overflow: 'auto' }"
                    [nzMaskClosable]="false"
                    [nzWidth]="720"
                    [nzVisible]="formVisible"
                    nzTitle="Create"
                    [nzFooter]="formFooter"
                    (nzOnClose)="closeForm()">
                    <form
                        nz-form
                        *nzDrawerContent>
                        <div nz-row [nzGutter]="8">
                            <div
                                nz-col
                                nzSpan="12">
                                <nz-form-item>
                                    <nz-form-label>Name</nz-form-label>

                                    <nz-form-control>
                                        <input
                                            nz-input
                                            placeholder="please enter user name" />
                                    </nz-form-control>
                                </nz-form-item>
                            </div>

                            <div
                                nz-col
                                nzSpan="12">
                                <nz-form-item>
                                    <nz-form-label>Url</nz-form-label>

                                    <nz-form-control>
                                        <nz-input-group nzAddOnBefore="http://" nzAddOnAfter=".com">
                                            <input
                                                type="text"
                                                nz-input
                                                placeholder="please enter url" />
                                        </nz-input-group>
                                    </nz-form-control>
                                </nz-form-item>
                            </div>
                        </div>

                        <div nz-row [nzGutter]="8">
                            <div
                                nz-col
                                nzSpan="12">
                                <nz-form-item>
                                    <nz-form-label>Owner</nz-form-label>

                                    <nz-form-control>
                                        <nz-select nzPlaceHolder="Please select an owner"></nz-select>
                                    </nz-form-control>
                                </nz-form-item>
                            </div>

                            <div
                                nz-col
                                nzSpan="12">
                                <nz-form-item>
                                    <nz-form-label>Type</nz-form-label>

                                    <nz-form-control>
                                        <nz-select nzPlaceHolder="Please choose the type"></nz-select>
                                    </nz-form-control>
                                </nz-form-item>
                            </div>
                        </div>

                        <div nz-row [nzGutter]="8">
                            <div
                                nz-col
                                nzSpan="12">
                                <nz-form-item>
                                    <nz-form-label>Approver</nz-form-label>

                                    <nz-form-control>
                                        <nz-select nzPlaceHolder="Please choose the approver"></nz-select>
                                    </nz-form-control>
                                </nz-form-item>
                            </div>

                            <div
                                nz-col
                                nzSpan="12">
                                <nz-form-item>
                                    <nz-form-label>DateTime</nz-form-label>

                                    <nz-form-control>
                                        <nz-range-picker></nz-range-picker>
                                    </nz-form-control>
                                </nz-form-item>
                            </div>
                        </div>

                        <div nz-row [nzGutter]="8">
                            <div
                                nz-col
                                nzSpan="24">
                                <nz-form-item>
                                    <nz-form-label>Description</nz-form-label>

                                    <nz-form-control>
                                        <textarea
                                            nz-input
                                            placeholder="please enter url description"
                                            [nzAutosize]="{ minRows: 4, maxRows: 4 }"></textarea>
                                    </nz-form-control>
                                </nz-form-item>
                            </div>
                        </div>
                    </form>

                    <ng-template #formFooter>
                        <div style="float: right">
                            <button
                                nz-button
                                style="margin-right: 8px;"
                                (click)="closeForm()">Cancel</button>

                            <button
                                nz-button
                                nzType="primary"
                                (click)="closeForm()">Submit</button>
                        </div>
                    </ng-template>
                </nz-drawer>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Service</h2>

                <ng-template
                    #drawerTemplate
                    let-data
                    let-drawerRef="drawerRef">
                    value: {{ data?.value }}
                    <br />
                    <br />
                    <button
                        nz-button
                        nzType="primary"
                        (click)="drawerRef.close()">close</button>
                </ng-template>

                <div nz-form>
                    <nz-form-item>
                        <input
                            nz-input
                            [(ngModel)]="serviceValue" />
                    </nz-form-item>
                </div>

                <button
                    nz-button
                    nzType="primary"
                    (click)="openTemplate(drawerTemplate)">Use Template</button>

                &nbsp;

                <button
                    nz-button
                    nzType="primary"
                    (click)="openComponent()">Use Component</button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>User Profile</h2>

                <nz-list
                    [nzDataSource]="profileData"
                    [nzRenderItem]="profileItem"
                    [nzItemLayout]="'horizontal'">
                    <ng-template #profileItem let-item>
                        <nz-list-item [nzActions]="[profileViewAction]">
                            <ng-template #profileViewAction>
                                <a (click)="openProfile()">View Profile</a>
                            </ng-template>

                            <nz-list-item-meta
                                [nzTitle]="profileTitle"
                                nzAvatar="https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png"
                                nzDescription="Progresser AFX">
                                <ng-template #profileTitle>
                                    <a href="https://ng.ant.design">{{ item.name }}</a>
                                </ng-template>
                            </nz-list-item-meta>
                        </nz-list-item>
                    </ng-template>
                </nz-list>

                <nz-drawer
                    [nzVisible]="profileVisible"
                    [nzWidth]="640"
                    [nzClosable]="false"
                    (nzOnClose)="closeProfile()">
                    <ng-container *nzDrawerContent>
                        <p class="title">User Profile</p>
                        <nz-descriptions
                            [nzColumn]="2"
                            nzTitle="Personal">
                            <nz-descriptions-item
                                nzTitle="Full Name"
                                [nzSpan]="1">Lily</nz-descriptions-item>

                            <nz-descriptions-item
                                nzTitle="Account"
                                [nzSpan]="1">AntDesign@example.com</nz-descriptions-item>

                            <nz-descriptions-item
                                nzTitle="City"
                                [nzSpan]="1">HangZhou</nz-descriptions-item>

                            <nz-descriptions-item
                                nzTitle="Country"
                                [nzSpan]="1">China🇨🇳</nz-descriptions-item>

                            <nz-descriptions-item
                                nzTitle="Birthday"
                                [nzSpan]="1">February 2,1900</nz-descriptions-item>

                            <nz-descriptions-item
                                nzTitle="Website"
                                [nzSpan]="1">-</nz-descriptions-item>

                            <nz-descriptions-item
                                nzTitle="Message"
                                [nzSpan]="2">
                                Make things as simple as possible but no simpler.
                            </nz-descriptions-item>
                        </nz-descriptions>

                        <nz-divider></nz-divider>

                        <nz-descriptions
                            [nzColumn]="2"
                            nzTitle="Company">
                            <nz-descriptions-item
                                nzTitle="Position"
                                [nzSpan]="1">Programmer</nz-descriptions-item>

                            <nz-descriptions-item
                                nzTitle="Responsibilities"
                                [nzSpan]="1">Coding</nz-descriptions-item>

                            <nz-descriptions-item
                                nzTitle="Department"
                                [nzSpan]="1">AFX</nz-descriptions-item>

                            <nz-descriptions-item
                                nzTitle="Supervisor"
                                [nzSpan]="1">Lin</nz-descriptions-item>

                            <nz-descriptions-item
                                nzTitle="Skills"
                                [nzSpan]="2">
                                C / C + +, data structures, software engineering, operating systems, computer networks,
                                databases, compiler theory, computer architecture, Microcomputer Principle and Interface
                                Technology, Computer English, Java, ASP, etc.
                            </nz-descriptions-item>
                        </nz-descriptions>

                        <nz-divider></nz-divider>

                        <nz-descriptions
                            [nzColumn]="2"
                            nzTitle="Contacts">
                            <nz-descriptions-item
                                nzTitle="Email"
                                [nzSpan]="1">AntDesign@example.com</nz-descriptions-item>

                            <nz-descriptions-item
                                nzTitle="Phone Number"
                                [nzSpan]="1">+86 181 0000 0000</nz-descriptions-item>

                            <nz-descriptions-item
                                nzTitle="Github"
                                [nzSpan]="2">
                                <a
                                    href="https://github.com/NG-ZORRO/ng-zorro-antd"
                                    rel="noopener noreferrer"
                                    target="_blank">github.com/NG-ZORRO/ng-zorro-antd</a>
                            </nz-descriptions-item>
                        </nz-descriptions>
                    </ng-container>
                </nz-drawer>
            </div>
        </div>
    `,
    styles: [
        `
            nz-drawer {
                margin-top: 16px;
            }
            .title {
                font-size: 16px;
                color: rgba(0, 0, 0, 0.85);
                line-height: 24px;
                display: block;
                margin-bottom: 24px;
            }
        `,
    ],
})
export class NzDrawerDemoComponent {
    basicVisible = false;

    placementVisible = false;
    placement: NzDrawerPlacement = 'left';

    sizeVisible = false;
    drawerSize: 'large' | 'default' = 'default';

    multiVisible = false;
    multiChildrenVisible = false;
    vegetables = ['asparagus', 'bamboo', 'potato', 'carrot', 'cilantro', 'potato', 'eggplant'];

    formVisible = false;

    serviceValue = 'ng';

    profileData = [
        {
            name: 'Lily',
        },
        {
            name: 'Lily',
        },
    ];
    profileVisible = false;

    constructor(private drawerService: NzDrawerService) {}

    openBasic(): void {
        this.basicVisible = true;
    }

    closeBasic(): void {
        this.basicVisible = false;
    }

    openPlacement(): void {
        this.placementVisible = true;
    }

    closePlacement(): void {
        this.placementVisible = false;
    }

    showDefaultSize(): void {
        this.drawerSize = 'default';
        this.openSize();
    }

    showLargeSize(): void {
        this.drawerSize = 'large';
        this.openSize();
    }

    openSize(): void {
        this.sizeVisible = true;
    }

    closeSize(): void {
        this.sizeVisible = false;
    }

    get sizeTitle(): string {
        return `${this.drawerSize} Drawer`;
    }

    openMultiLevel(): void {
        this.multiVisible = true;
    }

    closeMultiLevel(): void {
        this.multiVisible = false;
    }

    openMultiChildren(): void {
        this.multiChildrenVisible = true;
    }

    closeMultiChildren(): void {
        this.multiChildrenVisible = false;
    }

    openForm(): void {
        this.formVisible = true;
    }

    closeForm(): void {
        this.formVisible = false;
    }

    openTemplate(
        template: TemplateRef<{
            $implicit: { value: string };
            drawerRef: NzDrawerRef<string>;
        }>,
    ): void {
        const drawerRef = this.drawerService.create({
            nzTitle: 'Template',
            nzFooter: 'Footer',
            nzExtra: 'Extra',
            nzContent: template,
            nzContentParams: {
                value: this.serviceValue,
            },
        });

        drawerRef.afterOpen.subscribe(() => {
            console.log('Drawer(Template) open');
        });

        drawerRef.afterClose.subscribe(() => {
            console.log('Drawer(Template) close');
        });
    }

    openComponent(): void {
        const drawerRef = this.drawerService.create<NzDrawerCustomComponent, { value: string }, string>({
            nzTitle: 'Component',
            nzFooter: 'Footer',
            nzExtra: 'Extra',
            nzContent: NzDrawerCustomComponent,
            nzContentParams: {
                value: this.serviceValue,
            },
            nzData: {
                value: 'Ng Zorro',
            },
        });

        drawerRef.afterOpen.subscribe(() => {
            console.log('Drawer(Component) open');
        });

        drawerRef.afterClose.subscribe((data) => {
            console.log(data);
            if (typeof data === 'string') {
                this.serviceValue = data;
            }
        });
    }

    openProfile(): void {
        this.profileVisible = true;
    }

    closeProfile(): void {
        this.profileVisible = false;
    }
}

@Component({
    selector: 'nz-drawer-custom-component',
    imports: [FormsModule, NzButtonModule, NzDividerModule, NzInputModule],
    template: `
        <div>
            <input
                nz-input
                [(ngModel)]="nzData.value" />
            <nz-divider></nz-divider>
            <button
                nzType="primary"
                (click)="close()"
                nz-button>
                Confirm
            </button>
        </div>
    `,
})
export class NzDrawerCustomComponent {
    nzData: { value: string } = inject(NZ_DRAWER_DATA);

    constructor(private drawerRef: NzDrawerRef<string>) {}

    close(): void {
        this.drawerRef.close(this.nzData);
    }
}
