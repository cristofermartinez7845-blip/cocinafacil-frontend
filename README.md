# CocinaFácil - Frontend

Aplicación web para gestionar y organizar recetas de cocina. Este repositorio contiene la interfaz de usuario, construida con React y Vite. Consume la API REST del backend (Django REST Framework).

**Backend (contraparte):** https://github.com/cristofermartinez7845-blip/cocinafacil-backend

## Equipo

- Cristopher Francisco Martínez Pérez
- Xóchilt Nicole Rivera Guadrón
- Bryan Miguel Polanco Argueta

Asignatura: Herramientas Avanzadas para el Desarrollo de Aplicaciones (102HAD1), UTLA, Ciclo II-2026.

## Problema que resuelve

Muchas personas guardan sus recetas de forma dispersa (cuadernos, notas del celular, capturas). CocinaFácil centraliza las recetas en un solo lugar, organizadas por categoría, con sus ingredientes, tiempo de preparación y porciones.

## Funcionalidades

- Listar las recetas y filtrarlas por categoría.
- Crear una receta con sus ingredientes, cantidades y unidades.
- Ver el detalle de una receta.
- Editar una receta. La edición envía la `version` que se recibió: si otra persona la modificó antes, la API responde 409 y la interfaz muestra un aviso de conflicto.
- Eliminar una receta, con confirmación.
- Estados de carga y de error visibles en todas las peticiones, y mensajes de validación del servidor en los formularios.

## Tecnologías

| Tecnología | Uso |
|---|---|
| React + Vite | Interfaz de usuario |
| JavaScript (ES6+) | Lógica del cliente |
| Git y GitHub | Control de versiones, dos repositorios separados |

No se usan librerías de terceros adicionales.

## Estructura del proyecto

```
src/
├── components/   10 componentes: Navbar, RecetaForm, RecetaCard, RecetaList,
│                 CategoriaFiltro, RecetaDetalle, RecetaEditar,
│                 IngredientesEditor, ConfirmarEliminar y AvisoConflicto
├── hooks/        Custom hook useFetch (datos, cargando, error y recargar)
├── services/     mock.js (datos de prueba) y api.js (mock o API real, y
│                 funciones para crear, editar y eliminar recetas)
├── utils/        formato.js (formatearTiempo) y errores.js
├── App.jsx       Componente principal
└── main.jsx      Punto de entrada
```

## Instalación

Requisitos: Node.js 20 o superior.

```powershell
git clone https://github.com/cristofermartinez7845-blip/cocinafacil-frontend.git
cd cocinafacil-frontend
npm install
copy .env.example .env
npm run dev
```

La aplicación queda disponible en `http://localhost:5173/`.

Otros comandos: `npm run lint` revisa el código y `npm run build` genera la versión de producción.

## Variables de entorno

Se configuran en el archivo `.env` (no se sube a GitHub; el ejemplo está en `.env.example`).

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | Dirección del backend, por defecto `http://localhost:8000` |
| `VITE_USAR_MOCK` | `false` consume la API real (valor por defecto del ejemplo); `true` usa solo datos de prueba |

Después de cambiar el `.env`, hay que reiniciar `npm run dev`.

## Uso con la API real

El archivo `.env.example` viene con `VITE_USAR_MOCK=false`, así que la aplicación consume el backend. Para que funcione:

1. Levantar el backend (ver el README del repositorio del backend).
2. Reiniciar `npm run dev` si se cambió el `.env`.

El modo `VITE_USAR_MOCK=true` sirve solo para ver la interfaz con datos de ejemplo: crear, editar y eliminar requieren el backend.

## Flujo de trabajo en Git

Se usa GitHub Flow:

| Rama | Propósito |
|---|---|
| `main` | Código estable y probado, protegida: solo recibe Pull Requests aprobados |
| `develop` | Integración de las funcionalidades |
| `feature/<nombre>` | Una rama por tarea, creada desde `develop` |
| `hotfix/<nombre>` | Correcciones urgentes |

Todo cambio llega a `develop` mediante un Pull Request revisado por otro integrante del equipo.

### Convención de commits

| Prefijo | Uso | Ejemplo |
|---|---|---|
| `feat:` | Nueva funcionalidad | `feat: agregar filtro por categoria` |
| `fix:` | Corrección de un error | `fix: corregir validacion del formulario` |
| `docs:` | Cambios en la documentación | `docs: actualizar README` |
| `style:` | Formato o diseño, sin cambiar la lógica | `style: ajustar responsive de tarjetas` |
| `refactor:` | Reestructuración sin cambiar el comportamiento | `refactor: simplificar consulta de favoritos` |

## Estado del proyecto

| Hito | Estado |
|---|---|
| Sesión 5: `fetchMock` | Hecho |
| Sesión 7: componentes, formulario controlado y lista con filtro | Hecho |
| Sesión 9: custom hook y utilidad | Hecho |
| Sesión 11: vista conectada a la API, con CORS y variables de entorno | Hecho |
| Sesión 14: crear, ver detalle, editar y eliminar recetas contra la API, con manejo del conflicto de versión (409) | Hecho |

## Cambios de alcance

Funcionalidades de la Definición Técnica que se dejaron fuera (12/12/2026). Razón: se priorizó un CRUD completo, con control de concurrencia y bien explicado, antes que varias funciones a medias.

- Registro e inicio de sesión (JWT) y gestión de perfiles.
- Favoritos y colecciones.
- Búsqueda por palabra clave y por ingredientes disponibles en la interfaz. La API ya admite `?q=` y `?categoria=`, pero la interfaz solo filtra por categoría.
- Despliegue en la nube (es opcional según los lineamientos).