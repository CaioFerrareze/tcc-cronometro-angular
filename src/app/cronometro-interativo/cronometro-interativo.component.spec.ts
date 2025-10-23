import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CronometroInterativoComponent } from './cronometro-interativo.component';

describe('CronometroInterativoComponent', () => {
  let component: CronometroInterativoComponent;
  let fixture: ComponentFixture<CronometroInterativoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CronometroInterativoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CronometroInterativoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
