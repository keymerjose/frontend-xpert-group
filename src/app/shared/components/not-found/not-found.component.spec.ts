import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { NotFoundComponent } from './not-found.component';

/**
 * Pruebas unitarias para el componente NotFound
 */
describe('NotFoundComponent', () => {
  let component: NotFoundComponent;
  let fixture: ComponentFixture<NotFoundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, NotFoundComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(NotFoundComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render 404 error code', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const errorCode = compiled.querySelector('.error-code');
    
    expect(errorCode).toBeTruthy();
    expect(errorCode?.textContent).toBe('404');
  });

  it('should render error title', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const errorTitle = compiled.querySelector('.error-title');
    
    expect(errorTitle).toBeTruthy();
    expect(errorTitle?.textContent).toContain('Página no encontrada');
  });

  it('should render error description', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const errorDescription = compiled.querySelector('.error-description');
    
    expect(errorDescription).toBeTruthy();
    expect(errorDescription?.textContent).toContain('Lo sentimos');
  });

  it('should render action buttons', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = compiled.querySelectorAll('.btn');
    
    expect(buttons.length).toBe(2);
  });

  it('should have home navigation button', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const homeButton = compiled.querySelector('.btn-primary') as HTMLAnchorElement;
    
    expect(homeButton).toBeTruthy();
    expect(homeButton.textContent?.trim()).toBe('Ir al inicio');
  });

  it('should have back button', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const backButton = compiled.querySelector('.btn-secondary') as HTMLButtonElement;
    
    expect(backButton).toBeTruthy();
    expect(backButton.textContent?.trim()).toBe('Volver atrás');
  });

  it('should call goBack method when back button is clicked', () => {
    spyOn(component, 'goBack');
    spyOn(window.history, 'back');
    
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const backButton = compiled.querySelector('.btn-secondary') as HTMLButtonElement;
    
    backButton.click();
    
    expect(component.goBack).toHaveBeenCalled();
  });

  it('should call window.history.back when goBack is executed', () => {
    spyOn(window.history, 'back');
    
    component.goBack();
    
    expect(window.history.back).toHaveBeenCalled();
  });

  it('should have responsive layout', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    
    expect(compiled.querySelector('.not-found-container')).toBeTruthy();
    expect(compiled.querySelector('.not-found-content')).toBeTruthy();
    expect(compiled.querySelector('.action-buttons')).toBeTruthy();
  });
});