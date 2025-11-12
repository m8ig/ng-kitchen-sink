import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzNoAnimationDirective } from 'ng-zorro-antd/core/no-animation';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { presetColors } from 'ng-zorro-antd/core/color';

@Component({
    selector: 'nz-demo-tag-examples',
    imports: [FormsModule, NzGridModule, NzIconModule, NzInputModule, NzTagModule, NzNoAnimationDirective],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-tag>Tag 1</nz-tag>

                <nz-tag>
                    <a href="https://github.com/NG-ZORRO/ng-zorro-antd">Link</a>
                </nz-tag>

                <nz-tag
                    nzMode="closeable"
                    (nzOnClose)="logClose()">
                    Tag 2
                </nz-tag>

                <nz-tag
                    nzMode="closeable"
                    (nzOnClose)="preventDefault($event)">
                    Prevent Default
                </nz-tag>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Colorful</h2>

                <h4 style="margin-bottom: 16px;">Presets:</h4>

                <div class="tag-grid">
                    @for (color of presetTags; track color) {
                        <nz-tag [nzColor]="color">{{ color }}</nz-tag>
                    }
                </div>

                <h4 style="margin: 16px 0;">Custom:</h4>

                <div class="tag-grid">
                    @for (color of customTagColors; track color) {
                        <nz-tag [nzColor]="color">{{ color }}</nz-tag>
                    }
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Borderless</h2>

                <div class="tag-grid">
                    @for (color of presetTags; track color) {
                        <nz-tag
                            [nzColor]="color"
                            [nzBordered]="false">
                            {{ color }}
                        </nz-tag>
                    }
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Checkable</h2>

                <nz-tag
                    nzMode="checkable"
                    [nzChecked]="true"
                    (nzCheckedChange)="handleCheck($event)">
                    Tag1
                </nz-tag>

                <nz-tag
                    nzMode="checkable"
                    [nzChecked]="true"
                    (nzCheckedChange)="handleCheck($event)">
                    Tag2
                </nz-tag>

                <nz-tag
                    nzMode="checkable"
                    [nzChecked]="true"
                    (nzCheckedChange)="handleCheck($event)">
                    Tag3
                </nz-tag>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Control</h2>

                @for (tag of tags; track tag) {
                    <nz-tag
                        [nzMode]="$index === 0 ? 'default' : 'closeable'"
                        (nzOnClose)="removeTag(tag)">
                        {{ sliceTag(tag) }}
                    </nz-tag>
                }

                @if (!inputVisible) {
                    <nz-tag
                        class="editable-tag"
                        nzNoAnimation
                        (click)="showInput()">
                        <nz-icon nzType="plus"></nz-icon>
                        New Tag
                    </nz-tag>
                } @else {
                    <input
                        #inputElement
                        nz-input
                        style="width: 78px;"
                        [(ngModel)]="inputValue"
                        (blur)="confirmInput()"
                        (keydown.enter)="confirmInput()" />
                }
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Hot Tags</h2>

                <strong>Categories:</strong>

                @for (tag of hotTags; track $index) {
                    <nz-tag
                        nzMode="checkable"
                        [nzChecked]="selectedTags.indexOf(tag) > -1"
                        (nzCheckedChange)="updateHotTag($event, tag)">
                        {{ tag }}
                    </nz-tag>
                }
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Status</h2>

                <div>
                    <h4>Without icon</h4>
                    <nz-tag nzColor="success">success</nz-tag>
                    <nz-tag nzColor="processing">processing</nz-tag>
                    <nz-tag nzColor="error">error</nz-tag>
                    <nz-tag nzColor="warning">warning</nz-tag>
                    <nz-tag nzColor="default">default</nz-tag>
                </div>

                <div>
                    <h4>With icon</h4>

                    <nz-tag nzColor="success">
                        <nz-icon nzType="check-circle"></nz-icon>
                        <span>success</span>
                    </nz-tag>

                    <nz-tag nzColor="processing">
                        <nz-icon
                            nzType="sync"
                            nzSpin></nz-icon>
                        <span>processing</span>
                    </nz-tag>

                    <nz-tag nzColor="error">
                        <nz-icon nzType="close-circle"></nz-icon>
                        <span>error</span>
                    </nz-tag>

                    <nz-tag nzColor="warning">
                        <nz-icon nzType="exclamation-circle"></nz-icon>
                        <span>warning</span>
                    </nz-tag>

                    <nz-tag nzColor="default">
                        <nz-icon nzType="clock-circle"></nz-icon>
                        <span>default</span>
                    </nz-tag>
                </div>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Icons</h2>

                <nz-tag nzColor="#55acee">
                    <nz-icon nzType="twitter"></nz-icon>
                    <span>Twitter</span>
                </nz-tag>

                <nz-tag nzColor="#cd201f">
                    <nz-icon nzType="youtube"></nz-icon>
                    <span>Youtube</span>
                </nz-tag>

                <nz-tag nzColor="#3b5999">
                    <nz-icon nzType="facebook"></nz-icon>
                    <span>Facebook</span>
                </nz-tag>

                <nz-tag nzColor="#55acee">
                    <nz-icon nzType="linkedin"></nz-icon>
                    <span>LinkedIn</span>
                </nz-tag>
            </div>
        </div>
    `,
    styles: [
        `
            .tag-grid nz-tag {
                margin-right: 8px;
                margin-bottom: 8px;
            }
            .editable-tag {
                background: #fff;
                border-style: dashed;
            }
        `,
    ],
})
export class NzTagDemoComponent {
    presetTags = presetColors;
    customTagColors = ['#f50', '#2db7f5', '#87d068', '#108ee9'];

    tags = ['Unremovable', 'Tag 2', 'Tag 3'];
    hotTags = ['Movie', 'Books', 'Music', 'Sports'];
    selectedTags: string[] = [];

    inputVisible = false;
    inputValue = '';

    @ViewChild('inputElement', { static: false }) inputElement?: ElementRef<HTMLInputElement>;

    logClose(): void {
        console.log('tag was closed.');
    }

    preventDefault(event: Event): void {
        event.preventDefault();
        event.stopPropagation();
        console.log('tag can not be closed.');
    }

    handleCheck(checked: boolean): void {
        console.log(checked);
    }

    removeTag(tag: string): void {
        this.tags = this.tags.filter((t) => t !== tag);
    }

    sliceTag(tag: string): string {
        const isLongTag = tag.length > 20;
        return isLongTag ? `${tag.slice(0, 20)}...` : tag;
    }

    showInput(): void {
        this.inputVisible = true;
        setTimeout(() => this.inputElement?.nativeElement.focus(), 10);
    }

    confirmInput(): void {
        if (this.inputValue && this.tags.indexOf(this.inputValue) === -1) {
            this.tags = [...this.tags, this.inputValue];
        }
        this.inputValue = '';
        this.inputVisible = false;
    }

    updateHotTag(checked: boolean, tag: string): void {
        if (checked) {
            this.selectedTags.push(tag);
        } else {
            this.selectedTags = this.selectedTags.filter((t) => t !== tag);
        }
        console.log('You are interested in: ', this.selectedTags);
    }
}
