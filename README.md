# Pokémon AngularJS + Webpack

Pequeña aplicación de ejemplo que organiza una lista de Pokémon con AngularJS, componentes, ES modules y UI-Router.

## Tecnologías relevantes

- **AngularJS LTS** (`@brickhouse-tech/angular-lts@^1.10.16` bajo el alias `angular`)
- **UI-Router (`@uirouter/angularjs ^1.1.2`)** para enrutamiento por estados
- **JavaScript ES6 / ES Modules** (`import` / `export`) y componentes AngularJS
- **Webpack `^5.113.0`**, **webpack-cli `^7.3.3`** y **webpack-dev-server `^6.3.0`**
- **css-loader `^7.1.5`** y **style-loader `^4.0.0`**
- **Node.js `>=22.15`** y pruebas con `node --test`

## Requisitos

- Node.js 22.15 o posterior
- npm

## Instalación y ejecución

```bash
npm ci
npm start        # Desarrollo en http://localhost:9000
npm run build    # Bundle de producción en bin/app.bundle.js
npm test         # Pruebas automatizadas de compilación
npm run audit    # Auditoría de dependencias
```

El servidor de desarrollo escucha solo en la máquina local. Para publicar, sirve `index.html` y el directorio `bin/` con un servidor web de producción; no despliegues el servidor de desarrollo de Webpack.

## Estructura

```text
app/
  app.module.js                 # Módulo principal
  app.routes.js                 # Estado inicial de la aplicación
  pokemons/
    index.js                    # Módulo de Pokémon
    pokemons.routes.js          # Ruta y carga de datos
    pokemons.service.js         # Consulta de datos Pokémon
    pokemon-list/               # Componente de lista
bin/app.bundle.js               # Bundle generado por Webpack
webpack.config.js               # Compilación y servidor local
```

AngularJS oficial está fuera de soporte. Para mantener el API del proyecto y corregir vulnerabilidades conocidas, `angular` es un alias npm a la bifurcación comunitaria [`@brickhouse-tech/angular-lts`](https://github.com/brickhouse-tech/angular.js). UI-Router usa el paquete vigente `@uirouter/angularjs`. El fork es de terceros y no equivale a soporte oficial de Google.
