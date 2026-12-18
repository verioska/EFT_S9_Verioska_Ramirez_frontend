# Lecturas para Todos

Aplicación de consulta para una biblioteca. Permite revisar libros y sus ejemplares disponibles, filtrar por género y consultar los préstamos y lectores. No incluye inicio de sesión ni operaciones de creación, modificación o eliminación.

## Requisitos y ejecución

Se recomienda Node.js 18 o 20 y npm. Desde esta carpeta:

```bash
npm install
npm run dev
```

Abrir la dirección que muestra Vite (normalmente http://127.0.0.1:5173). El comando inicia tanto la interfaz como el servidor simulado en el puerto 3001. Los datos se reinician al reiniciar el servidor y no representan información real.

## Cómo funciona

- `src/App.jsx`: coordina el estado y las consultas de la aplicación.
- `src/componentes/`: componentes reutilizables de la interfaz. `BookCard` y `UserCard` muestran los datos; `Header`, `Hero`, `Overview`, `LibraryContent` y `Footer` organizan la página; `Icon` concentra los iconos.
- `src/api.js`: cliente REST y GraphQL, y formato de fechas.
- `server/data.js`: libros, lectores y préstamos de ejemplo. La disponibilidad se calcula a partir de los préstamos activos.
- `server/app.js`: `GET /api/books?genre=Novela` entrega libros y géneros, con un máximo de 10 libros **por género**. `POST /graphql` resuelve la consulta `users` con los préstamos, fechas y datos del libro mediante un esquema GraphQL real.
- `vite.config.js`: redirige `/api` y `/graphql` al backend durante el desarrollo.

Cada fecha de devolución corresponde a la fecha prevista para un préstamo activo; todos los registros de ejemplo son préstamos activos.

## Pruebas

```bash
npm test               # Jest + React Testing Library y reporte de cobertura
npm run build          # compilación de producción
```

Para medir cobertura con Cypress, en una terminal inicia `npm run dev:coverage` y en otra ejecuta:

```bash
npm run test:e2e       # modo automático
npm run test:e2e:open  # interfaz interactiva
```

Las pruebas E2E recorren el catálogo, el filtro, los detalles de usuarios y préstamos, la navegación y los errores de servicio. Cypress requiere que su aplicación de escritorio y dependencias estén disponibles. El modo `dev:coverage` instrumenta el código del frontend y genera el informe en `coverage-e2e/index.html`. Antes de reorganizar los componentes, la ejecución E2E obtuvo 90,62 % de sentencias. Ejecuta nuevamente Cypress para obtener la cobertura de la estructura actual. Tras la reorganización, las pruebas unitarias obtuvieron 95,83 % de sentencias, 89,61 % de ramas, 91,66 % de funciones y 98,33 % de líneas. Estas cifras corresponden al frontend, no al servidor mock.

## Guion sugerido para Kaltura

1. Presentar el caso y mostrar la estructura del proyecto.
2. Ejecutar `npm run dev`, abrir el catálogo y mostrar el género, los ISBN, las copias disponibles y prestadas, y los lectores.
3. Filtrar por un género y volver a todos; abrir «Usuarios y préstamos» y mostrar las fechas y detalles de cada libro.
4. En las herramientas de desarrollo del navegador, pestaña Red, mostrar `GET /api/books` y `POST /graphql`. Explicar los archivos `server/data.js`, `server/app.js`, `src/api.js` y `src/App.jsx` y `src/componentes/`.
5. Ejecutar `npm test` y `npm run test:e2e` y mostrar los resultados y la cobertura disponible.
6. Capturar la pantalla del catálogo, el filtro y los préstamos para el documento solicitado por la asignatura.

## Entrega

Comprimir el código fuente, incluyendo `package.json` y el archivo de bloqueo cuando esté disponible, y excluyendo `node_modules`, `dist` y reportes generados. Crear el repositorio público y subir el proyecto si corresponde. La pauta menciona además un HTML llamado `nombre_Alumno_SiglaCurso_HTML_Semana1`, aunque esa instrucción parece corresponder a otra semana; confirmar el nombre y formato de entrega con el docente antes de renombrar el punto de entrada `index.html`, ya que Vite lo necesita con ese nombre. La grabación, las capturas, la publicación en GitHub y la entrega en AVA deben realizarse con las cuentas de la alumna.
