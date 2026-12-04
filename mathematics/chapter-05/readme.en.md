# 05 Congruence, GCD, and Modular Inverses

[简体中文](./readme.md) · [Topic index](../readme.en.md) · [Primary resource](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)

## Core model

Congruence means that the modulus divides the difference. Extended Euclid yields Bézout coefficients as well as the gcd. When gcd(a,m)=1 the coefficient of a gives a multiplicative inverse modulo m.

## Run the lab

Read the [JavaScript source](./src/demo.js) and [tests](./test/demo.test.js). From this chapter:

```sh
node src/demo.js
node --test test/demo.test.js
```

The example takes BigInt integers and a positive modulus greater than 1; it normalizes representatives into [0,m). It is arithmetic, not a cryptographic implementation.

## Change one assumption

Compare the inverses of 3 and 6 modulo 14. Explain the impossible case using the common divisor rather than enumeration.
