export default function AddComponent() {
  return (
    <>
      <form>
        <div className="card bg-base-200 border border-base-300">
          <div className="card-body">
            <p className="card-title">Registrar Componente</p>
            <p>
              Tip: un componente es aquello que usamos para manufacturar un
              compuesto.
            </p>
            <label className="w-full select">
              <span className="label">Compuesto</span>
              <select>
                <option>Tortilla 1pz</option>
              </select>
            </label>
            <label className="w-full select">
              <span className="label">Componente</span>
              <select>
                <option>Tortilla 1kg</option>
              </select>
            </label>
            <label className="w-full input">
              <span className="label">Cantidad</span>
              <input type="text" placeholder="0.0286" />
            </label>
            <button className="btn btn-primary">Guardar</button>
          </div>
        </div>
      </form>
    </>
  );
}
