# 01 · Relational Operators

[中文](./readme.md) · [Demo](./src/demo.js) · [Tests](./test/demo.test.js)

SQL describes the data you want; the executor turns that description into operations on rows. To find the total paid order amount per region, the demo selects paid orders, projects the fields needed for the join and sum, joins against customers by ID, and then groups by region and sums amounts.

A hash join builds buckets from rows on one side and probes them with each row from the other side. Two rows on the left and three on the right with the same non-null key yield six matches. Projection retains duplicates; removing them requires a separate operation such as SQL's `DISTINCT`. The inner join drops orders with no matching customer, and null keys do not match under SQL equality.

**Run:** From this chapter's directory, run `node src/demo.js` and `node --test test/demo.test.js`.

**Model limits:** Both inputs fit in memory. The demo omits general SQL expressions, three-valued logic, outer joins, and spilling. A hash table helps find matches but cannot avoid generating a large result.

**Question:** What should you start from if the result must include regions with no paid orders, displaying a zero for them? Where should you filter by order status? Give an example where filtering after an outer join would drop a region that should remain.

[Further study: CMU Intro to Database Systems](https://15445.courses.cs.cmu.edu/fall2025/)
