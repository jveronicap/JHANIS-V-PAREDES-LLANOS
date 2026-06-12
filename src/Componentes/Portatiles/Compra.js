import React from "react";

export const Formulario = () => {
  return (
    <div className="container mt-5">
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-header bg-primary text-white text-center py-3 rounded-top-4">
          <h3 className="mb-0">Formulario de Contacto</h3>
        </div>
        <div className="card-body p-4">
          <form>
            {/* */}
            <div className="mb-3">
              <label htmlFor="nombreCompleto" className="form-label">
                Nombre Completo
              </label>
              <input
                type="text"
                className="form-control"
                id="nombreCompleto"
                placeholder="Ingresa tu nombre completo"
                required
              />
            </div>

            {/* */}
            <div className="mb-3">
              <label htmlFor="edad" className="form-label">
                Producto
              </label>
              <input
                type="text"
                className="form-control"
                id="edad"
                placeholder="Ingresa Producto"
                required
              />
            </div>

            {/* */}
            <div className="mb-3">
              <label htmlFor="direccion" className="form-label">
                Precio
              </label>
              <input
                type="number"
                className="form-control"
                id="direccion"
                placeholder="ingrrese el Precio"
              />
            </div>

            {/* */}

            <div className="mb-3">
              <label htmlFor="fechaCompra" className="form-label">
                Fecha de Compra
              </label>
              <input
                type="date"
                className="form-control"
                id="fechaCompra"
                required
              />
            </div>

            {/* */}
            <div className="mb-3">
              <label htmlFor="ciudad" className="form-label">
                Ciudad
              </label>
              <select id="ciudad" className="form-select" required>
                <option selected disabled>
                  Selecciona tu ciudad
                </option>
                <option>La Paz</option>
                <option>Cochabamba</option>
                <option>Santa Cruz</option>
                <option>Oruro</option>
                <option>Potosí</option>
                <option>Sucre</option>
                <option>Tarija</option>
                <option>Beni</option>
                <option>Pando</option>
              </select>
            </div>

            {/* */}
            <div className="mb-3">
              <label htmlFor="observaciones" className="form-label">
                Observaciones
              </label>
              <textarea
                className="form-control"
                id="observaciones"
                rows="4"
                placeholder="Escribe tus observaciones o comentarios"
              ></textarea>
            </div>

            {/* */}
            <div className="text-center">
              <a href="/Venta" data-mdb-ripple-init class="btn btn-primary">
                Enviar
              </a>
              <button type="reset" className="btn btn-secondary px-4">
                Limpiar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
