import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FooterComponent } from './footer.component';

/**
 * Pruebas unitarias para el componente Footer
 */
describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have correct app name and version', () => {
    expect(component.appName).toBe('Frontend Xpert Group');
    expect(component.version).toBe('1.0.0');
  });

  it('should set current year correctly', () => {
    const currentYear = new Date().getFullYear();
    expect(component.currentYear).toBe(currentYear);
  });

  it('should render app name in footer', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const footerTitle = compiled.querySelector('.footer-title');
    
    expect(footerTitle).toBeTruthy();
    expect(footerTitle?.textContent).toContain(component.appName);
  });

  it('should render footer description', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const description = compiled.querySelector('.footer-description');
    
    expect(description).toBeTruthy();
    expect(description?.textContent).toContain('Angular');
  });

  it('should render footer links', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const footerLinks = compiled.querySelectorAll('.footer-link');
    
    expect(footerLinks.length).toBeGreaterThan(0);
  });

  it('should render technology list', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const techList = compiled.querySelector('.tech-list');
    
    expect(techList).toBeTruthy();
    expect(techList?.textContent).toContain('Angular');
    expect(techList?.textContent).toContain('TypeScript');
    expect(techList?.textContent).toContain('SCSS');
    expect(techList?.textContent).toContain('Jasmine');
  });

  it('should render copyright with current year', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const copyright = compiled.querySelector('.copyright');
    
    expect(copyright).toBeTruthy();
    expect(copyright?.textContent).toContain(component.currentYear.toString());
    expect(copyright?.textContent).toContain(component.appName);
  });

  it('should render version information', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const version = compiled.querySelector('.version');
    
    expect(version).toBeTruthy();
    expect(version?.textContent).toContain(component.version);
  });

  it('should have responsive layout sections', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    
    expect(compiled.querySelector('.footer-content')).toBeTruthy();
    expect(compiled.querySelector('.footer-bottom')).toBeTruthy();
    expect(compiled.querySelectorAll('.footer-section').length).toBe(3);
  });
});