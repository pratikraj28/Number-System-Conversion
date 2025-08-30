import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StackVisualizationComponent } from './stack-visualization.component';

describe('StackVisualizationComponent', () => {
  let component: StackVisualizationComponent;
  let fixture: ComponentFixture<StackVisualizationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StackVisualizationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StackVisualizationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
