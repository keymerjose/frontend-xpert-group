import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HomeComponent } from './home.component';

/**
 * Pruebas unitarias para el componente Home
 */
describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, HomeComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have correct title and subtitle', () => {
    expect(component.title).toBe('Bienvenido a Frontend Xpert Group');
    expect(component.subtitle).toContain('Angular');
    expect(component.subtitle).toContain('mejores prácticas');
  });

  it('should initialize features array', () => {
    component.ngOnInit();
    expect(component.features).toBeDefined();
    expect(component.features.length).toBe(4);
    expect(component.features[0]).toEqual(jasmine.objectContaining({
      icon: jasmine.any(String),
      title: jasmine.any(String),
      description: jasmine.any(String)
    }));
  });

  it('should initialize technologies array', () => {
    component.ngOnInit();
    expect(component.technologies).toBeDefined();
    expect(component.technologies.length).toBe(4);
    expect(component.technologies[0]).toEqual(jasmine.objectContaining({
      icon: jasmine.any(String),
      name: jasmine.any(String),
      description: jasmine.any(String)
    }));
  });

  it('should initialize SOLID principles array', () => {
    component.ngOnInit();
    expect(component.principles).toBeDefined();
    expect(component.principles.length).toBe(5);
    
    const principleAbbreviations = ['SRP', 'OCP', 'LSP', 'ISP', 'DIP'];
    component.principles.forEach((principle, index) => {
      expect(principle.title).toContain(principleAbbreviations[index]);
      expect(principle.description).toBeTruthy();
    });
  });

  it('should render hero section with title', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const heroTitle = compiled.querySelector('.hero-title');
    
    expect(heroTitle).toBeTruthy();
    expect(heroTitle?.textContent).toContain(component.title);
  });

  it('should render features grid', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const featureCards = compiled.querySelectorAll('.feature-card');
    
    expect(featureCards.length).toBe(component.features.length);
  });

  it('should render technologies section', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const techCards = compiled.querySelectorAll('.tech-card');
    
    expect(techCards.length).toBe(component.technologies.length);
  });

  it('should render principles section', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const principleCards = compiled.querySelectorAll('.principle-card');
    
    expect(principleCards.length).toBe(component.principles.length);
  });

  it('should have responsive CSS classes', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    
    expect(compiled.querySelector('.hero-section')).toBeTruthy();
    expect(compiled.querySelector('.technologies-section')).toBeTruthy();
    expect(compiled.querySelector('.principles-section')).toBeTruthy();
  });
});