# 01 Bits, Integers, and Floating Point

[简体中文](readme.md) · [Demo](src/demo.js) · [Tests](test/demo.test.js)

**A bit pattern is not its interpretation.** An 8-bit word with unsigned value `u` has two's-complement value `u` if the high bit is clear and `u-256` otherwise. The pattern `11111111` therefore reads as unsigned 255 or signed −1. This fixed-width model wraps modulo 256; it does not specify the effect of signed overflow in C.

- **Endianness** orders bytes of one multi-byte value by address without reversing bits inside any byte. For `0x01020304`, reading addresses from low to high gives `01 02 03 04` in big endian and `04 03 02 01` in little endian.
- **Floating point** stores a sign, exponent, and fraction. For finite normal IEEE 754 binary32 numbers, the exponent bias is 127 and the significand has an implicit leading one. All-zero and all-one exponent fields are special, covering zeros and subnormals, or infinities and NaNs, respectively.
- The demo uses `DataView` to choose byte order and force binary32 encoding. Ordinary JavaScript Number values use binary64; this is a representation experiment, not a timing test.

```sh
node src/demo.js
node --test test/demo.test.js
```

**Try it:** Predict the two interpretations of `-129` stored in eight bits. Then guess whether `float32(0.1)` is equal to the ordinary Number `0.1`. Check both answers and explain why the two kinds of error differ.
