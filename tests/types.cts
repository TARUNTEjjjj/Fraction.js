import Fraction = require('fraction.js');
const signed: Fraction.FractionInput = { s: -1n, n: 1n, d: 2 };
const x: Fraction = Fraction(signed);
const y: Fraction = new Fraction.Fraction(2);
const z: Fraction = Fraction.default(1, 3n);
const smaller: boolean = x.lt(3, 4);
const maybe = y.log(2);
if (maybe !== null) maybe.toString();
// @ts-expect-error irrational powers have no fraction result
const required: Fraction = z.pow(1, 2);
