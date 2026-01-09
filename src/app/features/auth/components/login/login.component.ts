import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../interfaces/auth.interface';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  loginForm: FormGroup;
  isSubmitting = false;
  showPassword = false;
  errorMessage = '';
  successMessage = '';

  constructor() {
    this.loginForm = this.createForm();
  }

  private createForm(): FormGroup {
    return this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  getFieldError(fieldName: string): string {
    const field = this.loginForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return fieldName === 'email' ? 'Email es requerido' : 'Contraseña es requerida';
      }
      if (field.errors['email']) return 'Email inválido';
      if (field.errors['minlength']) return `Mínimo ${field.errors['minlength'].requiredLength} caracteres`;
    }
    return '';
  }

  clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
  }

  onSubmit(): void {
    this.clearMessages();

    if (this.loginForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      
      const loginData: LoginRequest = {
        email: this.loginForm.value.email,
        password: this.loginForm.value.password
      };

      const rememberMe = this.loginForm.value.rememberMe;

      console.log('🔐 Enviando datos de login:', { email: loginData.email, password: '***' });

      this.authService.login(loginData).subscribe({
        next: (response) => {
          console.log('✅ Login exitoso:', response);
          this.successMessage = response.message || 'Login exitoso';
          
          // Guardar token con configuración de "recordarme"
          if (response.token) {
            this.authService.saveToken(response.token, rememberMe);
          }
          
          if (response.user) {
            this.authService.saveUser(response.user);
          }

          // Redirigir al dashboard o home
          setTimeout(() => {
            this.router.navigate(['/home']);
          }, 1500);
        },
        error: (error) => {
          console.error('❌ Error en login:', error);
          this.errorMessage = error.error || 'Error al iniciar sesión';
          this.isSubmitting = false;
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      control?.markAsTouched();
    });
  }

  // Cargar email recordado al inicializar
  ngOnInit(): void {
    
  }
}
