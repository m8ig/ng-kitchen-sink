import { CollectionViewer, DataSource } from '@angular/cdk/collections';
import { CdkFixedSizeVirtualScroll, CdkVirtualForOf, CdkVirtualScrollViewport } from '@angular/cdk/scrolling';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, Observable, Subject, of } from 'rxjs';
import { catchError, takeUntil } from 'rxjs/operators';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzSkeletonModule } from 'ng-zorro-antd/skeleton';

interface InfiniteItem {
    gender: string;
    name: { title: string; first: string; last: string };
    email: string;
}

interface VerticalItem {
    href: string;
    title: string;
    avatar: string;
    description: string;
    content: string;
}

interface LoadMoreItem {
    loading: boolean;
    name: { last?: string; email?: string };
    email?: string;
}

@Component({
    selector: 'nz-demo-list-examples',
    imports: [
        FormsModule,
        HttpClientModule,
        CdkVirtualScrollViewport,
        CdkFixedSizeVirtualScroll,
        CdkVirtualForOf,
        NzAvatarModule,
        NzButtonModule,
        NzCardModule,
        NzGridModule,
        NzIconModule,
        NzListModule,
        NzSkeletonModule,
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <div style="margin-bottom: 8px;">
                    <button
                        nz-button
                        (click)="toggleBasic()">
                        Switch Data
                    </button>
                </div>

                <nz-list
                    nzItemLayout="horizontal"
                    [nzLoading]="basicLoading">
                    @for (item of basicData; track item) {
                        <nz-list-item>
                            <nz-list-item-meta
                                nzAvatar="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
                                nzDescription="Ant Design, a design language for background applications, is refined by Ant UED Team">
                                <nz-list-item-meta-title>
                                    <a href="https://ng.ant.design">{{ item.title }}</a>
                                </nz-list-item-meta-title>
                            </nz-list-item-meta>
                        </nz-list-item>
                    }
                    @if (basicData.length === 0) {
                        <nz-list-empty></nz-list-empty>
                    }
                </nz-list>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Grid</h2>

                <nz-list nzGrid>
                    <div
                        nz-row
                        [nzGutter]="16">
                        @for (item of gridData; track item) {
                            <div
                                nz-col
                                [nzSpan]="6">
                                <nz-list-item>
                                    <nz-card [nzTitle]="item.title">Card content</nz-card>
                                </nz-list-item>
                            </div>
                        }
                    </div>
                </nz-list>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Responsive Grid</h2>

                <nz-list nzGrid>
                    <div
                        nz-row
                        [nzGutter]="16">
                        @for (item of responsiveData; track item) {
                            <div
                                nz-col
                                [nzXXl]="8"
                                [nzXl]="4"
                                [nzLg]="6"
                                [nzMd]="6"
                                [nzSm]="12"
                                [nzXs]="24">
                                <nz-list-item>
                                    <nz-card [nzTitle]="item.title">Card content</nz-card>
                                </nz-list-item>
                            </div>
                        }
                    </div>
                </nz-list>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Load More</h2>

                <nz-list
                    class="demo-loadmore-list"
                    [nzLoading]="loadMoreInitLoading">
                    @for (item of loadMoreList; track item) {
                        <nz-list-item>
                            @if (item.loading) {
                                <nz-skeleton
                                    [nzAvatar]="true"
                                    [nzActive]="true"
                                    [nzTitle]="false"
                                    [nzLoading]="true"></nz-skeleton>
                            } @else {
                                <div>
                                    <nz-list-item-meta
                                        nzAvatar="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
                                        nzDescription="Ant Design, a design language for background applications, is refined by Ant UED Team">
                                        <nz-list-item-meta-title>
                                            <a href="https://ng.ant.design">{{ item.name.last }}</a>
                                        </nz-list-item-meta-title>
                                    </nz-list-item-meta>

                                    content

                                    <ul nz-list-item-actions>
                                        <nz-list-item-action>
                                            <a (click)="editLoadMore(item)">edit</a>
                                        </nz-list-item-action>
                                        <nz-list-item-action>
                                            <a (click)="editLoadMore(item)">more</a>
                                        </nz-list-item-action>
                                    </ul>
                                </div>
                            }
                        </nz-list-item>
                    }
                    <div
                        class="loadmore"
                        nz-list-load-more>
                        @if (!loadMoreLoading) {
                            <button
                                nz-button
                                (click)="onLoadMore()">
                                loading more
                            </button>
                        }
                    </div>
                </nz-list>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Infinite Load</h2>

                <cdk-virtual-scroll-viewport
                    itemSize="73"
                    class="demo-infinite-container">
                    <nz-list>
                        <nz-list-item *cdkVirtualFor="let item of infiniteDataSource">
                            @if (item) {
                                <nz-list-item-meta
                                    nzAvatar="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
                                    [nzDescription]="item.email">
                                    <nz-list-item-meta-title>
                                        <a href="https://ng.ant.design">{{ item.name.last }}</a>
                                    </nz-list-item-meta-title>
                                </nz-list-item-meta>
                            } @else {
                                <nz-skeleton
                                    [nzAvatar]="true"
                                    [nzParagraph]="{ rows: 1 }"></nz-skeleton>
                            }
                        </nz-list-item>
                    </nz-list>
                </cdk-virtual-scroll-viewport>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Simple</h2>

                <h3>Default Size</h3>

                <ul
                    nz-list
                    [nzDataSource]="simpleData"
                    nzBordered>
                    <nz-list-header>Header</nz-list-header>
                    @for (item of simpleData; track item) {
                        <li nz-list-item>{{ item }}</li>
                    }
                    <nz-list-footer>Footer</nz-list-footer>
                </ul>

                <h3>Small Size</h3>

                <nz-list
                    nzBordered
                    nzSize="small">
                    <nz-list-header>Header</nz-list-header>
                    @for (item of simpleData; track item) {
                        <nz-list-item>{{ item }}</nz-list-item>
                    }
                    <nz-list-footer>Footer</nz-list-footer>
                </nz-list>

                <h3>Large Size</h3>

                <ul
                    nz-list
                    [nzDataSource]="simpleData"
                    nzBordered
                    nzSize="large">
                    <nz-list-header>Header</nz-list-header>
                    @for (item of simpleData; track item) {
                        <li
                            nz-list-item
                            nzNoFlex>
                            <ul nz-list-item-actions>
                                <nz-list-item-action>
                                    <a (click)="message.info('edit')">edit</a>
                                </nz-list-item-action>
                            </ul>
                            {{ item }}
                        </li>
                    }
                    <nz-list-footer>Footer</nz-list-footer>
                </ul>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Vertical</h2>

                <nz-list nzItemLayout="vertical">
                    @for (item of verticalData; track item) {
                        <nz-list-item>
                            <nz-list-item-meta>
                                <nz-list-item-meta-avatar [nzSrc]="item.avatar"></nz-list-item-meta-avatar>
                                <nz-list-item-meta-title>
                                    <a [href]="item.href">{{ item.title }}</a>
                                </nz-list-item-meta-title>
                                <nz-list-item-meta-description>{{ item.description }}</nz-list-item-meta-description>
                            </nz-list-item-meta>

                            {{ item.content }}

                            <ul nz-list-item-actions>
                                <nz-list-item-action>
                                    <nz-icon
                                        nzType="star-o"
                                        style="margin-right: 8px;"></nz-icon>
                                    156
                                </nz-list-item-action>

                                <nz-list-item-action>
                                    <nz-icon
                                        nzType="star-o"
                                        style="margin-right: 8px;"></nz-icon>
                                    156
                                </nz-list-item-action>

                                <nz-list-item-action>
                                    <nz-icon
                                        nzType="star-o"
                                        style="margin-right: 8px;"></nz-icon>
                                    2
                                </nz-list-item-action>
                            </ul>

                            <nz-list-item-extra>
                                <img
                                    width="272"
                                    alt="logo"
                                    src="https://gw.alipayobjects.com/zos/rmsportal/mqaQswcyDLcXyDKnZfES.png" />
                            </nz-list-item-extra>
                        </nz-list-item>
                    }
                </nz-list>
            </div>
        </div>
    `,
    styles: [
        `
            .demo-loadmore-list {
                min-height: 350px;
            }
            .loadmore {
                text-align: center;
                margin-top: 12px;
                height: 32px;
                line-height: 32px;
            }
            .demo-infinite-container {
                height: 300px;
                border: 1px solid #e8e8e8;
                border-radius: 4px;
            }
            .demo-infinite-container nz-list {
                padding: 24px;
            }
        `,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NzListDemoComponent implements OnInit {
    private readonly http = inject(HttpClient);
    private readonly destroyRef = inject(DestroyRef);
    readonly message = inject(NzMessageService);

    basicLoading = false;
    basicData = [
        { title: 'Ant Design Title 1' },
        { title: 'Ant Design Title 2' },
        { title: 'Ant Design Title 3' },
        { title: 'Ant Design Title 4' },
    ];

    gridData = [{ title: 'Title 1' }, { title: 'Title 2' }, { title: 'Title 3' }, { title: 'Title 4' }];

    responsiveData = [
        { title: 'Title 1' },
        { title: 'Title 2' },
        { title: 'Title 3' },
        { title: 'Title 4' },
        { title: 'Title 5' },
        { title: 'Title 6' },
    ];

    loadMoreInitLoading = true;
    loadMoreLoading = false;
    loadMoreData: any[] = [];
    loadMoreList: LoadMoreItem[] = [];
    private readonly loadMoreCount = 5;
    private readonly loadMoreUrl = 'https://randomuser.me/api/?results=5&inc=name,gender,email,nat&noinfo';

    infiniteDataSource = new InfiniteDataSource(this.http);

    simpleData = [
        'Racing car sprays burning fuel into crowd.',
        'Japanese princess to wed commoner.',
        'Australian walks 100km after outback crash.',
        'Man charged over missing wedding girl.',
        'Los Angeles battles huge wildfires.',
    ];

    verticalData: VerticalItem[] = [];

    ngOnInit(): void {
        this.loadMoreFetch((res) => {
            this.loadMoreData = res.results;
            this.loadMoreList = res.results;
            this.loadMoreInitLoading = false;
        });

        this.infiniteDataSource
            .completed()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => {
                this.message.warning('Infinite List loaded all');
            });

        this.loadVerticalData(1);
    }

    toggleBasic(): void {
        this.basicLoading = true;
        if (this.basicData.length > 0) {
            setTimeout(() => {
                this.basicData = [];
                this.basicLoading = false;
            }, 1000);
        } else {
            setTimeout(() => {
                this.basicData = [
                    { title: 'Ant Design Title 1' },
                    { title: 'Ant Design Title 2' },
                    { title: 'Ant Design Title 3' },
                    { title: 'Ant Design Title 4' },
                ];
                this.basicLoading = false;
            }, 1000);
        }
    }

    private loadMoreFetch(callback: (res: any) => void): void {
        this.http
            .get(this.loadMoreUrl)
            .pipe(catchError(() => of({ results: [] })))
            .subscribe(callback);
    }

    onLoadMore(): void {
        this.loadMoreLoading = true;
        this.loadMoreList = this.loadMoreData.concat(
            [...Array(this.loadMoreCount)].map(() => ({ loading: true, name: {} as any })),
        );
        this.http
            .get(this.loadMoreUrl)
            .pipe(catchError(() => of({ results: [] })))
            .subscribe((res: any) => {
                this.loadMoreData = this.loadMoreData.concat(res.results);
                this.loadMoreList = [...this.loadMoreData];
                this.loadMoreLoading = false;
            });
    }

    editLoadMore(item: any): void {
        this.message.success(item.email ?? 'No email');
    }

    private loadVerticalData(pi: number): void {
        this.verticalData = new Array(5).fill({}).map((_, index) => ({
            href: 'https://ant.design',
            title: `ant design part ${index} (page: ${pi})`,
            avatar: 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png',
            description: 'Ant Design, a design language for background applications, is refined by Ant UED Team.',
            content:
                'We supply a series of design principles, practical patterns and high quality design resources ' +
                '(Sketch and Axure), to help people create their product prototypes beautifully and efficiently.',
        }));
    }
}

class InfiniteDataSource extends DataSource<InfiniteItem | null> {
    private readonly pageSize = 10;
    private readonly cachedData: (InfiniteItem | null)[] = [];
    private readonly fetchedPages = new Set<number>();
    private readonly dataStream = new BehaviorSubject<(InfiniteItem | null)[]>(this.cachedData);
    private readonly complete$ = new Subject<void>();
    private readonly disconnect$ = new Subject<void>();

    constructor(private readonly http: HttpClient) {
        super();
    }

    completed(): Observable<void> {
        return this.complete$.asObservable();
    }

    connect(collectionViewer: CollectionViewer): Observable<(InfiniteItem | null)[]> {
        this.setup(collectionViewer);
        return this.dataStream;
    }

    disconnect(): void {
        this.disconnect$.next();
        this.disconnect$.complete();
    }

    private setup(collectionViewer: CollectionViewer): void {
        this.fetchPage(0);
        collectionViewer.viewChange.pipe(takeUntil(this.complete$), takeUntil(this.disconnect$)).subscribe((range) => {
            if (this.cachedData.length >= 50) {
                this.complete$.next();
                this.complete$.complete();
            } else {
                const endPage = this.getPageForIndex(range.end);
                this.fetchPage(endPage + 1);
            }
        });
    }

    private getPageForIndex(index: number): number {
        return Math.floor(index / this.pageSize);
    }

    private fetchPage(page: number): void {
        if (this.fetchedPages.has(page)) {
            return;
        }
        this.fetchedPages.add(page);

        this.http
            .get<{ results: InfiniteItem[] }>(
                `https://randomuser.me/api/?results=${this.pageSize}&inc=name,gender,email,nat&noinfo`,
            )
            .pipe(catchError(() => of({ results: [] })))
            .subscribe((res) => {
                this.cachedData.splice(page * this.pageSize, this.pageSize, ...res.results);
                this.dataStream.next(this.cachedData);
            });
    }
}
