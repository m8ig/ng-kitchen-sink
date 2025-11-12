import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    NZ_CAROUSEL_CUSTOM_STRATEGIES,
    NzCarouselDotPosition,
    NzCarouselEffects,
    NzCarouselFlipStrategy,
    NzCarouselModule,
    NzCarouselTransformNoLoopStrategy,
} from 'ng-zorro-antd/carousel';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzRadioModule } from 'ng-zorro-antd/radio';

@Component({
    selector: 'nz-demo-carousel-examples',
    imports: [FormsModule, NzCarouselModule, NzGridModule, NzRadioModule],
    providers: [
        {
            provide: NZ_CAROUSEL_CUSTOM_STRATEGIES,
            useValue: [
                { name: 'transform-no-loop', strategy: NzCarouselTransformNoLoopStrategy },
                { name: 'flip', strategy: NzCarouselFlipStrategy },
            ],
        },
    ],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-carousel [nzEffect]="effect">
                    @for (index of slides; track index) {
                        <div nz-carousel-content>
                            <h3>{{ index }}</h3>
                        </div>
                    }
                </nz-carousel>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Autoplay</h2>

                <nz-carousel nzAutoPlay>
                    @for (index of slides; track index) {
                        <div nz-carousel-content>
                            <h3>{{ index }}</h3>
                        </div>
                    }
                </nz-carousel>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Arrows</h2>

                <nz-carousel
                    [nzEffect]="effect"
                    nzArrows>
                    @for (index of slides; track index) {
                        <div nz-carousel-content>
                            <h3>{{ index }}</h3>
                        </div>
                    }
                </nz-carousel>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Fade Effect</h2>

                <nz-carousel nzEffect="fade">
                    @for (index of slides; track index) {
                        <div nz-carousel-content>
                            <h3>{{ index }}</h3>
                        </div>
                    }
                </nz-carousel>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Loop Disabled</h2>

                <nz-carousel
                    nzAutoPlay
                    nzEffect="scrollx"
                    [nzLoop]="false">
                    @for (index of slides; track index) {
                        <div nz-carousel-content>
                            <h3>{{ index }}</h3>
                        </div>
                    }
                </nz-carousel>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Dot Position</h2>

                <nz-radio-group
                    [(ngModel)]="dotPosition"
                    class="dot-position-group">
                    <label
                        nz-radio-button
                        nzValue="bottom">
                        Bottom
                    </label>

                    <label
                        nz-radio-button
                        nzValue="top">
                        Top
                    </label>

                    <label
                        nz-radio-button
                        nzValue="left">
                        Left
                    </label>

                    <label
                        nz-radio-button
                        nzValue="right">
                        Right
                    </label>
                </nz-radio-group>

                <nz-carousel [nzDotPosition]="dotPosition">
                    @for (index of slides; track index) {
                        <div nz-carousel-content>
                            <h3>{{ index }}</h3>
                        </div>
                    }
                </nz-carousel>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Strategies</h2>

                <nz-carousel
                    [nzEffect]="strategyEffect"
                    [nzDotPosition]="dotPosition">
                    @for (index of slides; track index) {
                        <div nz-carousel-content>
                            <h3>{{ index }}</h3>
                        </div>
                    }
                </nz-carousel>
            </div>
        </div>
    `,
    styles: [
        `
            nz-carousel {
                margin-bottom: 16px;
            }
            [nz-carousel-content] {
                text-align: center;
                height: 160px;
                line-height: 160px;
                background: #364d79;
                color: #fff;
                overflow: hidden;
            }
            h3 {
                color: #fff;
                margin-bottom: 0;
                user-select: none;
            }
            .dot-position-group {
                margin-bottom: 8px;
            }
        `,
    ],
})
export class NzCarouselDemoComponent {
    slides = [1, 2, 3, 4];
    effect: NzCarouselEffects = 'scrollx';
    dotPosition: NzCarouselDotPosition = 'bottom';

    strategyEffect: NzCarouselEffects | 'transform-no-loop' | 'flip' = 'transform-no-loop';
}
