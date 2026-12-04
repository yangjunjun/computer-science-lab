"use strict";

// Integer cycles; single-issue, in-order, five stages, no branch/control hazards.
function schedule(instructions, { forwarding = true } = {}) {
    let nextIssue = 1;
    const writers = new Map();
    const rows = [];
    for (const { name, kind, dest, reads = [] } of instructions) {
        if (kind !== "alu" && kind !== "load") throw new Error(`Unsupported kind: ${kind}`);
        let issue = nextIssue;
        for (const register of reads) {
            const writer = writers.get(register);
            if (!writer) continue;
            if (forwarding) {
                // Consumer EX starts one cycle after the producer's result is available.
                issue = Math.max(issue, writer.issue + (writer.kind === "load" ? 3 : 2) + 1 - 2);
            } else {
                // WB writes before same-cycle ID reads.
                issue = Math.max(issue, writer.issue + 4 - 1);
            }
        }
        rows.push({ name, stalls: issue - nextIssue, IF: issue, ID: issue + 1, EX: issue + 2, MEM: issue + 3, WB: issue + 4 });
        if (dest !== undefined) writers.set(dest, { issue, kind });
        nextIssue = issue + 1;
    }
    return { rows, cycles: rows.at(-1)?.WB ?? 0, stalls: rows.reduce((total, row) => total + row.stalls, 0) };
}

const program = [
    { name: "load r1", kind: "load", dest: "r1" },
    { name: "add r2, r1", kind: "alu", dest: "r2", reads: ["r1"] },
    { name: "add r3, r2", kind: "alu", dest: "r3", reads: ["r2"] },
];
if (require.main === module) {
    for (const forwarding of [true, false]) {
        const result = schedule(program, { forwarding });
        console.log({ forwarding, cycles: result.cycles, stalls: result.stalls });
        console.table(result.rows);
    }
}
module.exports = { schedule, program };
