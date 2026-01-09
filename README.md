# Frontend Xpert Group

[![Angular](https://img.shields.io/badge/Angular-18+-red.svg)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4+-blue.svg)](https://www.typescriptlang.org/)
[![SCSS](https://img.shields.io/badge/SCSS-Responsive-pink.svg)](https://sass-lang.com/)
[![Testing](https://img.shields.io/badge/Testing-Jasmine%20%2B%20Karma-green.svg)](https://jasmine.github.io/)

## 📋 Descripción

Aplicación frontend desarrollada en Angular siguiendo las mejores prácticas de desarrollo, principios SOLID, Clean Architecture y diseño completamente responsivo. Incluye una suite completa de pruebas unitarias y configuración profesional para desarrollo empresarial.



### Principios SOLID Implementados

#### 1. **Single Responsibility Principle (SRP)**
- Cada componente tiene una única responsabilidad
- Servicios específicos para cada funcionalidad
- Separación clara entre presentación y lógica

#### 2. **Open/Closed Principle (OCP)**
- BaseDataService extensible para nuevos tipos de datos
- Interfaces abiertas para extensión, cerradas para modificación

#### 3. **Liskov Substitution Principle (LSP)**
- Implementaciones intercambiables de interfaces
- Herencia apropiada en servicios

#### 4. **Interface Segregation Principle (ISP)**
- Interfaces específicas y cohesivas
- No dependencias de métodos no utilizados

#### 5. **Dependency Inversion Principle (DIP)**
- Dependencia de abstracciones (interfaces)
- Inyección de dependencias nativa de Angular

## 🛠️ Tecnologías Utilizadas

- **Angular 18+** - Framework principal con standalone components
- **TypeScript 5.4+** - Lenguaje de programación con tipado estático
- **SCSS** - Preprocesador CSS para estilos avanzados
- **Angular Material** - Librería de componentes UI
- **Jasmine + Karma** - Testing framework
- **ESLint + Prettier** - Herramientas de calidad de código

## 📱 Características del Diseño Responsivo

## 🚀 Instalación y Configuración

### Prerrequisitos
- **Node.js** v20.19+ o v22.12+ (Recomendado: última LTS)
- **npm** 8.0+ o **yarn** 1.13+
- **Angular CLI** 18+

### Instalación
```bash
# Clonar el repositorio
git clone https://github.com/keymerjose/frontend_xpert-group.git
cd frontend-xpert-group

# Instalar dependencias
npm install

# Instalar Angular CLI globalmente (si no está instalado)
npm install -g @angular/cli
```

### Configuración del Entorno
```bash
# Desarrollo
npm start
# o
ng serve

# Producción
npm run build
# o
ng build --configuration production
```

## 📜 Scripts Disponibles

```json
{
  "start": "ng serve",                    // Servidor de desarrollo
  "build": "ng build",                    // Build para producción
  "watch": "ng build --watch",            // Build en modo watch
  "test": "ng test",                      // Pruebas unitarias
  "test:coverage": "ng test --code-coverage", // Pruebas con cobertura
  "lint": "ng lint",                      // Análisis de código
  "e2e": "ng e2e"                        // Pruebas end-to-end
}
```


## 🚦 Comandos de Desarrollo

### Desarrollo Local
```bash
# Servidor de desarrollo con hot reload
ng serve

# Servidor con puerto específico
ng serve --port 4200

# Servidor accesible desde la red
ng serve --host 0.0.0.0
```

**Desarrollado con 💝 siguiendo las mejores prácticas de Angular y principios SOLID**