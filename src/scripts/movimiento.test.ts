import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  acotar,
  avance,
  cuentaComoSismo,
  escalaTilde,
  estacionesConSenal,
  llegadas,
  sacudida,
  seguir,
} from './movimiento.ts';

test('acotar limita a 0 y 1', () => {
  assert.equal(acotar(-1), 0);
  assert.equal(acotar(0.4), 0.4);
  assert.equal(acotar(2), 1);
});

test('avance va de 0 a 1 en su tramo y no divide entre cero', () => {
  assert.equal(avance(100, 100, 500), 0);
  assert.equal(avance(350, 100, 500), 0.5);
  assert.equal(avance(900, 100, 500), 1);
  assert.equal(avance(99, 100, 0), 0);
  assert.equal(avance(100, 100, 0), 1);
});

test('seguir se acerca a la meta y termina en ella', () => {
  assert.equal(seguir(99.8, 100, 16), 100);
  const paso = seguir(0, 100, 16);
  assert.ok(paso > 0 && paso < 100);
});

test('la tilde crece de su tamaño normal al máximo', () => {
  assert.equal(escalaTilde(0, 50), 1);
  assert.equal(escalaTilde(1, 50), 50);
});

test('un sismo cuenta solo si lo registra más de la mitad', () => {
  assert.equal(estacionesConSenal([0.1, 0.2, 0.3], 0.25), 2);
  assert.equal(estacionesConSenal(llegadas, 1), llegadas.length);
  assert.equal(cuentaComoSismo(4, 8), false);
  assert.equal(cuentaComoSismo(5, 8), true);
});

test('la sacudida empieza con la señal y se apaga', () => {
  assert.equal(sacudida(-0.1), 0);
  assert.notEqual(sacudida(0.02), 0);
  assert.ok(Math.abs(sacudida(2)) < 0.001);
});
