import angular from 'angular'
import uirouter from '@uirouter/angularjs'

import routes from './app.routes'
import pokemons from './pokemons'

angular.module('pokemonPoc', [uirouter, pokemons])
  .config(routes)
