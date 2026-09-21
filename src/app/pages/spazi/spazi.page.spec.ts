import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpaziPage } from './spazi.page';

describe('SpaziPage', () => {
  let component: SpaziPage;
  let fixture: ComponentFixture<SpaziPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpaziPage],
    }).compileComponents();

    fixture = TestBed.createComponent(SpaziPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
