function validar(...nums) {
  for (const n of nums) {
    if (typeof n !== 'number' || Number.isNaN(n)) {
      throw new TypeError('Os argumentos devem ser números');
    }
  }
}

export function somar(a, b) {
  validar(a, b);
  return a + b;
}

export function subtrair(a, b) {
  validar(a, b);
  return a - b;
}

export function multiplicar(a, b) {
  validar(a, b);
  return a * b;
}

export function dividir(a, b) {
  validar(a, b);
  if (b === 0) {
    throw new RangeError('Divisão por zero');
  }
  return a / b;
}
