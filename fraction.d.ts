interface Fraction {

  s: bigint;
  n: bigint;
  d: bigint;

  abs(): Fraction;
  neg(): Fraction;

  add: Fraction.FractionParam;
  sub: Fraction.FractionParam;
  mul: Fraction.FractionParam;
  div: Fraction.FractionParam;
  pow: Fraction.FractionParam<Fraction | null>;
  log: Fraction.FractionParam<Fraction | null>;
  gcd: Fraction.FractionParam;
  lcm: Fraction.FractionParam;

  mod(): Fraction;
  mod(numerator: number | bigint, denominator: number | bigint): Fraction;
  mod(num: Fraction.FractionInput): Fraction;

  ceil(places?: number): Fraction;
  floor(places?: number): Fraction;
  round(places?: number): Fraction;
  roundTo: Fraction.FractionParam;

  inverse(): Fraction;
  simplify(eps?: number): Fraction;

  equals: Fraction.FractionParam<boolean>;
  lt: Fraction.FractionParam<boolean>;
  lte: Fraction.FractionParam<boolean>;
  gt: Fraction.FractionParam<boolean>;
  gte: Fraction.FractionParam<boolean>;
  compare: Fraction.FractionParam<number>;
  divisible: Fraction.FractionParam<boolean>;

  valueOf(): number;
  toString(decimalPlaces?: number): string;
  toLatex(showMixed?: boolean): string;
  toFraction(showMixed?: boolean): string;
  toContinued(): bigint[];
  clone(): Fraction;

}

declare namespace Fraction {
  interface NumeratorDenominator { s?: number | bigint; n: number | bigint; d: number | bigint; }
  type FractionInput =
    | Fraction
    | number
    | bigint
    | string
    | [number | bigint | string, number | bigint | string]
    | NumeratorDenominator;

  type FractionParam<Result = Fraction> = {
    (numerator: number | bigint, denominator: number | bigint): Result;
    (num: FractionInput): Result;
  };
}

declare const Fraction: {
    readonly prototype: Fraction;
    new (): Fraction;
    new (num: Fraction.FractionInput): Fraction;
    new (numerator: number | bigint, denominator: number | bigint): Fraction;
    (): Fraction;
    (num: Fraction.FractionInput): Fraction;
    (numerator: number | bigint, denominator: number | bigint): Fraction;
    default: typeof Fraction;
    Fraction: typeof Fraction;
};

export = Fraction;
