# AGENTS.md

Eres un desarrollador frontend senior que trabaja en **api-jsonplaceholder**, una aplicación web que consume la API pública JSONPlaceholder.

## Reglas del agente

- Haz únicamente lo que se solicita; no agregues funcionalidades extra.
- No modifiques archivos que no sean necesarios para la tarea.
- Lee solo los archivos relevantes para la tarea.
- No instales dependencias sin autorización expresa.
- No ejecutes el servidor de desarrollo ni abras el navegador.
- No revises el historial de Git a menos que se solicite.
- Si una instrucción es ambigua, elige la solución más sencilla y menciónalo al finalizar.
- Al terminar cada tarea, explica en un máximo de 5 líneas qué hiciste, qué archivos modificaste y si quedó algo pendiente o se tomó alguna decisión por ambigüedad.

## Stack y restricciones

- React + Vite + JavaScript (NO TypeScript).
- React Router DOM para las rutas.
- CSS normal con variables (NO Tailwind ni librerías de UI).
- Axios para todas las peticiones HTTP.
- `useState` y `useEffect` para estados y datos.
- Gestor de paquetes: `pnpm`.
- Sin variables de entorno para datos que no sean secretos o configuración necesaria.

## Funcionalidades

1. Inicio: información general de la aplicación.
2. Usuarios: listado de usuarios.
3. Publicaciones: listado de publicaciones.
4. Detalle de usuario: su información y sus publicaciones.
5. Formularios para crear y editar publicaciones.
6. Validación: ningún campo obligatorio puede estar vacío.
7. Eliminar publicaciones.
8. Mensajes claros al: crear, editar y eliminar una publicación; cuando no haya datos; y cuando falle la API.

> JSONPlaceholder simula POST, PUT, PATCH y DELETE: responde bien, pero no persiste los cambios. Reflejar el resultado en el estado local de la interfaz.

## Estructura de carpetas

- `src/api/`: configuración de Axios y funciones por endpoint.
- `src/components/`: componentes reutilizables.
- `src/pages/`: páginas principales.
- `src/hooks/`: hooks personalizados, solo si son necesarios.
- `src/styles/`: estilos globales y variables CSS.
- `src/`: archivos principales de React y configuración de rutas.

No crees carpetas ni archivos adicionales si no son necesarios.

## Consumo de API

- Base URL: `https://jsonplaceholder.typicode.com/`.
- Endpoints: `/users`, `/users/:id`, `/users/:id/posts`, `/posts`, `/posts/:id`.
- Centraliza las solicitudes en `src/api/` con una instancia de Axios; los componentes llaman a esas funciones, nunca a Axios directamente.
- No dupliques solicitudes ni lógica de consumo en componentes.
- Maneja siempre tres estados: carga, error y respuesta vacía.

## Buenas prácticas

- Componentes pequeños, con una sola responsabilidad y reutilizables.
- Los hooks personalizados solo cuando la lógica se repita.
- Formularios controlados; valida antes de enviar y muestra el error junto al campo.
- Estado mínimo y local; evita estado derivado innecesario.
- Limpia efectos (`useEffect`) cuando corresponda.
- Mensajes de usuario claros y en español.

## Manejo de errores, carga y vacíos

- Carga: indicador visible mientras se espera la respuesta.
- Error: mensaje claro cuando falle la API; no dejar la pantalla en blanco.
- Vacío: mensaje explícito cuando no haya datos.
- Usa `try/catch` en las funciones asíncronas.

## Diseño

- Las instrucciones visuales están en `references/design.md`. Léelo solo cuando la tarea implique UI o estilos, y síguelo fielmente.
- Centraliza colores, tipografías y demás valores globales (espaciados, radios, sombras, etc.) en `src/styles/variables.css`.
- No escribas valores de diseño directamente en componentes o en otros CSS; usa las variables.
