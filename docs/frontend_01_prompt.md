# Tarea: Creación de Frontend en Angular (Gestión de Tickets)

**Prompt(s) del Usuario:**
1. "HOLA CREAME UN PROYECTO EN ANGULAR 21 PARA LE GESTION DE TICKES, TE ADJUNTO LOS MOCKS PARA QUE SEPAS COMO DEBERIA DE IR: [Contrato API JSON]"
3. "ok dame los promts en un archivo de lo que te solicite"

**Contexto y Resolución:**
Se solicitó la creación de un proyecto frontend en Angular para consumir los mocks provistos (contrato API de tickets y autenticación). 
- Se generó el proyecto en versión Angular (usando arquitectura Standalone Components).
- Se aplicó un diseño "Premium" con modo oscuro, Glassmorphism y animaciones fluidas (sin depender de Tailwind, usando CSS puro como se sugirió en las reglas).
- Se creó un interceptor (`mock.interceptor.ts`) para falsear las peticiones HTTP y devolver los datos exactos del JSON proporcionado.
- Se implementaron las vistas principales: Login, Registro, Dashboard, Lista de Tickets, Detalle de Ticket (con edición de estado para usuarios con rol SOPORTE), y un Guard de autenticación.
