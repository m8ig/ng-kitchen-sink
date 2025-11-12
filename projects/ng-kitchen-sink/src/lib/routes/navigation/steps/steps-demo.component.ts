import { Component } from '@angular/core';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzStepsModule } from 'ng-zorro-antd/steps';

@Component({
    selector: 'nz-demo-steps-examples',
    imports: [NzGridModule, NzIconModule, NzStepsModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-steps [nzCurrent]="0">
                    <nz-step
                        nzTitle="Finished"
                        nzDescription="This is a description."></nz-step>

                    <nz-step
                        nzTitle="In Progress"
                        nzDescription="This is a description."></nz-step>

                    <nz-step
                        nzTitle="Waiting"
                        nzDescription="This is a description."></nz-step>
                </nz-steps>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>With Icons</h2>

                <nz-steps [nzCurrent]="1">
                    <nz-step
                        nzTitle="Login"
                        nzIcon="user"></nz-step>

                    <nz-step
                        nzTitle="Verification"
                        nzIcon="solution"></nz-step>

                    <nz-step
                        nzTitle="Pay"
                        nzIcon="loading"></nz-step>

                    <nz-step
                        nzTitle="Done"
                        nzIcon="smile"></nz-step>
                </nz-steps>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Vertical</h2>

                <nz-steps
                    nzDirection="vertical"
                    [nzCurrent]="1">
                    <nz-step
                        nzTitle="Finished"
                        nzDescription="This is a description."></nz-step>

                    <nz-step
                        nzTitle="In Progress"
                        nzDescription="This is a description."></nz-step>

                    <nz-step
                        nzTitle="Waiting"
                        nzDescription="This is a description."></nz-step>
                </nz-steps>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Small Size</h2>

                <nz-steps
                    nzSize="small"
                    [nzCurrent]="1">
                    <nz-step nzTitle="Finished"></nz-step>

                    <nz-step nzTitle="In Progress"></nz-step>

                    <nz-step nzTitle="Waiting"></nz-step>
                </nz-steps>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Error Status</h2>

                <nz-steps
                    [nzCurrent]="1"
                    nzStatus="error">
                    <nz-step nzTitle="Finished"></nz-step>

                    <nz-step nzTitle="In Progress"></nz-step>

                    <nz-step nzTitle="Waiting"></nz-step>
                </nz-steps>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Icons</h2>
                <nz-steps [nzCurrent]="1">
                    <nz-step nzTitle="Finished">
                        <ng-template #nzIcon>
                            <span
                                nz-icon
                                nzType="check"></span>
                        </ng-template>
                    </nz-step>

                    <nz-step nzTitle="In Progress">
                        <ng-template #nzIcon>
                            <span
                                nz-icon
                                nzType="loading"></span>
                        </ng-template>
                    </nz-step>

                    <nz-step nzTitle="Waiting">
                        <ng-template #nzIcon>
                            <span
                                nz-icon
                                nzType="clock-circle"></span>
                        </ng-template>
                    </nz-step>
                </nz-steps>
            </div>
        </div>
    `,
})
export class NzStepsDemoComponent {}
