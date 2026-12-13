import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecipeApiComponent } from './recipe-api.component';

describe('RecipeApiComponent', () => {
  let component: RecipeApiComponent;
  let fixture: ComponentFixture<RecipeApiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeApiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecipeApiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
