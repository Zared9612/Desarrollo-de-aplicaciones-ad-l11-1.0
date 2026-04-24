const calculator = require('./calculator');

test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test('adds -4 + 8 to equal 4', () => {
  expect(calculator.add(-4, 8)).toBe(4);
});

test('subtract 5 - 4 to equal 1', () => {
  expect(calculator.subtract(5, 4)).toBe(1);
});

test('subtract -5 - -10 to equal 5', () => {
  expect(calculator.subtract(-5, -10)).toBe(5);
});

test('divide dos números correctamente', () => {
  expect(calculator.divide(10, 2)).toBe(5);
});

test('divide entre 0 debe manejar error', () => {
  expect(calculator.divide(10, 0)).toBe('No se puede dividir entre 0');
});

test('divide números negativos', () => {
  expect(calculator.divide(-10, 2)).toBe(-5);
});

test('multiplica dos números correctamente', () => {
  expect(calculator.multiply(3, 4)).toBe(12);
});

test('multiplica por cero', () => {
  expect(calculator.multiply(5, 0)).toBe(0);
});