import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCascaderModule } from 'ng-zorro-antd/cascader';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule, NzInputOtpComponent } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSpaceModule } from 'ng-zorro-antd/space';
import { NzTooltipModule } from 'ng-zorro-antd/tooltip';
import { NzGridModule } from 'ng-zorro-antd/grid';

@Component({
    selector: 'nz-demo-input-examples',
    imports: [
        FormsModule,
        NzButtonModule,
        NzCascaderModule,
        NzFlexModule,
        NzIconModule,
        NzInputModule,
        NzInputOtpComponent,
        NzSelectModule,
        NzSpaceModule,
        NzTooltipModule,
        NzGridModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <input
                    nz-input
                    [(ngModel)]="basicValue"
                    placeholder="Basic usage" />
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Sizes</h2>

                <input
                    nz-input
                    nzSize="large"
                    placeholder="large size" />

                <br />
                <br />

                <input
                    nz-input
                    placeholder="default size" />

                <br />
                <br />

                <input
                    nz-input
                    nzSize="small"
                    placeholder="small size" />
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Add-on</h2>

                <!-- <nz-input-wrapper
                    nzAddonBefore="http://"
                    nzAddonAfter=".com">
                    <input
                        nz-input
                        [(ngModel)]="addonValue" />
                </nz-input-wrapper> -->

                <br />
                <br />

                <!-- <nz-input-wrapper>
                    <nz-select
                        nzInputAddonBefore
                        [ngModel]="'Http://'">
                        <nz-option
                            nzLabel="Http://"
                            nzValue="Http://"></nz-option>

                        <nz-option
                            nzLabel="Https://"
                            nzValue="Https://"></nz-option>
                    </nz-select>

                    <input
                        nz-input
                        [(ngModel)]="addonValue" />

                    <nz-select
                        nzInputAddonAfter
                        [ngModel]="'.com'">
                        <nz-option
                            nzLabel=".com"
                            nzValue=".com"></nz-option>

                        <nz-option
                            nzLabel=".org"
                            nzValue=".org"></nz-option>

                        <nz-option
                            nzLabel=".cn"
                            nzValue=".cn"></nz-option>
                    </nz-select>
                </nz-input-wrapper> -->

                <br />
                <br />

                <!-- <nz-input-wrapper>
                    <nz-cascader
                        nzInputAddonBefore
                        [nzOptions]="[]"
                        nzPlaceHolder="cascader"
                        style="width: 150px;"></nz-cascader>

                    <input
                        nz-input
                        [(ngModel)]="addonValue" />
                </nz-input-wrapper> -->
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Prefix &amp; Suffix</h2>

                <!-- <nz-input-wrapper
                    nzPrefix="user"
                    nzSuffix="@mail.com">
                    <input
                        nz-input
                        [(ngModel)]="prefixValue"
                        placeholder="Email" />
                </nz-input-wrapper> -->

                <br />
                <br />

                <!-- <nz-input-wrapper>
                    <nz-icon
                        nzInputAddonBefore
                        nzType="user"></nz-icon>

                    <input
                        nz-input
                        placeholder="With icon" />

                    <nz-icon
                        nzInputAddonAfter
                        nzType="setting"></nz-icon>
                </nz-input-wrapper> -->
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Textarea</h2>

                <textarea
                    nz-input
                    rows="2"
                    placeholder="Basic textarea"></textarea>

                <br />
                <br />

                <textarea
                    nz-input
                    nzAutosize
                    placeholder="Autosize height"></textarea>

                <br />
                <br />

                <textarea
                    nz-input
                    [nzAutosize]="{ minRows: 2, maxRows: 6 }"
                    nzShowCount
                    nzMaxLength="100"
                    placeholder="Character count"></textarea>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Search</h2>

                <nz-input-group
                    nzAddOnAfter="search"
                    nzSearch
                    nzSize="large">
                    <input
                        nz-input
                        [(ngModel)]="searchValue"
                        placeholder="input search text" />
                </nz-input-group>

                <br />
                <br />

                <nz-space-compact style="width: 100%;">
                    <input
                        nz-input
                        [(ngModel)]="searchValue"
                        placeholder="Enter keyword" />

                    <button
                        nz-button
                        nzType="primary">
                        Search
                    </button>
                </nz-space-compact>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Compact</h2>

                <nz-space-compact>
                    <input
                        nz-input
                        value="0571"
                        style="width: 100px;" />

                    <input
                        nz-input
                        value="26888888"
                        style="width: 160px;" />
                </nz-space-compact>

                <br />
                <br />

                <nz-space-compact nzSize="large">
                    <!-- <nz-input-wrapper>
                        <nz-icon
                            nzInputAddonBefore
                            nzType="search"></nz-icon>

                        <input
                            nz-input
                            placeholder="large size" />
                    </nz-input-wrapper> -->

                    <input
                        nz-input
                        placeholder="another input" />
                </nz-space-compact>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Password</h2>

                <nz-input-group nzAddOnAfterIcon="eye-invisible">
                    <input
                        nz-input
                        nzType="password"
                        placeholder="input password" />
                </nz-input-group>

                <br />
                <br />

                <nz-input-group nzAddOnAfterIcon="eye-invisible">
                    <input
                        nz-input
                        nzType="password"
                        nzVisibilityToggle
                        placeholder="toggle visibility" />
                </nz-input-group>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>OTP</h2>

                <nz-flex
                    nzVertical
                    [nzGap]="16">
                    <nz-input-otp [nzFormatter]="otpFormatter"></nz-input-otp>
                    <nz-input-otp [disabled]="true"></nz-input-otp>
                    <nz-input-otp [nzLength]="8"></nz-input-otp>
                    <nz-input-otp nzMask="🔒"></nz-input-otp>
                </nz-flex>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Status &amp; Variant</h2>

                <input
                    nz-input
                    nzStatus="error"
                    placeholder="Error" />

                <br />
                <br />

                <input
                    nz-input
                    nzStatus="warning"
                    placeholder="Warning" />

                <br />
                <br />

                <input
                    nz-input
                    nzVariant="borderless"
                    placeholder="Borderless" />

                <br />
                <br />

                <input
                    nz-input
                    nzVariant="filled"
                    placeholder="Filled" />
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Tooltip</h2>

                <nz-input-group
                    nzSuffix=""
                    nzTooltipTitle="tooltip info"
                    nzTooltipTrigger="focus">
                    <input
                        nz-input
                        placeholder="Focus to see tooltip" />
                </nz-input-group>
            </div>
        </div>
    `,
})
export class NzInputDemoComponent {
    basicValue = 'mysite';
    addonValue = 'mysite';
    prefixValue = 'user';
    searchValue = '';

    otpFormatter = (value: string): string => value.toUpperCase();
}
