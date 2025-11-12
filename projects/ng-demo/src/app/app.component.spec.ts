import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { NzModalService } from 'ng-zorro-antd/modal';

import { TitleService } from '@delon/theme';

import { AppComponent } from './app.component';

describe('AppComponent', () => {
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [RouterTestingModule, AppComponent],
            providers: [
                { provide: TitleService, useValue: { setTitle: jasmine.createSpy('setTitle') } },
                {
                    provide: NzModalService,
                    useValue: {
                        confirm: jasmine.createSpy('confirm'),
                        closeAll: jasmine.createSpy('closeAll'),
                    },
                },
            ],
        }).compileComponents();
    });

    it('should create the app', () => {
        const fixture = TestBed.createComponent(AppComponent);
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('should render router outlet', () => {
        const fixture = TestBed.createComponent(AppComponent);
        fixture.detectChanges();
        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.querySelector('router-outlet')).not.toBeNull();
    });
});
