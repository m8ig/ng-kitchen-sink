import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzQRCodeModule } from 'ng-zorro-antd/qr-code';
import { NzSegmentedModule } from 'ng-zorro-antd/segmented';

@Component({
    selector: 'nz-demo-qrcode-examples',
    imports: [FormsModule, NzButtonModule, NzGridModule, NzIconModule, NzQRCodeModule, NzSegmentedModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-qrcode nzValue="https://ng.ant.design/"></nz-qrcode>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Status</h2>

                <nz-qrcode
                    nzValue="https://ng.ant.design/"
                    nzStatus="loading"></nz-qrcode>

                <nz-qrcode
                    nzValue="https://ng.ant.design/"
                    nzStatus="expired"
                    (nzRefresh)="refresh($event)"></nz-qrcode>

                <nz-qrcode
                    nzValue="https://ng.ant.design/"
                    nzStatus="scanned"></nz-qrcode>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Colors</h2>

                <nz-qrcode
                    nzValue="https://ng.ant.design/"
                    nzColor="#ff6600"></nz-qrcode>

                <nz-qrcode
                    nzValue="https://ng.ant.design/"
                    nzColor="#1677ff"></nz-qrcode>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Background</h2>

                <nz-qrcode
                    nzBgColor="#f6f6f6"
                    nzColor="#ff6600"
                    nzValue="https://ng.ant.design/"></nz-qrcode>

                <nz-qrcode
                    nzBgColor="#f6f6f6"
                    nzColor="#1677ff"
                    nzValue="https://ng.ant.design/"></nz-qrcode>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Padding</h2>

                <nz-qrcode
                    [nzPadding]="12"
                    nzValue="https://ng.ant.design/"></nz-qrcode>

                <nz-qrcode
                    [nzPadding]="[12, 24]"
                    nzValue="https://ng.ant.design/"></nz-qrcode>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Icon</h2>

                <nz-qrcode
                    nzValue="https://ng.ant.design/"
                    nzIcon="https://img.alicdn.com/imgextra/i2/O1CN01TBIkzL1Nk3IBB0DLA_!!6000000001607-2-tps-106-120.png"
                    nzLevel="H"></nz-qrcode>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Error Level</h2>

                <nz-qrcode
                    nzValue="https://github.com/NG-ZORRO/ng-zorro-antd/issues"
                    [nzLevel]="errorLevel"></nz-qrcode>

                <nz-segmented
                    [nzOptions]="errorOptions"
                    [(ngModel)]="errorLevel"></nz-segmented>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Status</h2>

                <nz-qrcode
                    nzValue="https://ng.ant.design/"
                    nzStatusRender="NgZorro"></nz-qrcode>

                <nz-qrcode
                    nzValue="https://ng.ant.design/"
                    [nzStatusRender]="statusTemplate"></nz-qrcode>

                <ng-template #statusTemplate>
                    <div>
                        <nz-icon
                            nzType="check-circle"
                            nzTheme="outline"
                            style="color: red"></nz-icon>
                        success
                    </div>
                </ng-template>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Download</h2>

                <div id="qrcode-download">
                    <nz-qrcode nzValue="https://ng.ant.design/"></nz-qrcode>

                    <a #downloadLink></a>

                    <button
                        nz-button
                        nzType="primary"
                        (click)="download()">
                        Download
                    </button>
                </div>
            </div>
        </div>
    `,
    styles: [
        `
            nz-qrcode {
                margin-right: 12px;
            }
            #qrcode-download {
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                gap: 12px;
            }
        `,
    ],
})
export class NzQrCodeDemoComponent {
    @ViewChild('downloadLink', { static: false }) downloadLink?: ElementRef<HTMLAnchorElement>;

    errorOptions: Array<'L' | 'M' | 'Q' | 'H'> = ['L', 'M', 'Q', 'H'];
    errorLevel: 'L' | 'M' | 'Q' | 'H' = 'L';

    refresh(val: string): void {
        console.log(val);
    }

    download(): void {
        const canvas = document.getElementById('qrcode-download')?.querySelector<HTMLCanvasElement>('canvas');
        if (canvas && this.downloadLink) {
            this.downloadLink.nativeElement.href = canvas.toDataURL('image/png');
            this.downloadLink.nativeElement.download = 'ng-zorro-antd';
            const event = new MouseEvent('click');
            this.downloadLink.nativeElement.dispatchEvent(event);
        }
    }
}
