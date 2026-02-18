import React, { useState, useEffect } from "react";

function CrearTarea({ onGuardar, onCancelar, tareaInicial }) {
  const [datosNuevaTarea, setDatosNuevaTarea] = useState({
    titulo: "",
    descripcion: "",
    fechaEntrega: "",
    dificultad: "Fácil",
    columna: "Por hacer",
  });

  useEffect(() => {
    if (tareaInicial) {
      setDatosNuevaTarea(tareaInicial);
    }
  }, [tareaInicial]);

  const handleGuardar = () => {
    if (!datosNuevaTarea.titulo.trim()) return;
    if (!datosNuevaTarea.fechaEntrega.trim()) {
      alert("Debes seleccionar una fecha de entrega");
      return;
    }

    const descripcionFinal = !datosNuevaTarea.descripcion.trim()
      ? "Sin descripción"
      : datosNuevaTarea.descripcion;

    const tarea = {
      ...datosNuevaTarea,
      descripcion: descripcionFinal,
      id: tareaInicial ? tareaInicial.id : Date.now(), 
    };

    onGuardar(tarea);

  
    if (!tareaInicial) {
      setDatosNuevaTarea({
        titulo: "",
        descripcion: "",
        fechaEntrega: "",
        dificultad: "Fácil",
        columna: "Por hacer",
      });
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{tareaInicial ? "Editar tarea" : "Nueva tarea"}</h2>

        <input
          type="text"
          placeholder="Título"
          value={datosNuevaTarea.titulo}
          onChange={(e) =>
            setDatosNuevaTarea({ ...datosNuevaTarea, titulo: e.target.value })
          }
        />

        <textarea
          placeholder="Descripción"
          value={datosNuevaTarea.descripcion}
          onChange={(e) =>
            setDatosNuevaTarea({ ...datosNuevaTarea, descripcion: e.target.value })
          }
        />

        <input
          type="date"
          value={datosNuevaTarea.fechaEntrega}
          onChange={(e) =>
            setDatosNuevaTarea({ ...datosNuevaTarea, fechaEntrega: e.target.value })
          }
          min={new Date().toISOString().split("T")[0]}
          required
        />

        <select
          value={datosNuevaTarea.dificultad}
          onChange={(e) =>
            setDatosNuevaTarea({ ...datosNuevaTarea, dificultad: e.target.value })
          }
        >
          <option>Fácil</option>
          <option>Medio</option>
          <option>Difícil</option>
        </select>

        <select
          value={datosNuevaTarea.columna}
          onChange={(e) =>
            setDatosNuevaTarea({ ...datosNuevaTarea, columna: e.target.value })
          }
        >
          <option>Por hacer</option>
          <option>Pendiente</option>
          <option>Terminada</option>
        </select>

        <div>
          <button onClick={handleGuardar}>
            {tareaInicial ? "Actualizar" : "Guardar"}
          </button>
          <button onClick={onCancelar}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}

export default CrearTarea;