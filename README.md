# calculadora-basica-james

Calculadora simples em JavaScript (Node.js, sem dependências).

```js
import { somar, subtrair, multiplicar, dividir } from "./calculadora.js";

somar(2, 3);       // 5
dividir(10, 4);    // 2.5
dividir(1, 0);     // RangeError: Divisão por zero
```

Entradas que não são números geram `TypeError`.

## Testes

```
npm test
```
