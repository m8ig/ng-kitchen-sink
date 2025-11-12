import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { addDays, formatDistance } from 'date-fns';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCommentModule } from 'ng-zorro-antd/comment';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzTooltipModule } from 'ng-zorro-antd/tooltip';

interface User {
    author: string;
    avatar: string;
}

interface Data extends User {
    content: string;
    datetime: Date;
    displayTime: string;
}

@Component({
    selector: 'nz-demo-comment-examples',
    imports: [
        FormsModule,
        NgTemplateOutlet,
        NzAvatarModule,
        NzButtonModule,
        NzCommentModule,
        NzFormModule,
        NzGridModule,
        NzIconModule,
        NzInputModule,
        NzListModule,
        NzTooltipModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-comment
                    nzAuthor="Han Solo"
                    [nzDatetime]="basicTime">
                    <nz-avatar
                        nz-comment-avatar
                        nzIcon="user"
                        nzSrc="//zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"></nz-avatar>

                    <nz-comment-content>
                        <p>
                            We supply a series of design principles, practical patterns and high quality design
                            resources (Sketch and Axure), to help people create their product prototypes beautifully and
                            efficiently.
                        </p>
                    </nz-comment-content>

                    <nz-comment-action>
                        <nz-icon
                            nz-tooltip
                            nzTooltipTitle="Like"
                            nzType="like"
                            [nzTheme]="likes > 0 ? 'twotone' : 'outline'"
                            (click)="like()"></nz-icon>
                        <span class="count">{{ likes }}</span>
                    </nz-comment-action>

                    <nz-comment-action>
                        <nz-icon
                            nz-tooltip
                            nzTooltipTitle="Dislike"
                            nzType="dislike"
                            [nzTheme]="dislikes > 0 ? 'twotone' : 'outline'"
                            (click)="dislike()"></nz-icon>
                        <span class="count">{{ dislikes }}</span>
                    </nz-comment-action>

                    <nz-comment-action>Reply to</nz-comment-action>
                </nz-comment>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Editor</h2>

                @if (comments.length) {
                    <nz-list
                        [nzDataSource]="comments"
                        [nzRenderItem]="item"
                        nzItemLayout="horizontal">
                        <ng-template
                            #item
                            let-item>
                            <nz-comment
                                [nzAuthor]="item.author"
                                [nzDatetime]="item.displayTime">
                                <nz-avatar
                                    nz-comment-avatar
                                    nzIcon="user"
                                    [nzSrc]="item.avatar"></nz-avatar>

                                <nz-comment-content>
                                    <p>{{ item.content }}</p>
                                </nz-comment-content>
                            </nz-comment>
                        </ng-template>
                    </nz-list>
                }

                <nz-comment>
                    <nz-avatar
                        nz-comment-avatar
                        nzIcon="user"
                        [nzSrc]="currentUser.avatar"></nz-avatar>

                    <nz-comment-content>
                        <nz-form-item>
                            <textarea
                                [(ngModel)]="inputValue"
                                nz-input
                                rows="4"></textarea>
                        </nz-form-item>

                        <nz-form-item>
                            <button
                                nz-button
                                nzType="primary"
                                [nzLoading]="submitting"
                                [disabled]="!inputValue"
                                (click)="handleSubmit()">
                                Add Comment
                            </button>
                        </nz-form-item>
                    </nz-comment-content>
                </nz-comment>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>List</h2>

                <nz-list
                    [nzDataSource]="listData"
                    [nzRenderItem]="listItem"
                    nzItemLayout="horizontal">
                    <ng-template
                        #listItem
                        let-item>
                        <nz-comment
                            [nzAuthor]="item.author"
                            [nzDatetime]="item.datetime">
                            <nz-avatar
                                nz-comment-avatar
                                nzIcon="user"
                                [nzSrc]="item.avatar"></nz-avatar>

                            <nz-comment-content>
                                <p>{{ item.content }}</p>
                            </nz-comment-content>

                            <nz-comment-action>Reply to</nz-comment-action>
                        </nz-comment>
                    </ng-template>
                </nz-list>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Nested</h2>

                <ng-template
                    #commentTemplate
                    let-comment="comment">
                    <nz-comment [nzAuthor]="comment.author">
                        <nz-avatar
                            nz-comment-avatar
                            nzIcon="user"
                            [nzSrc]="comment.avatar"></nz-avatar>

                        <nz-comment-content>
                            <p>{{ comment.content }}</p>
                        </nz-comment-content>

                        <nz-comment-action>Reply to</nz-comment-action>

                        @if (comment.children?.length) {
                            @for (child of comment.children; track child) {
                                <ng-template
                                    [ngTemplateOutlet]="commentTemplate"
                                    [ngTemplateOutletContext]="{ comment: child }"></ng-template>
                            }
                        }
                    </nz-comment>
                </ng-template>

                <ng-template
                    [ngTemplateOutlet]="commentTemplate"
                    [ngTemplateOutletContext]="{ comment: nestedData }"></ng-template>
            </div>
        </div>
    `,
    styles: [
        `
            .count {
                padding-left: 8px;
            }
            .ant-comment-rtl .count {
                padding-right: 8px;
                padding-left: 0;
            }
            nz-comment {
                margin-bottom: 16px;
            }
        `,
    ],
})
export class NzCommentDemoComponent {
    likes = 0;
    dislikes = 0;
    basicTime = formatDistance(new Date(), new Date());

    currentUser: User = {
        author: 'Han Solo',
        avatar: 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png',
    };
    submitting = false;
    inputValue = '';
    comments: Data[] = [];

    listData = [
        {
            author: 'Han Solo',
            avatar: 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png',
            content:
                'We supply a series of design principles, practical patterns and high quality design resources (Sketch and Axure), to help people create their product prototypes beautifully and efficiently.',
            datetime: formatDistance(new Date(), addDays(new Date(), 1)),
        },
        {
            author: 'Han Solo',
            avatar: 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png',
            content:
                'We supply a series of design principles, practical patterns and high quality design resources (Sketch and Axure), to help people create their product prototypes beautifully and efficiently.',
            datetime: formatDistance(new Date(), addDays(new Date(), 2)),
        },
    ];

    nestedData = {
        author: 'Han Solo',
        avatar: 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png',
        content:
            'We supply a series of design principles, practical patterns and high quality design resources (Sketch and Axure), to help people create their product prototypes beautifully and efficiently.',
        children: [
            {
                author: 'Han Solo',
                avatar: 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png',
                content:
                    'We supply a series of design principles, practical patterns and high quality design resources (Sketch and Axure), to help people create their product prototypes beautifully and efficiently.',
                children: [
                    {
                        author: 'Han Solo',
                        avatar: 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png',
                        content:
                            'We supply a series of design principles, practical patterns and high quality design resources (Sketch and Axure), to help people create their product prototypes beautifully and efficiently.',
                    },
                    {
                        author: 'Han Solo',
                        avatar: 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png',
                        content:
                            'We supply a series of design principles, practical patterns and high quality design resources (Sketch and Axure), to help people create their product prototypes beautifully and efficiently.',
                    },
                ],
            },
        ],
    };

    like(): void {
        this.likes = 1;
        this.dislikes = 0;
    }

    dislike(): void {
        this.likes = 0;
        this.dislikes = 1;
    }

    handleSubmit(): void {
        if (!this.inputValue) {
            return;
        }

        this.submitting = true;
        const content = this.inputValue;

        setTimeout(() => {
            this.submitting = false;
            this.inputValue = '';
            this.comments = [
                ...this.comments,
                {
                    ...this.currentUser,
                    content,
                    datetime: new Date(),
                    displayTime: formatDistance(new Date(), new Date()),
                },
            ].map((entry) => ({
                ...entry,
                displayTime: formatDistance(new Date(), entry.datetime),
            }));
        }, 800);
    }
}
