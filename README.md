# Sistema de Gestión de Tickets - Frontend

Este proyecto es una aplicación frontend desarrollada en **Angular 16** con un diseño premium basado en **Glassmorphism** y **CSS Vanilla**. El sistema permite la gestión de tickets de soporte, incluyendo autenticación de usuarios y flujos de trabajo según el rol (Cliente o Soporte).

## 🚀 Requisitos Previos

Asegúrate de tener instalados los siguientes componentes:
*   [Node.js](https://nodejs.org/) (Versión 18 o superior recomendada)
*   [Angular CLI](https://angular.io/cli) (Opcional, se puede usar a través de `npm`)

## 🛠️ Instalación

1. Clona o descarga este repositorio.
2. Navega a la carpeta del proyecto:
   ```bash
   cd ticket-management-frontend
   ```
3. Instala las dependencias necesarias:
   ```bash
   npm install
   ```

## 💻 Ejecución del Proyecto

Para iniciar el servidor de desarrollo, ejecuta:
```bash
npm start
```
Luego, abre tu navegador en `http://localhost:4200/`. La aplicación incluye un **Mock Interceptor** que simula el backend, por lo que puedes probar todas las funcionalidades (Login, Registro, CRUD) sin necesidad de una base de datos real activa.

## 🧪 Pruebas Unitarias

Se han implementado pruebas unitarias exhaustivas utilizando **Karma** y **Jasmine**. Las pruebas se encuentran organizadas en la carpeta `src/tests/`.

### Ejecutar Pruebas
Para ejecutar las pruebas una sola vez:
```bash
npm test
```

### Reporte de Cobertura (Coverage)
El proyecto está configurado para exigir un mínimo del **80% de cobertura**. Al ejecutar `npm test`, se generará automáticamente un reporte en la carpeta `coverage/`.

Actualmente, el proyecto cuenta con una cobertura superior al **98%**, abarcando:
*   Servicios de Autenticación y Tickets.
*   Componentes de Login, Registro y Dashboard.
*   Detalle y Creación de Tickets.

## 📂 Estructura del Proyecto

*   `src/app/core`: Servicios, modelos e interceptores (incluyendo el Mock Interceptor).
*   `src/app/features`: Componentes visuales organizados por módulos funcionales.
*   `src/app/layout`: Componentes estructurales como el Dashboard.
*   `src/tests`: Directorio centralizado de pruebas unitarias.

## 📝 Notas de Diseño

*   **Glassmorphism**: Se utiliza un efecto de cristal esmerilado para los paneles principales.
*   **Diseño Premium**: Paleta de colores oscuros con acentos azules eléctricos y animaciones fluidas.
*   **Responsivo**: La interfaz se adapta automáticamente a dispositivos móviles y tablets.
