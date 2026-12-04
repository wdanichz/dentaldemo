# DoctorQDent — Prototipo web

Sitio web estático demostrativo para un consultorio dental en Lima, Perú. Incluye catálogo de servicios, planes referenciales, formulario de solicitud de cita y un asistente virtual simulado llamado Denty.

> **Importante:** DoctorQDent, los nombres de especialistas, dirección, teléfonos, correo, horarios y precios de este proyecto son datos ficticios de demostración. El formulario no envía información, no almacena datos y no crea reservas reales. El chatbot no utiliza inteligencia artificial ni una API externa.

## Contexto y objetivo

- **Negocio:** DoctorQDent, consultorio dental con más de 20 años de experiencia (contexto ficticio para el prototipo).
- **Público:** jóvenes y estudiantes universitarios.
- **Objetivo:** informar sobre atenciones, planes, precios y servicios; facilitar una solicitud de cita de demostración.
- **Estilo:** profesional, moderno y responsive; paleta de azules, blancos y grises.

## Funcionalidades

- Navegación adaptable a escritorio, tablet y móvil.
- Sección principal, servicios con filtros y buscador.
- Planes referenciales con llamadas a la acción.
- Presentación del equipo y beneficios.
- Formulario con validación HTML para preparar una solicitud de cita simulada.
- Selección de servicio, especialista, fecha y horario.
- Confirmación visual de la solicitud; no se envía al consultorio.
- Preguntas frecuentes con acordeón.
- Chat flotante Denty con sugerencias rápidas, historial en memoria, indicador de escritura, retardo simulado, nueva conversación y respuestas por palabras clave.
- Manejo seguro de texto de usuario mediante `textContent`.

## Tecnologías

HTML5, CSS3 y JavaScript Vanilla. Google Fonts se carga desde CDN. No utiliza frameworks, backend, base de datos, dependencias instalables ni APIs externas.

## Arquitectura

- `index.html`: estructura y contenido.
- `css/styles.css`: diseño, responsive, componentes y estados.
- `css/chatbot.css`: interfaz del chatbot.
- `js/main.js`: navegación, filtros, FAQ, formulario, modal y notificaciones.
- `js/chatbot.js`: interfaz, eventos e historial `{ role, content }`.
- `js/assistant-service.js`: configuración y motor de respuestas mock; contiene `getAssistantResponse(message, history)`.
- `assets/images/`: imagen local de la sección principal.
- `assets/icons/`: reservado para iconografía local adicional.

El chatbot está desacoplado en dos partes: `chatbot.js` administra la interfaz y el historial; `assistant-service.js` obtiene la respuesta. Para una futura integración, el servicio puede llamar a un endpoint propio con `fetch()` y enviar `{ message, history }`. La arquitectura futura recomendada es:

`Usuario → Interfaz web → API Backend → LLM/agente → API Backend → Interfaz web`

No se deben colocar API Keys ni credenciales en el frontend. El backend debe autenticar, validar y limitar las solicitudes, proteger datos personales y mantener las credenciales en variables de entorno del servidor.

## Estructura

```text
doctorqdent/
├── index.html
├── css/
│   ├── styles.css
│   └── chatbot.css
├── js/
│   ├── main.js
│   ├── chatbot.js
│   └── assistant-service.js
├── assets/
│   ├── images/
│   │   └── hero-clinic.png
│   └── icons/
└── README.md
```

## Ejecución local

1. Descomprime el ZIP.
2. Abre `index.html` directamente en un navegador moderno.
3. Para desarrollo, también puedes abrir la carpeta con Visual Studio Code y utilizar una extensión de servidor estático. No se requiere compilación ni instalación de paquetes.

Todos los recursos internos usan rutas relativas. Google Fonts requiere conexión a internet; el resto de los recursos gráficos locales está dentro del proyecto.

## Publicación en GitHub

1. Crea un repositorio nuevo en GitHub, por ejemplo `doctorqdent`.
2. Descomprime el proyecto y sube el contenido de la carpeta `doctorqdent` a la raíz del repositorio.
3. Verifica que `index.html` quede en la raíz, no dentro de una carpeta anidada.
4. Realiza commit y push a la rama `main`.

## Despliegue en Vercel

1. Ingresa a Vercel y selecciona **Add New → Project**.
2. Importa el repositorio de GitHub.
3. Configura:
   - Framework Preset: **Other**
   - Root Directory: `./`
   - Build Command: vacío
   - Output Directory: `.`
   - Install Command: vacío
   - Environment Variables: ninguna
4. Selecciona **Deploy**. Los cambios posteriores enviados a `main` pueden activar despliegues automáticos.
5. No se requiere `package.json`, `vercel.json` ni routing especial para este sitio estático.

**Plan Vercel Hobby:** está orientado a proyectos personales y no comerciales. Puede servir para probar este prototipo educativo dentro de los límites y condiciones vigentes del plan. Antes de utilizarlo para una actividad comercial, revisa las condiciones actuales de Vercel y elige un plan compatible con ese uso.

## Actualización del sitio

Edita los archivos del proyecto, guarda los cambios y envíalos a la rama `main`. Vercel realizará un nuevo despliegue si la integración automática está habilitada.

## Futuro LLM

En una segunda etapa, reemplaza el cuerpo de `getAssistantResponse()` en `js/assistant-service.js` por una solicitud `fetch()` hacia un backend propio. Mantén su firma y devuelve únicamente el texto de respuesta para que `chatbot.js` no necesite cambios visuales. El backend deberá conectarse al proveedor LLM y proteger las credenciales. No llames directamente al proveedor desde el navegador.

## Seguridad y limitaciones

- No se recopilan ni transmiten datos; el formulario solo muestra una confirmación local.
- No se deben ingresar datos personales reales en este prototipo.
- Los mensajes se insertan como texto, no como HTML.
- Las respuestas son predefinidas y pueden no comprender consultas complejas.
- Denty no realiza diagnósticos ni reemplaza la evaluación profesional.
- Precios, horarios, dirección y contactos son ficticios; deben sustituirse y verificarse antes de cualquier publicación real.

## Validación

Se realizó revisión estática de estructura, rutas relativas, orden de scripts y controles JavaScript. El proyecto no requiere build. Queda pendiente probarlo en navegadores reales y tamaños de pantalla, verificar la consola del navegador y validar el despliegue desde la cuenta/repositorio Vercel del propietario.
