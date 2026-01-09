import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HeaderComponent } from './header.component';

/**
 * Pruebas unitarias para el componente Header
 */
describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, HeaderComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have correct title', () => {
    expect(component.title).toBe('Frontend Xpert Group');
  });

  it('should initialize with mobile menu closed', () => {
    expect(component.isMobileMenuOpen).toBeFalse();
  });

  it('should toggle mobile menu when toggleMobileMenu is called', () => {
    expect(component.isMobileMenuOpen).toBeFalse();
    
    component.toggleMobileMenu();
    expect(component.isMobileMenuOpen).toBeTrue();
    
    component.toggleMobileMenu();
    expect(component.isMobileMenuOpen).toBeFalse();
  });

  it('should render navigation brand', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const brandTitle = compiled.querySelector('.brand-title');
    
    expect(brandTitle).toBeTruthy();
    expect(brandTitle?.textContent).toContain(component.title);
  });

  it('should render mobile menu button', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const mobileMenuBtn = compiled.querySelector('.mobile-menu-btn');
    
    expect(mobileMenuBtn).toBeTruthy();
  });

  it('should render navigation links', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const navLinks = compiled.querySelectorAll('.nav-link');
    
    expect(navLinks.length).toBeGreaterThan(0);
  });

  it('should add active class to mobile menu when open', () => {
    component.isMobileMenuOpen = true;
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    const mobileMenuBtn = compiled.querySelector('.mobile-menu-btn');
    const navMenu = compiled.querySelector('.nav-menu');
    
    expect(mobileMenuBtn?.classList).toContain('active');
    expect(navMenu?.classList).toContain('active');
  });

  it('should handle mobile menu button click', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const mobileMenuBtn = compiled.querySelector('.mobile-menu-btn') as HTMLButtonElement;
    
    spyOn(component, 'toggleMobileMenu');
    mobileMenuBtn.click();
    
    expect(component.toggleMobileMenu).toHaveBeenCalled();
  });

  it('should have proper ARIA attributes for accessibility', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const mobileMenuBtn = compiled.querySelector('.mobile-menu-btn') as HTMLButtonElement;
    
    expect(mobileMenuBtn.getAttribute('aria-label')).toBe('Toggle navigation');
  });
});