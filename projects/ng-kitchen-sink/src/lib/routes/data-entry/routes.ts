import { Routes } from '@angular/router';
import { NzAutocompleteDemoComponent } from './autocomplete/autocomplete-demo.component';
import { NzCascaderDemoComponent } from './cascader/cascader-demo.component';
import { NzCheckboxDemoComponent } from './checkbox/checkbox-demo.component';
import { NzColorPickerDemoComponent } from './color-picker/color-picker-demo.component';
import { NzDatePickerDemoComponent } from './date-picker/date-picker-demo.component';
import { NzInputDemoComponent } from './input/input-demo.component';
import { NzInputNumberDemoComponent } from './input-number/input-number-demo.component';
import { NzInputNumberLegacyDemoComponent } from './input-number-legacy/input-number-legacy-demo.component';
import { NzMentionDemoComponent } from './mention/mention-demo.component';
import { NzRadioDemoComponent } from './radio/radio-demo.component';
import { NzRateDemoComponent } from './rate/rate-demo.component';
import { NzSelectDemoComponent } from './select/select-demo.component';
import { NzSliderDemoComponent } from './slider/slider-demo.component';
import { NzSwitchDemoComponent } from './switch/switch-demo.component';
import { NzTimePickerDemoComponent } from './time-picker/time-picker-demo.component';
import { NzTransferDemoComponent } from './transfer/transfer-demo.component';
import { NzTreeSelectDemoComponent } from './tree-select/tree-select-demo.component';
import { NzUploadDemoComponent } from './upload/upload-demo.component';

export const routes: Routes = [
    {
        path: 'autocomplete-demo',
        component: NzAutocompleteDemoComponent,
    },
    {
        path: 'cascader-demo',
        component: NzCascaderDemoComponent,
    },
    {
        path: 'checkbox-demo',
        component: NzCheckboxDemoComponent,
    },
    {
        path: 'colorpicker-demo',
        component: NzColorPickerDemoComponent,
    },
    {
        path: 'datepicker-demo',
        component: NzDatePickerDemoComponent,
    },
    {
        path: 'input-demo',
        component: NzInputDemoComponent,
    },
    {
        path: 'inputnumber-demo',
        component: NzInputNumberDemoComponent,
    },
    {
        path: 'inputnumberlegacy-demo',
        component: NzInputNumberLegacyDemoComponent,
    },
    {
        path: 'mention-demo',
        component: NzMentionDemoComponent,
    },
    {
        path: 'radio-demo',
        component: NzRadioDemoComponent,
    },
    {
        path: 'rate-demo',
        component: NzRateDemoComponent,
    },
    {
        path: 'select-demo',
        component: NzSelectDemoComponent,
    },
    {
        path: 'slider-demo',
        component: NzSliderDemoComponent,
    },
    {
        path: 'switch-demo',
        component: NzSwitchDemoComponent,
    },
    {
        path: 'timepicker-demo',
        component: NzTimePickerDemoComponent,
    },
    {
        path: 'transfer-demo',
        component: NzTransferDemoComponent,
    },
    {
        path: 'treeselect-demo',
        component: NzTreeSelectDemoComponent,
    },
    {
        path: 'upload-demo',
        component: NzUploadDemoComponent,
    },
];
