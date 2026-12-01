import { Navigate, useSearchParams } from "react-router";
import HorizontalPadding from "../components/HorizontalPadding";
import { useAtomValue } from "@effect/atom-react";
import { materialByIdAtom } from "../atoms/materialByIdAtom";
import { Exit, Schema } from "effect";
import { BinId, HumanBinId } from "../schemas/BinId";
import type { MaterialEntry } from "../schemas/MaterialEntry";
import { AsyncResult } from "effect/reactivity";
import { MATERIAL_TYPE } from "../constants/MATERIAL_TYPE";

const Third = ({ material }: { material: MaterialEntry }) => {
  return (
    <div className="card bg-base-200 border border-base-300">
      <div className="card-body">
        <p className="card-title">Detalles del Material</p>
        <table className="table bg-base-100 table-zebra border border-base-300">
          <thead>
            <tr>
              <th colSpan={2} className="text-center">
                {material.name}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Tipo</th>
              <td>
                {material.type === MATERIAL_TYPE.SOURCE
                  ? "Materia Prima"
                  : "Materia Compuesta"}
              </td>
            </tr>
            <tr>
              <th>Costo</th>
              <td>${material.cost}</td>
            </tr>
          </tbody>
        </table>
        <p className="card-title">Componentes (2)</p>
        <table className="table table-sm bg-base-100 table-zebra border border-base-300">
          <thead>
            <tr>
              <th colSpan={2} className="text-center">
                Tortilla 1pz
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Costo Unitario</th>
              <td>$0.62</td>
            </tr>
            <tr>
              <th>Cantidad</th>
              <td>2</td>
            </tr>
            <tr>
              <th>Aporte</th>
              <td>$1.24</td>
            </tr>
          </tbody>
        </table>
        <table className="table table-sm bg-base-100 table-zebra border border-base-300">
          <thead>
            <tr>
              <th colSpan={2} className="text-center">
                <p>Queso Oaxaca 1g</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Costo Unitario</th>
              <td>$0.18</td>
            </tr>
            <tr>
              <th>Cantidad</th>
              <td>2</td>
            </tr>
            <tr>
              <th>Aporte</th>
              <td>$4.5</td>
            </tr>
          </tbody>
        </table>
        <button className="btn btn-primary">Add Component</button>
      </div>
    </div>
  );
};

const Second = ({ id }: { id: BinId }) => {
  const materialResult = useAtomValue(materialByIdAtom(id));
  return AsyncResult.builder(materialResult)
    .onSuccess((material) => {
      return <Third material={material} />;
    })
    .render();
};

export default function Material() {
  const [searchParams] = useSearchParams();
  const idExit = Schema.decodeUnknownExit(HumanBinId)(searchParams.get("id"));
  if (Exit.isFailure(idExit)) {
    return <Navigate to={"/"} />;
  }
  const id = idExit.value;
  return (
    <>
      <HorizontalPadding>
        <Second id={id} />
      </HorizontalPadding>
    </>
  );
}
