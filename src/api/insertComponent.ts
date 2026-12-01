import { Effect, Option, Schema } from "effect";
import type { ComponentInsert } from "../schemas/ComponentInsert";
import { SqlClient } from "effect/sql";
import { getRandomBinId, PgBinId } from "../schemas/BinId";
import { getCurrentTimestamptz } from "../schemas/Timestamptz";
import { findMaterialById } from "./findMaterialById";
import { mulDecimal, sumDecimal } from "../schemas/Decimal";
import { ComponentEntry, PgComponentEntry } from "../schemas/ComponentEntry";
import { ComponentView } from "../schemas/ComponentView";

export const insertComponent = Effect.fn(function* ({
  compositeId,
  componentId,
  amount,
}: ComponentInsert) {
  const sql = yield* SqlClient.SqlClient;
  const id = getRandomBinId();
  const createdAt = yield* getCurrentTimestamptz;
  const updatedAt = Option.none();
  const compositeMaterial = yield* findMaterialById(compositeId);
  const componentMaterial = yield* findMaterialById(componentId);
  const input = mulDecimal(amount, componentMaterial.cost);
  const newCompositeCost = sumDecimal(compositeMaterial.cost, input);
  const componentEntry = ComponentEntry.make({
    id,
    compositeId,
    componentId,
    amount,
    createdAt,
    updatedAt,
  });
  const pgComponentEntry = Schema.encodeSync(PgComponentEntry)(componentEntry);
  const pgCompositeId = Schema.encodeSync(PgBinId)(compositeId);

  yield* sql.withTransaction(
    Effect.gen(function* () {
      const componentInsertResult = yield* sql`
        INSERT INTO "COMPONENT" ${sql.insert(pgComponentEntry)};
      `.pipe(Effect.result);
      if (componentInsertResult._tag === "Failure") {
        return yield* Effect.die(componentInsertResult.failure);
      }
      yield* sql`
        UPDATE "MATERIAL"
        SET "cost" = ${newCompositeCost}
        WHERE "id" = ${pgCompositeId};
      `.pipe(Effect.orDie);
    }),
  );
  const componentView = ComponentView.make({
    id,
    compositeId,
    componentId,
    type: componentMaterial.type,
    name: componentMaterial.name,
    unitaryCost: componentMaterial.cost,
    amount,
    input,
    createdAt,
    updatedAt,
  });
  return componentView;
});
