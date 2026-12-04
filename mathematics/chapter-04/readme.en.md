# 04 Conditional Probability and Bayes’ Rule

[简体中文](./readme.md) · [Topic index](../readme.en.md) · [Primary resource](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)

## Core model

Conditional probability renormalizes a restricted sample space. P(positive | condition) and P(condition | positive) have different denominators. With a low base rate, false positives can outnumber true positives even at high sensitivity.

## Run the lab

Read the [JavaScript source](./src/demo.js) and [tests](./test/demo.test.js). From this chapter:

```sh
node src/demo.js
node --test test/demo.test.js
```

The lab uses a two-by-two count table. It neither assumes independence nor estimates real-world parameters. The conditional is undefined when the observed event has zero count.

## Change one assumption

Lower prevalence at fixed population size while preserving each group’s positive rate. Which way does the posterior move? This is mathematics, not a medical predictor.
