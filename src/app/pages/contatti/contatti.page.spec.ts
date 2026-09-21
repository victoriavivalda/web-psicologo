import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContattiPage } from './contatti.page';

describe('ContattiPage', () => {
  let component: ContattiPage;
  let fixture: ComponentFixture<ContattiPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContattiPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ContattiPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
