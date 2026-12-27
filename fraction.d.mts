/**
 * Interface representing a fraction with numerator and denominator.
 */
export interface NumeratorDenominator {
    s?: number | bigint;
    n: number | bigint;
    d: number | bigint;
}

/**
 * Type for handling multiple types of input for Fraction operations.
 */
export type FractionInput =
    | Fraction
    | number
    | bigint
    | string
    | [number | bigint | string, number | bigint | string]
    | NumeratorDenominator;

/**
 * Function signature for Fraction operations like add, sub, mul, etc.
 */
export type FractionParam<Result = Fraction> = {
    (numerator: number | bigint, denominator: number | bigint): Result;
    (num: FractionInput): Result;
};

/**
 * Fraction class representing a rational number with numerator and denominator.
 */
interface Fraction {

    s: bigint;
    n: bigint;
    d: bigint;

    abs(): Fraction;
    neg(): Fraction;

    add: FractionParam;
    sub: FractionParam;
    mul: FractionParam;
    div: FractionParam;
    pow: FractionParam<Fraction | null>;
    log: FractionParam<Fraction | null>;
    gcd: FractionParam;
    lcm: FractionParam;

    mod(): Fraction;
    mod(numerator: number | bigint, denominator: number | bigint): Fraction;
    mod(num: FractionInput): Fraction;

    ceil(places?: number): Fraction;
    floor(places?: number): Fraction;
    round(places?: number): Fraction;
    roundTo: FractionParam;

    inverse(): Fraction;
    simplify(eps?: number): Fraction;

    equals: FractionParam<boolean>;
    lt: FractionParam<boolean>;
    lte: FractionParam<boolean>;
    gt: FractionParam<boolean>;
    gte: FractionParam<boolean>;
    compare: FractionParam<number>;
    divisible: FractionParam<boolean>;

    valueOf(): number;
    toString(decimalPlaces?: number): string;
    toLatex(showMixed?: boolean): string;
    toFraction(showMixed?: boolean): string;
    toContinued(): bigint[];
    clone(): Fraction;
}

declare const Fraction: {
    readonly prototype: Fraction;
    new (): Fraction;
    new (num: FractionInput): Fraction;
    new (numerator: number | bigint, denominator: number | bigint): Fraction;
    (): Fraction;
    (num: FractionInput): Fraction;
    (numerator: number | bigint, denominator: number | bigint): Fraction;
};

export { Fraction as default, Fraction };
