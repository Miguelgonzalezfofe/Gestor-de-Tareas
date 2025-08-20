# Gestor de Tareas Web

Aplicación web para gestionar tareas, desarrollada con Node.js, Express, TypeScript y Bootstrap. Permite crear, editar, completar y eliminar tareas, con persistencia en la API y sincronización en localStorage. El frontend es moderno, responsivo y agradable.

## Características
- API RESTful para gestión de tareas
- Frontend responsivo con Bootstrap y Bootstrap Icons
- Animaciones y transiciones suaves
- Sincronización de tareas con localStorage
- Interfaz intuitiva y moderna
- Código limpio y orientado a objetos

## Instalación
1. Clona el repositorio:
   ```
   git clone https://github.com/Miguelgonzalezfofe/ClaseReact.git
   ```
2. Instala las dependencias:
   ```
   npm install
   ```
3. Ejecuta la app:
   ```
   npx ts-node src/app.ts
   ```
4. Abre tu navegador en [http://localhost:5500](http://localhost:5500)

## Estructura del proyecto
```
app-tareas-web/
├── src/
│   ├── app.ts
│   ├── controllers/
│   │   └── tareasController.ts
│   ├── models/
│   │   └── tarea.ts
│   ├── routes/
│   │   └── tareasRoutes.ts
│   └── types/
│       └── index.ts
├── public/
│   ├── index.html
│   └── app.js
├── package.json
├── tsconfig.json
└── README.md
```

## Uso
- Agrega una tarea con el formulario.
- Marca como completada, edita o elimina usando los botones con iconos.
- Las tareas se guardan en la API y también en localStorage para acceso offline.

## Autor
**Miguel Gonzalez**

---
¡Disfruta tu gestor de tareas moderno y fácil de usar!
# App Tareas Web

Este proyecto es una aplicación web para gestionar tareas. Permite realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre tareas.

## Estructura del Proyecto

El proyecto está organizado de la siguiente manera:

```
app-tareas-web
├── src
│   ├── app.ts                     # Punto de entrada de la aplicación
│   ├── controllers
│   │   └── tareasController.ts     # Controlador para manejar las tareas
│   ├── models
│   │   └── tarea.ts                # Modelo que define la estructura de una tarea
│   ├── routes
│   │   └── tareasRoutes.ts         # Rutas relacionadas con las tareas
│   └── types
│       └── index.ts                # Tipos e interfaces para el proyecto
├── package.json                    # Configuración de npm
├── tsconfig.json                   # Configuración de TypeScript
└── README.md                       # Documentación del proyecto
```

## Requisitos

- Node.js y npm instalados en tu máquina.
- TypeScript para la compilación del código.

## Instalación

1. Clona el repositorio:
   ```
   git clone <URL_DEL_REPOSITORIO>
   ```
2. Navega al directorio del proyecto:
   ```
   cd app-tareas-web
   ```
3. Instala las dependencias:
   ```
   npm install
   ```

## Uso

Para iniciar la aplicación, ejecuta el siguiente comando:
```
npm start
```

## Contribuciones

Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o envía un pull request.
