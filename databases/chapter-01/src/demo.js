"use strict";

function select(rows, predicate) {
    return rows.filter(predicate);
}

function project(rows, columns) {
    return rows.map(row => Object.fromEntries(columns.map(name => [name, row[name]])));
}

// SQL inner equijoin: null keys do not match and duplicates multiply.
function hashJoin(left, right, leftKey, rightKey) {
    const buckets = new Map();
    for (const row of right) {
        const key = rightKey(row);
        if (key == null) continue;
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key).push(row);
    }
    const matches = [];
    for (const row of left) {
        const key = leftKey(row);
        if (key == null) continue;
        for (const match of buckets.get(key) ?? []) matches.push({ left: row, right: match });
    }
    return matches;
}

function sumBy(rows, keyOf, amountOf) {
    const sums = new Map();
    for (const row of rows) {
        const key = keyOf(row);
        sums.set(key, (sums.get(key) ?? 0) + amountOf(row));
    }
    return sums;
}

function totalsByRegion(customers, orders) {
    const paid = select(orders, row => row.status === "paid");
    const inputs = project(paid, ["customerId", "amount"]);
    const joined = hashJoin(customers, inputs, row => row.id, row => row.customerId);
    return sumBy(joined, row => row.left.region, row => row.right.amount);
}

module.exports = { select, project, hashJoin, sumBy, totalsByRegion };

if (require.main === module) {
    const customers = [{ id: 1, region: "east" }, { id: 2, region: "west" }];
    const orders = [
        { customerId: 1, status: "paid", amount: 30 },
        { customerId: 1, status: "draft", amount: 100 },
        { customerId: 2, status: "paid", amount: 80 },
        { customerId: 3, status: "paid", amount: 90 },
    ];
    console.log([...totalsByRegion(customers, orders)]); // [ [ 'east', 30 ], [ 'west', 80 ] ]
}
