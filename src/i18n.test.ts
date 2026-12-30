import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rutaCaso, rutaInicio, textos } from './i18n.ts';

test('rutas por idioma', () => {
  assert.equal(rutaInicio('es'), '/');
  assert.equal(rutaInicio('en'), '/en/');
  assert.equal(rutaCaso('es', 'dra-emma'), '/proyectos/dra-emma/');
  assert.equal(rutaCaso('en', 'dra-emma'), '/en/projects/dra-emma/');
});

test('los dos idiomas tienen los mismos textos', () => {
  assert.deepEqual(Object.keys(textos.es), Object.keys(textos.en));
});
