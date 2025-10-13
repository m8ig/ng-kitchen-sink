import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgKitchenSinkComponent } from './ng-kitchen-sink.component';

describe('NgKitchenSinkComponent', () => {
    let component: NgKitchenSinkComponent;
    let fixture: ComponentFixture<NgKitchenSinkComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [NgKitchenSinkComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(NgKitchenSinkComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
