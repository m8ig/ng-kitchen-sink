import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';

import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckListModule, NzItemProps } from 'ng-zorro-antd/check-list';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSegmentedModule } from 'ng-zorro-antd/segmented';

// Combined checklist demos pulled from the upstream ng-zorro project templates.

@Component({
    selector: 'nz-demo-checklist-examples',
    imports: [
        NzButtonModule,
        NzCheckListModule,
        NzCheckboxModule,
        NzFormModule,
        NzGridModule,
        NzInputModule,
        NzSegmentedModule,
        ReactiveFormsModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>
                <nz-check-list
                    [nzItems]="basicItems"
                    [nzIndex]="basicIndex"></nz-check-list>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Customized</h2>
                <form
                    nz-form
                    nzLayout="vertical"
                    [formGroup]="form">
                    <nz-form-item>
                        <nz-form-label>Visible</nz-form-label>
                        <nz-form-control>
                            <label
                                nz-checkbox
                                formControlName="nzVisible"></label>
                        </nz-form-control>
                    </nz-form-item>
                    <nz-form-item>
                        <nz-form-label>Show Progress</nz-form-label>
                        <nz-form-control>
                            <label
                                nz-checkbox
                                formControlName="nzProgress"></label>
                        </nz-form-control>
                    </nz-form-item>
                    <nz-form-item>
                        <nz-form-label>Index</nz-form-label>
                        <nz-form-control>
                            <nz-segmented
                                [nzOptions]="indexOptions"
                                formControlName="nzIndex"></nz-segmented>
                        </nz-form-control>
                    </nz-form-item>
                    <nz-form-item>
                        <nz-form-label>Trigger Render</nz-form-label>
                        <nz-form-control>
                            <input
                                nz-input
                                formControlName="nzTriggerRender" />
                        </nz-form-control>
                    </nz-form-item>
                    <nz-form-item>
                        <nz-form-label>Title</nz-form-label>
                        <nz-form-control>
                            <input
                                nz-input
                                formControlName="nzTitle" />
                        </nz-form-control>
                    </nz-form-item>
                    <nz-form-item>
                        <nz-form-label>Footer</nz-form-label>
                        <nz-form-control>
                            <input
                                nz-input
                                formControlName="nzFooter" />
                        </nz-form-control>
                    </nz-form-item>
                </form>
                <nz-check-list
                    [nzItems]="customItems"
                    [nzVisible]="form.controls.nzVisible.value"
                    [nzIndex]="form.controls.nzIndex.value"
                    [nzProgress]="form.controls.nzProgress.value"
                    [nzTriggerRender]="form.controls.nzTriggerRender.value"
                    [nzTitle]="form.controls.nzTitle.value"
                    [nzFooter]="form.controls.nzFooter.value"
                    (nzHide)="handleHide($event)"></nz-check-list>
            </div>
        </div>
    `,
    styles: [
        `
            form {
                max-width: 320px;
            }

            nz-check-list {
                position: relative;
            }
        `,
    ],
})
export class NzChecklistDemoComponent {
    private readonly fb = inject(NonNullableFormBuilder);

    basicIndex = 1;
    basicItems: NzItemProps[] = [
        {
            description: 'Step 1',
            checked: true,
        },
        {
            description: 'Step 2',
            onClick: (item) => (item.checked = true),
        },
        {
            description: 'Step 3',
            onClick: (item) => (item.checked = true),
        },
    ];

    customItems: NzItemProps[] = [
        {
            description: 'Design principles',
            onClick: () => console.log('Design principles'),
        },
        {
            description: 'Patterns',
            onClick: () => console.log('Patterns'),
        },
        {
            description: 'Components',
            onClick: () => console.log('Components'),
        },
    ];

    indexOptions = this.customItems.map((_, index) => ({ label: `${index}`, value: index }));

    form = this.fb.group({
        nzProgress: true,
        nzVisible: false,
        nzIndex: 0,
        nzTriggerRender: 'Open List',
        nzTitle: 'Customize Checklist',
        nzFooter: 'Custom Footer',
    });

    handleHide(visible: boolean): void {
        console.log('Checklist hidden:', visible);
        this.form.controls.nzVisible.setValue(false);
    }
}
