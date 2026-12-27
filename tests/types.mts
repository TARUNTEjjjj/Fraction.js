import Fraction, { Fraction as Named, type FractionInput } from 'fraction.js';
const signed: FractionInput = { s: -1, n: 2n, d: 3 };
const x: Fraction = Named(signed);
const y: Named = new Fraction(1n, 2);
const remainder: Fraction = x.mod(1, 2n);
const order: number = y.compare(1n, 2n);
const equal: boolean = x.equals(1, 3);
const maybe = y.pow(1, 2);
if (maybe !== null) maybe.toFraction();
// @ts-expect-error irrational logarithms have no fraction result
const required: Fraction = x.log(3);
