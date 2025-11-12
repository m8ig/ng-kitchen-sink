import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzInputModule } from 'ng-zorro-antd/input';
import { MentionOnSearchTypes, NzMentionModule } from 'ng-zorro-antd/mention';
import { NzTypographyModule } from 'ng-zorro-antd/typography';

@Component({
    selector: 'nz-demo-mention-examples',
    imports: [
        FormsModule,
        NzAvatarModule,
        NzButtonModule,
        NzFormModule,
        NzGridModule,
        NzInputModule,
        NzMentionModule,
        NzTypographyModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-mention
                    [nzSuggestions]="basicSuggestions"
                    (nzOnSelect)="logSelect($event)">
                    <textarea
                        rows="1"
                        nzMentionTrigger
                        nz-input
                        [(ngModel)]="basicValue"
                        (ngModelChange)="logChange($event)"
                        placeholder="Type @ to mention"></textarea>
                </nz-mention>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Async Suggestions</h2>

                <nz-mention
                    [nzSuggestions]="asyncSuggestions"
                    [nzLoading]="asyncLoading"
                    (nzOnSearchChange)="handleAsyncSearch($event)">
                    <textarea
                        rows="1"
                        nzMentionTrigger
                        nz-input
                        [(ngModel)]="asyncValue"></textarea>
                </nz-mention>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Avatar Template</h2>

                <nz-mention
                    [nzSuggestions]="frameworks"
                    [nzValueWith]="valueWith"
                    (nzOnSelect)="logSelect($event)">
                    <textarea
                        rows="1"
                        nz-input
                        nzMentionTrigger
                        [(ngModel)]="frameworkValue"></textarea>

                    <ng-container *nzMentionSuggestion="let framework">
                        <nz-avatar
                            nzSize="small"
                            [nzText]="framework.name"
                            [nzSrc]="framework.icon"></nz-avatar>
                        <span>{{ framework.name }} - {{ framework.type }}</span>
                    </ng-container>
                </nz-mention>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Placement</h2>

                <nz-mention
                    nzPlacement="top"
                    [nzSuggestions]="basicSuggestions">
                    <textarea
                        rows="1"
                        nzMentionTrigger
                        nz-input
                        [(ngModel)]="placementValue"
                        placeholder="Top placement"></textarea>
                </nz-mention>

                <br />

                <nz-mention
                    nzPlacement="bottom"
                    [nzSuggestions]="basicSuggestions">
                    <textarea
                        rows="1"
                        nzMentionTrigger
                        nz-input
                        placeholder="Bottom placement"></textarea>
                </nz-mention>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Auto Size</h2>

                <nz-mention [nzSuggestions]="basicSuggestions">
                    <textarea
                        nzMentionTrigger
                        nz-input
                        rows="1"
                        nzAutosize
                        placeholder="Autosize textarea"></textarea>
                </nz-mention>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Prefixes</h2>

                <nz-mention
                    [nzSuggestions]="prefixSuggestions"
                    [nzPrefix]="['@', '#']">
                    <textarea
                        rows="1"
                        nzMentionTrigger
                        nz-input
                        placeholder="Try @ or #"></textarea>
                </nz-mention>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Readonly &amp; Clear</h2>

                <nz-mention
                    [nzSuggestions]="basicSuggestions"
                    nzReadOnly>
                    <textarea
                        rows="1"
                        nzMentionTrigger
                        nz-input
                        [(ngModel)]="readonlyValue"></textarea>
                </nz-mention>

                <br />

                <nz-mention
                    [nzSuggestions]="basicSuggestions"
                    nzAllowClear>
                    <textarea
                        rows="1"
                        nzMentionTrigger
                        nz-input
                        [(ngModel)]="clearValue"></textarea>
                </nz-mention>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Status &amp; Variant</h2>

                <nz-mention
                    [nzSuggestions]="basicSuggestions"
                    nzStatus="error">
                    <textarea
                        rows="1"
                        nzMentionTrigger
                        nz-input
                        placeholder="Error status"></textarea>
                </nz-mention>

                <br />

                <nz-mention
                    [nzSuggestions]="basicSuggestions"
                    nzStatus="warning">
                    <textarea
                        rows="1"
                        nzMentionTrigger
                        nz-input
                        placeholder="Warning status"></textarea>
                </nz-mention>

                <br />

                <nz-mention
                    [nzSuggestions]="basicSuggestions"
                    nzVariant="borderless">
                    <textarea
                        rows="1"
                        nzMentionTrigger
                        nz-input
                        placeholder="Borderless"></textarea>
                </nz-mention>
            </div>

            <div
                nz-col
                nzSpan="24">
                <h2>Form Integration</h2>

                <form
                    nz-form
                    [nzLayout]="'inline'">
                    <nz-form-item>
                        <nz-form-label>Comment</nz-form-label>

                        <nz-form-control>
                            <nz-mention [nzSuggestions]="basicSuggestions">
                                <textarea
                                    rows="1"
                                    nzMentionTrigger
                                    nz-input
                                    placeholder="Comment here"></textarea>
                            </nz-mention>
                        </nz-form-control>
                    </nz-form-item>

                    <nz-form-item>
                        <nz-form-control>
                            <button
                                nz-button
                                nzType="primary">
                                Submit
                            </button>
                        </nz-form-control>
                    </nz-form-item>
                </form>
            </div>
        </div>
    `,
    styles: [
        `
            nz-mention {
                display: block;
                margin-bottom: 12px;
            }
            textarea {
                width: 100%;
            }
            nz-avatar {
                margin-right: 8px;
            }
        `,
    ],
})
export class NzMentionDemoComponent {
    basicValue = '@afc163';
    placementValue = '';
    asyncValue?: string;
    frameworkValue?: string;
    readonlyValue = '@readonly';
    clearValue = '@clearable';

    basicSuggestions = ['afc163', 'benjycui', 'yiminghe', 'RaoHai', '中文', 'にほんご'];
    prefixSuggestions = ['Angular', 'React', 'Vue'];

    asyncLoading = false;
    asyncSuggestions: string[] = [];

    frameworks = [
        { name: 'React', type: 'JavaScript', icon: 'https://zos.alipayobjects.com/rmsportal/LFIeMPzdLcLnEUe.svg' },
        { name: 'Angular', type: 'JavaScript', icon: 'https://zos.alipayobjects.com/rmsportal/PJTbxSvzYWjDZnJ.png' },
        { name: 'Dva', type: 'JavaScript', icon: 'https://zos.alipayobjects.com/rmsportal/EYPwSeEJKxDtVxI.png' },
        { name: 'Flask', type: 'Python', icon: 'https://zos.alipayobjects.com/rmsportal/xaypBUijfnpAlXE.png' },
    ];

    valueWith = (item: { name: string }): string => item.name;

    handleAsyncSearch({ value }: MentionOnSearchTypes): void {
        if (!value) {
            this.asyncSuggestions = [];
            return;
        }
        this.asyncLoading = true;
        setTimeout(() => {
            const users = ['afc163', 'benjycui', 'yiminghe', 'jljsj33', 'dqaria', 'RaoHai'];
            this.asyncSuggestions = users.filter((user) => user.toLowerCase().includes(value.toLowerCase()));
            this.asyncLoading = false;
        }, 500);
    }

    logChange(value: string): void {
        console.log('Mention change:', value);
    }

    logSelect(value: string): void {
        console.log('Mention select:', value);
    }
}
