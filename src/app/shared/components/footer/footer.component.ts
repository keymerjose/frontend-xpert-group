import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Componente Footer responsivo
 * Implementa principio SRP: Solo responsable del footer de la aplicación
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  appName = 'Frontend Xpert Group';
  version = '1.0.0';
  currentYear = new Date().getFullYear();
}