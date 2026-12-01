import { ATOM_RUNTIME } from "../constants/ATOM_RUTIME";
import { insertComponent } from "../api/insertComponent";

export const insertComponentMutation = ATOM_RUNTIME.fn(insertComponent, {
  reactivityKeys: ["material", "component"],
});
