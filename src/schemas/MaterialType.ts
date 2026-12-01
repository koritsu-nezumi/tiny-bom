import { Schema } from "effect";
import { MATERIAL_TYPE } from "../constants/MATERIAL_TYPE";

export type MaterialType = typeof MaterialType.Type;
export const MaterialType = Schema.Enum(MATERIAL_TYPE);
