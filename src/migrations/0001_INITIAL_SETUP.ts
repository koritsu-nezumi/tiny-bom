import { Effect } from "effect";
import { SqlClient } from "effect/sql";

const M00001_INITIAL_SETUP = Effect.gen(function* () {
  const sql = yield* SqlClient.SqlClient;
  yield* sql`
    CREATE TABLE "MATERIAL" (
      "id" UUID NOT NULL,
      "type" INT2 NOT NULL,
      "name" TEXT NOT NULL,
      "cost" TEXT NOT NULL,
      "created_at" TIMESTAMPTZ NOT NULL,
      "updated_at" TIMESTAMPTZ,
      CONSTRAINT "MATERIAL_PK" PRIMARY KEY ("id"),
      CONSTRAINT "MATERIAL_UQ01" UNIQUE ("name")
    );
  `;
  yield* sql`
    CREATE TABLE "COMPONENT" (
      "id" UUID NOT NULL,
      "composite_id" UUID NOT NULL,
      "component_id" UUID NOT NULL,
      "amount" TEXT NOT NULL,
      "created_at" TIMESTAMPTZ NOT NULL,
      "updated_at" TIMESTAMPTZ,
      CONSTRAINT "COMPONENT_PK" PRIMARY KEY ("id"),
      CONSTRAINT "COMPONENT_UQ01" UNIQUE ("composite_id", "component_id")
    );
  `;
});

export default M00001_INITIAL_SETUP;
