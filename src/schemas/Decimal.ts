import { Schema } from "effect";
import Decimal$ from "decimal.js";

export type Decimal = typeof Decimal.Type;
export const Decimal = Schema.String.check(
  Schema.isPattern(/^\d+(\.\d+)?$/),
  Schema.makeFilter((e) => e.replace(".", "").length <= 24),
).pipe(Schema.brand("Decimal"));

Decimal$.set({ precision: 24 });

export const sumDecimal = (a: Decimal, b: Decimal) =>
  Decimal.make(Decimal$.sum(a, b).toString());

export const subDecimal = (a: Decimal, b: Decimal) =>
  Decimal.make(Decimal$.sub(a, b).toString());

export const mulDecimal = (a: Decimal, b: Decimal) =>
  Decimal.make(Decimal$.mul(a, b).toString());

export const divDecimal = (a: Decimal, b: Decimal) =>
  Decimal.make(Decimal$.div(a, b).toString());

export const powDecimal = (base: Decimal, exponent: Decimal) =>
  Decimal.make(Decimal$.pow(base, exponent).toString());
