// SICP JS 2.1.1
import { display, pair, head, tail, stringify } from 'sicp';
// function pair(x, y) {
//     return [x, y];
// }

// function head(p) {
//     return p[0];
// }

// function tail(p) {
//     return p[1];
// }
// function display(value) {
//     console.log(value);
//     return value;
// }

// function stringify(value) {
//     return String(value);
// }

function numer(x) {
    return head(x);
}
function denom(x) {
    return tail(x);
}

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

function make_rat(n, d) {
    const g = gcd(n, d);
    return pair(n / g, d / g);
}

function add_rat(x, y) {
    return make_rat(numer(x) * denom(y) + numer(y) * denom(x),
                    denom(x) * denom(y));
}
function sub_rat(x, y) {
    return make_rat(numer(x) * denom(y) - numer(y) * denom(x),
                    denom(x) * denom(y));
}
function mul_rat(x, y) {
    return make_rat(numer(x) * numer(y),
                    denom(x) * denom(y));
}
function div_rat(x, y) {
    return make_rat(numer(x) * denom(y),
                    denom(x) * numer(y));
}
function equal_rat(x, y) {
    return numer(x) * denom(y) === numer(y) * denom(x);
}

const one_third = make_rat(1, 3);
const one_fourth = make_rat(1, 4);

function print_rat(x) {
    return display(stringify(numer(x)) + " / " + stringify(denom(x)));
}

print_rat(add_rat(one_third, one_fourth));