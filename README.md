# Lecturas para Todos – Sistema Web de Biblioteca

Aplicación web desarrollada en **React 18** y **Tailwind CSS** para la consulta directa del catálogo de libros y del estado de préstamos vigentes de la biblioteca **“Lecturas para Todos”**, sin necesidad de inicio de sesión.

---

## Características Principales

* **Acceso directo sin login:** ingreso inmediato al catálogo general y a la gestión de consultas.
* **Catálogo de Libros (REST):** consulta título, autor, ISBN, género, copias totales, copias disponibles, copias prestadas y usuarios que actualmente tienen ejemplares en préstamo.
* **Filtrado por género:** visualización dinámica por categoría mostrando un **máximo de 10 libros por género**.
* **Préstamos por Usuario (GraphQL):** listado agrupado por lector con título, autor, ISBN, fecha de préstamo y fecha de devolución.
* **Datos simulados (MSW):** mocking de endpoints REST (`/api/books`) y GraphQL (`/graphql`) mediante Mock Service Worker (`msw@1.3.2`).
* **Calidad y Testing:** análisis estático con ESLint, pruebas unitarias con Jest + React Testing Library (>80 % de cobertura) y pruebas End-to-End con Cypress.

---

## Tecnologías Utilizadas

* **Frontend:** React 18, Tailwind CSS
* **Mocking de APIs:** Mock Service Worker (`msw@1.3.2`) — REST & GraphQL
* **Calidad de Código:** ESLint (`eslint-plugin-react`, `eslint-plugin-jest`, `eslint-plugin-testing-library`)
* **Pruebas Unitarias:** Jest + React Testing Library
* **Pruebas E2E:** Cypress

---

## Estructura del Proyecto

```text
├── cypress/
│   ├── e2e/
│   │   └── fitness-tracker.cy.js   # Pruebas End-to-End de flujo completo
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── public/
│   ├── index.html
│   └── mockServiceWorker.js        # Worker de MSW v1.3.2
├── src/
│   ├── components/
│   │   ├── BookCatalog.js          # Catálogo REST con filtro por género (máx. 10)
│   │   ├── BookCatalog.test.js     # Pruebas unitarias de BookCatalog
│   │   ├── UserLoans.js            # Vista GraphQL de préstamos por usuario
│   │   └── UserLoans.test.js       # Pruebas unitarias de UserLoans
│   ├── mocks/
│   │   ├── browser.js              # Configuración MSW en navegador
│   │   ├── handlers.js             # Handlers REST y GraphQL
│   │   └── server.js               # Configuración MSW para Jest
│   ├── App.js                      # Componente principal y navegación
│   ├── App.test.js                 # Pruebas unitarias de App
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   └── setupTests.js
├── .eslintrc.json
├── .gitignore
├── cypress.config.js
├── package.json
├── tailwind.config.js
└── README.md