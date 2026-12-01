import { base58, hex } from "@scure/base";
import { Schema, SchemaTransformation } from "effect";

export type BinId = typeof BinId.Type;
export const BinId = Schema.Uint8Array.check(
  Schema.isBetweenLength(16, 16),
).pipe(Schema.brand("BinId"));

export type PgBinId = typeof PgBinId.Encoded;
export const PgBinId = Schema.String.check(Schema.isGUID()).pipe(
  Schema.decodeTo(
    BinId,
    SchemaTransformation.transform({
      decode: (text) => hex.decode(text.replace(/-/g, "")),
      encode: (binId) => {
        const binIdHex = hex.encode(binId);
        const a = binIdHex.substring(0, 8);
        const b = binIdHex.substring(8, 12);
        const c = binIdHex.substring(12, 16);
        const d = binIdHex.substring(16, 20);
        const e = binIdHex.substring(20, 32);
        const text = `${a}-${b}-${c}-${d}-${e}`;
        return text;
      },
    }),
  ),
);

export type HumanBinId = typeof HumanBinId.Encoded;
export const HumanBinId = Schema.String.pipe(
  Schema.decodeTo(
    BinId,
    SchemaTransformation.transform({
      decode: (text) => base58.decode(text),
      encode: (binId) => base58.encode(binId),
    }),
  ),
);

export const getRandomBinId = (): BinId =>
  crypto.getRandomValues(new Uint8Array(16)) as any;
