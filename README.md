# api-jsonplaceholder

Aplicación web que consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/) para consultar usuarios y gestionar publicaciones (crear, editar y eliminar).

**Demo en producción:** https://api-json-placeholder-ten.vercel.app/

## Funcionalidades

- Página de inicio con información general de la aplicación.
- Listado de usuarios y detalle de cada usuario con sus publicaciones.
- Listado de publicaciones.
- Formularios para crear y editar publicaciones, con validación de campos obligatorios.
- Eliminación de publicaciones con confirmación.
- Mensajes claros al crear, editar o eliminar, cuando no hay datos y cuando la API falla.
- Indicador de carga en todas las consultas.

> JSONPlaceholder simula las operaciones POST, PUT y DELETE: responde correctamente, pero no guarda los cambios en el servidor.

## Tecnologías

- React + Vite (JavaScript)
- React Router DOM
- Axios
- CSS con variables (sin librerías de UI)

## Requisitos

- Node.js 20.19 o superior (o 22.12 o superior)
- [pnpm](https://pnpm.io/)

## Instalación y ejecución

```bash
pnpm install
pnpm dev
```

Otros comandos:

```bash
pnpm build     # genera la versión de producción en dist/
pnpm preview   # sirve localmente la versión de producción
pnpm lint      # revisa el código con ESLint
```

## Estructura del proyecto

```
src/
├── api/          Configuración de Axios y funciones de cada endpoint
├── components/   Componentes reutilizables (layout, tarjetas, formulario, estados)
├── hooks/        Hooks personalizados
├── pages/        Páginas de la aplicación
├── styles/       Estilos globales y variables CSS
├── App.jsx       Definición de rutas
└── main.jsx      Punto de entrada
```

## Rutas

| Ruta               | Descripción                    |
| ------------------ | ------------------------------ |
| `/`                | Inicio                         |
| `/users`           | Listado de usuarios            |
| `/users/:id`       | Detalle de usuario             |
| `/posts`           | Listado de publicaciones       |
| `/posts/new`       | Crear publicación              |
| `/posts/:id/edit`  | Editar publicación             |

## Despliegue

El proyecto está desplegado en [Vercel](https://vercel.com/). El archivo `vercel.json` redirige todas las rutas a `index.html` para que React Router funcione al recargar la página o abrir un enlace directo.
