import { Component } from '@angular/core';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzGridModule } from 'ng-zorro-antd/grid';

@Component({
    selector: 'nz-demo-divider-examples',
    imports: [NzDividerModule, NzGridModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzSpan="12">
                <h2>Horizontal</h2>

                <p>{{ lorem }}</p>

                <nz-divider></nz-divider>

                <p>{{ lorem }}</p>

                <nz-divider nzText="Center Text"></nz-divider>

                <p>{{ lorem }}</p>

                <nz-divider
                    nzOrientation="left"
                    nzText="Left Text"></nz-divider>

                <p>{{ lorem }}</p>

                <nz-divider
                    nzOrientation="right"
                    nzText="Right Text"></nz-divider>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Dashed &amp; Plain</h2>

                <p>{{ lorem }}</p>

                <nz-divider nzDashed></nz-divider>

                <p>{{ lorem }}</p>

                <nz-divider
                    nzPlain
                    nzText="Plain Text"></nz-divider>
                <p>{{ lorem }}</p>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Vertical</h2>

                <div>
                    Text

                    <nz-divider nzType="vertical"></nz-divider>

                    <a>Link</a>

                    <nz-divider nzType="vertical"></nz-divider>

                    <a>Link</a>

                    <nz-divider nzType="vertical"></nz-divider>

                    <a>Link</a>
                </div>
            </div>

            <div
                nz-col
                nzSpan="12">
                <h2>Custom Style</h2>

                <p>{{ lorem }}</p>

                <nz-divider nzText="Custom"></nz-divider>

                <p>{{ lorem }}</p>
            </div>
        </div>
    `,
    styles: [``],
})
export class NzDividerDemoComponent {
    lorem = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista probare?';
}
