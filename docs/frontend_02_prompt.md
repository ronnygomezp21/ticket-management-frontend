# Tarea 2: Pruebas Unitarias y Cobertura

**Prompt(s) del Usuario:**
1. "corrigeme el siguiente warning que me sale por consola : Warning: src/app/features/tickets/ticket-detail/ticket-detail.component.ts:39:91 - warning NG8107: The left side of this optional chain operation does not include 'null' or 'undefined' in its type, therefore the '?.' operator can be replaced with the '.' operator."
2. "con respecto a esto si lo estas implementando?? Configurar servicios para consumir la data, comenzando inicialmente con 'Mocks' que retornen las estructuras JSON que te indique al inicio??"
3. "para las pruebas unitaras de los compomentes visuales y servicios usa karma/jasmine o jest, estos archivos crealos en otra carpeta y adicional cumple con la cobertura de codigo(coverage) minima del 80%"
4. "modificame el readme.md y colocame los pasos a psos para ejecutar el proyecto con las pruebas unitarias"
5. "crea directorio con la gobernanza que su IA debe usar docs/ frontend_<task_number>_prompt.md donde se detallen cronológicamente todas las instrucciones (prompts) enviadas a la IA."

**Contexto y Resolución:**
En esta etapa, se realizaron tareas de refinamiento y aseguramiento de calidad:
- **Corrección de Warning**: Se eliminó el encadenamiento opcional innecesario en el componente de detalle de tickets para cumplir con las reglas estrictas de Angular.
- **Validación de Mocks**: Se verificó y actualizó el `Mock Interceptor` para asegurar que las estructuras JSON devueltas coincidan exactamente con el contrato API (UUIDs y objetos anidados de usuario).
- **Implementación de Tests**: Se configuró un entorno de pruebas unitarias centralizado en `src/tests/`. Se escribieron 29 pruebas para servicios y componentes usando Karma/Jasmine.
- **Cobertura de Código**: Se configuró el umbral de cobertura al **80%** en `karma.conf.js`. La ejecución final arrojó una cobertura del **98%**.
- **Documentación**: Se actualizó el `README.md` con instrucciones precisas para la ejecución y se estableció la carpeta `docs/` para la gobernanza de prompts del proyecto.
