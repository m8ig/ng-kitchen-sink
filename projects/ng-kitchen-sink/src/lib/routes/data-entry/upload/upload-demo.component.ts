import { Component, inject } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzUploadChangeParam, NzUploadFile, NzUploadModule } from 'ng-zorro-antd/upload';

@Component({
    selector: 'nz-demo-upload-examples',
    imports: [NzButtonModule, NzGridModule, NzIconModule, NzUploadModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-upload
                    nzAction="https://jsonplaceholder.typicode.com/posts/"
                    (nzChange)="handleChange($event)">
                    <button nz-button>
                        <nz-icon nzType="upload"></nz-icon>

                        <span>Click to Upload</span>
                    </button>
                </nz-upload>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Default File List</h2>

                <nz-upload
                    nzAction="https://jsonplaceholder.typicode.com/posts/"
                    nzListType="picture"
                    [nzFileList]="defaultFileList">
                    <button nz-button>
                        <nz-icon nzType="upload"></nz-icon>

                        <span>Upload</span>
                    </button>
                </nz-upload>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Picture Card</h2>

                <nz-upload
                    nzAction="https://jsonplaceholder.typicode.com/posts/"
                    nzListType="picture-card"
                    [nzFileList]="pictureCardList"
                    [nzPreview]="handlePreview">
                    <div>
                        <nz-icon nzType="plus"></nz-icon>

                        <div style="margin-top: 8px;">Upload</div>
                    </div>
                </nz-upload>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Drag &amp; Drop</h2>
                <nz-upload
                    nzType="drag"
                    nzMultiple
                    nzAction="https://jsonplaceholder.typicode.com/posts/"
                    (nzChange)="handleChange($event)">
                    <p class="ant-upload-drag-icon"><nz-icon nzType="inbox"></nz-icon></p>
                    <p class="ant-upload-text">Click or drag file to this area to upload</p>
                    <p class="ant-upload-hint">Support for a single or bulk upload.</p>
                </nz-upload>
            </div>
        </div>
    `,
})
export class NzUploadDemoComponent {
    private readonly message = inject(NzMessageService);

    defaultFileList: NzUploadFile[] = [
        {
            uid: '-1',
            name: 'xxx.png',
            status: 'done',
            url: 'https://dummyimage.com/200x200/1677ff/fff.png&text=Upload',
        },
    ];

    pictureCardList: NzUploadFile[] = [
        {
            uid: '-1',
            name: 'image.png',
            status: 'done',
            url: 'https://dummyimage.com/200x200/52c41a/fff.png&text=Preview',
        },
    ];

    handleChange(info: NzUploadChangeParam): void {
        if (info.file.status === 'done') {
            this.message.success(`${info.file.name} uploaded successfully`);
        } else if (info.file.status === 'error') {
            this.message.error(`${info.file.name} upload failed.`);
        }
    }

    handlePreview(file: NzUploadFile): void {
        const url = file.url || file.thumbUrl;

        if (url) {
            window.open(url, '_blank');
        }
    }
}
