import { Clock, Effect, Schema } from "effect";

export type Timestamptz = typeof Timestamptz.Type;
export const Timestamptz = Schema.Date.pipe(Schema.brand("Timestamptz"));

export const getCurrentTimestamptz = Effect.map(
  Clock.currentTimeMillis,
  (millis) => Timestamptz.make(new Date(millis)),
);
