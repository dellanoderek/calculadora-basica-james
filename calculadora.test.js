import { test } from 'node:test';
import assert from 'node:assert/strict';
import { somar, subtrair, multiplicar, dividir } from './calculadora.js';

test('somar', () => {
  assert.equal(somar(2, 3), 5);
  assert.equal(somar(-1, 1), 0);
  assert.equal(somar(0.5, 0.25), 0.75);
});

test('subtrair', () => {
  assert.equal(subtrair(5, 3), 2);
  assert.equal(subtrair(3, 5), -2);
  assert.equal(subtrair(0, 0), 0);
});

test('multiplicar', () => {
  assert.equal(multiplicar(4, 3), 12);
  assert.equal(multiplicar(-2, 3), -6);
  assert.equal(multiplicar(7, 0), 0);
});

test('dividir', () => {
  assert.equal(dividir(10, 2), 5);
  assert.equal(dividir(7, 2), 3.5);
  assert.equal(dividir(-9, 3), -3);
});

test('dividir por zero lança RangeError', () => {
  assert.throws(() => dividir(1, 0), RangeError);
});

test('argumentos não numéricos lançam TypeError', () => {
  assert.throws(() => somar('1', 2), TypeError);
  assert.throws(() => subtrair(1, undefined), TypeError);
  assert.throws(() => multiplicar(NaN, 2), TypeError);
  assert.throws(() => dividir(null, 2), TypeError);
});
