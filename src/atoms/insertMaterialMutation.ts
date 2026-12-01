import { ATOM_RUNTIME } from "../constants/ATOM_RUTIME";
import { insertMaterial } from "../api/insertMaterial";

export const insertMaterialMutation = ATOM_RUNTIME.fn(insertMaterial, {
  reactivityKeys: ["material"],
});
