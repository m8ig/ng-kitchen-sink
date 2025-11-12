import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzTimelineMode, NzTimelineModule } from 'ng-zorro-antd/timeline';

@Component({
    selector: 'nz-demo-timeline-examples',
    imports: [FormsModule, NzButtonModule, NzGridModule, NzIconModule, NzRadioModule, NzTimelineModule],
    template: `
        <div
            nz-row
            [nzGutter]="[50, 50]">
            <div
                nz-col
                nzXs="12">
                <h2>Basic</h2>

                <nz-timeline>
                    <nz-timeline-item>Create a services site 2015-09-01</nz-timeline-item>

                    <nz-timeline-item>Solve initial network problems 2015-09-01</nz-timeline-item>

                    <nz-timeline-item>Technical testing 2015-09-01</nz-timeline-item>

                    <nz-timeline-item>Network problems being solved 2015-09-01</nz-timeline-item>
                </nz-timeline>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Alternate</h2>

                <nz-timeline nzMode="alternate">
                    <nz-timeline-item>Create a services site 2015-09-01</nz-timeline-item>

                    <nz-timeline-item nzColor="green">Solve initial network problems 2015-09-01</nz-timeline-item>

                    <nz-timeline-item [nzDot]="clockDot">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
                        laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto
                        beatae vitae dicta sunt explicabo.
                    </nz-timeline-item>

                    <nz-timeline-item nzColor="red">Network problems being solved 2015-09-01</nz-timeline-item>

                    <nz-timeline-item>Create a services site 2015-09-01</nz-timeline-item>

                    <nz-timeline-item [nzDot]="clockDot">Technical testing 2015-09-01</nz-timeline-item>
                </nz-timeline>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Colors</h2>

                <nz-timeline>
                    <nz-timeline-item nzColor="green">Create a services site 2015-09-01</nz-timeline-item>

                    <nz-timeline-item nzColor="green">Solve initial network problems 2015-09-01</nz-timeline-item>

                    <nz-timeline-item nzColor="red">
                        <p>Solve initial network problems 1</p>
                        <p>Solve initial network problems 2</p>
                        <p>Solve initial network problems 3 2015-09-01</p>
                    </nz-timeline-item>

                    <nz-timeline-item>
                        <p>Technical testing 1</p>
                        <p>Technical testing 2</p>
                        <p>Technical testing 3 2015-09-01</p>
                    </nz-timeline-item>

                    <nz-timeline-item nzColor="gray">
                        <p>Technical testing 1</p>
                        <p>Technical testing 2</p>
                        <p>Technical testing 3 2015-09-01</p>
                    </nz-timeline-item>
                </nz-timeline>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Dot</h2>

                <nz-timeline>
                    <nz-timeline-item>Create a services site 2015-09-01</nz-timeline-item>

                    <nz-timeline-item>Solve initial network problems 2015-09-01</nz-timeline-item>

                    <nz-timeline-item
                        nzColor="red"
                        [nzDot]="clockDot">
                        Technical testing 2015-09-01
                    </nz-timeline-item>

                    <nz-timeline-item>Network problems being solved 2015-09-01</nz-timeline-item>
                </nz-timeline>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Label & Mode</h2>

                <nz-radio-group [(ngModel)]="mode">
                    <label
                        nz-radio
                        nzValue="left">
                        Left
                    </label>

                    <label
                        nz-radio
                        nzValue="right">
                        Right
                    </label>

                    <label
                        nz-radio
                        nzValue="alternate">
                        Alternate
                    </label>
                </nz-radio-group>

                <br />
                <br />

                <nz-timeline [nzMode]="mode">
                    <nz-timeline-item nzLabel="2015-09-01">Create a services</nz-timeline-item>

                    <nz-timeline-item nzLabel="2015-09-01 09:12:11">Solve initial network problems</nz-timeline-item>

                    <nz-timeline-item>Technical testing</nz-timeline-item>

                    <nz-timeline-item nzLabel="2015-09-01 09:12:11">Network problems being solved</nz-timeline-item>
                </nz-timeline>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Pending</h2>

                <nz-timeline
                    nzPending="Recording..."
                    [nzReverse]="reverse">
                    <nz-timeline-item>Create a services site 2015-09-01</nz-timeline-item>

                    <nz-timeline-item>Solve initial network problems 2015-09-01</nz-timeline-item>

                    <nz-timeline-item>Technical testing 2015-09-01</nz-timeline-item>
                </nz-timeline>

                <br />

                <button
                    nz-button
                    nzType="primary"
                    (click)="toggleReverse()">
                    Toggle Reverse
                </button>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Custom Position</h2>

                <nz-timeline nzMode="custom">
                    <nz-timeline-item
                        nzPosition="left"
                        [nzDot]="soccerDot">
                        Alice 20'
                    </nz-timeline-item>

                    <nz-timeline-item
                        nzPosition="left"
                        [nzDot]="soccerDot">
                        Susan 28'
                    </nz-timeline-item>

                    <nz-timeline-item
                        nzPosition="right"
                        nzColor="red"
                        [nzDot]="soccerDot">
                        Tim 45'
                    </nz-timeline-item>

                    <nz-timeline-item
                        nzPosition="left"
                        [nzDot]="soccerDot">
                        Bob 79'
                    </nz-timeline-item>
                </nz-timeline>
            </div>

            <div
                nz-col
                nzXs="12">
                <h2>Right Mode</h2>

                <nz-timeline nzMode="right">
                    <nz-timeline-item>Create a services site 2015-09-01</nz-timeline-item>

                    <nz-timeline-item>Solve initial network problems 2015-09-01</nz-timeline-item>

                    <nz-timeline-item
                        [nzDot]="clockDot"
                        nzColor="red">
                        Technical testing 2015-09-01
                    </nz-timeline-item>

                    <nz-timeline-item>Network problems being solved 2015-09-01</nz-timeline-item>
                </nz-timeline>
            </div>

            <ng-template #clockDot>
                <nz-icon
                    nzType="clock-circle-o"
                    style="font-size: 16px;"></nz-icon>
            </ng-template>

            <ng-template #soccerDot>⚽</ng-template>
        </div>
    `,
    styles: [``],
})
export class NzTimelineDemoComponent {
    mode: NzTimelineMode = 'left';
    reverse = false;

    toggleReverse(): void {
        this.reverse = !this.reverse;
    }
}
