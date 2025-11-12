import { Component } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzResultModule } from 'ng-zorro-antd/result';
import { NzTypographyModule } from 'ng-zorro-antd/typography';

@Component({
    selector: 'nz-demo-result-examples',
    imports: [NzButtonModule, NzGridModule, NzIconModule, NzResultModule, NzTypographyModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Success</h2>

                <nz-result
                    nzStatus="success"
                    nzTitle="Successfully Purchased Cloud Server ECS!"
                    nzSubTitle="Order number: 2017182818828182881 Cloud server configuration takes 1-5 minutes, please wait.">
                    <div nz-result-extra>
                        <button
                            nz-button
                            nzType="primary">
                            Go Console
                        </button>

                        <button nz-button>Buy Again</button>
                    </div>
                </nz-result>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Error</h2>

                <nz-result
                    nzTitle="Submission Failed"
                    nzStatus="error"
                    nzSubTitle="Please check and modify the following information before resubmitting.">
                    <div nz-result-content>
                        <div class="desc">
                            <h4 nz-title>The content you submitted has the following error:</h4>

                            <p nz-paragraph>
                                <nz-icon nzType="close-circle" />
                                Your account has been frozen
                                <a>Thaw immediately &gt;</a>
                            </p>

                            <p nz-paragraph>
                                <nz-icon nzType="close-circle" />
                                Your account is not yet eligible to apply
                                <a>Apply immediately &gt;</a>
                            </p>
                        </div>
                    </div>

                    <div nz-result-extra>
                        <button
                            nz-button
                            nzType="primary">
                            Go Console
                        </button>

                        <button nz-button>Buy Again</button>
                    </div>
                </nz-result>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Info</h2>

                <nz-result
                    nzStatus="info"
                    nzTitle="Your operation has been executed">
                    <div nz-result-extra>
                        <button
                            nz-button
                            nzType="primary">
                            Go Console
                        </button>
                    </div>
                </nz-result>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Warning</h2>

                <nz-result
                    nzStatus="warning"
                    nzTitle="There are some problems with your operation">
                    <div nz-result-extra>
                        <button
                            nz-button
                            nzType="primary">
                            Go Console
                        </button>
                    </div>
                </nz-result>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom</h2>

                <nz-result
                    nzIcon="smile-twotone"
                    nzTitle="Great, we have done all the operators!">
                    <div nz-result-extra>
                        <button
                            nz-button
                            nzType="primary">
                            Next
                        </button>
                    </div>
                </nz-result>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>403</h2>

                <nz-result
                    nzStatus="403"
                    nzTitle="403"
                    nzSubTitle="Sorry, you are not authorized to access this page.">
                    <div nz-result-extra>
                        <button
                            nz-button
                            nzType="primary">
                            Back Home
                        </button>
                    </div>
                </nz-result>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>404</h2>

                <nz-result
                    nzStatus="404"
                    nzTitle="404"
                    nzSubTitle="Sorry, the page you visited does not exist.">
                    <div nz-result-extra>
                        <button
                            nz-button
                            nzType="primary">
                            Back Home
                        </button>
                    </div>
                </nz-result>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>500</h2>

                <nz-result
                    nzStatus="500"
                    nzTitle="500"
                    nzSubTitle="Sorry, there is an error on server.">
                    <div nz-result-extra>
                        <button
                            nz-button
                            nzType="primary">
                            Back Home
                        </button>
                    </div>
                </nz-result>
            </div>
        </div>
    `,
    styles: [
        `
            nz-result {
                background: #fff;
            }
            .desc h4 {
                margin-bottom: 16px;
            }
            .desc p {
                display: flex;
                align-items: center;
                gap: 8px;
            }
        `,
    ],
})
export class NzResultDemoComponent {}
