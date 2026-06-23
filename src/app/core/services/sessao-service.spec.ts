import { ComponentFixture, TestBed } from '@angular/core/testing';
import {SessaoService} from './sessao-service';

describe('SessaoService', () => {
  let component: SessaoService;
  let fixture: ComponentFixture<SessaoService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SessaoService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SessaoService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
