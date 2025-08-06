import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateEditTagDialogComponent } from './create-tag-dialog.component';

describe('CreateEditTagDialogComponent', () => {
  let component: CreateEditTagDialogComponent;
  let fixture: ComponentFixture<CreateEditTagDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditTagDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateEditTagDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
