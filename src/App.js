import { useState } from "react";
import "./App.css";
import CrearTarea from "./components/crearTarea";

function App() {
  const [listaDeTareas, actualizarListaDeTareas] = useState([]);
  const [formularioVisible, mostrarFormularioVisible] = useState(false);
  const [tareaEnDetalle, mostrarTareaEnDetalle] = useState(null);
  const [tareaEditando, setTareaEditando] = useState(null);

  const guardarTarea = (tarea) => {
    if (tareaEditando) {
      actualizarListaDeTareas(
        listaDeTareas.map((t) => (t.id === tarea.id ? tarea : t))
      );
      setTareaEditando(null);
    } else {
      actualizarListaDeTareas([...listaDeTareas, tarea]);
    }
    mostrarFormularioVisible(false);
  };

  function eliminarTarea(id) {
    actualizarListaDeTareas(listaDeTareas.filter((tarea) => tarea.id !== id));
    mostrarTareaEnDetalle(null); 
  }

  // funciones drag/drop
  function iniciarArrastre(evento, idTarea) {
    evento.dataTransfer.setData("tareaId", idTarea);
  }

  function soltarTarea(evento, nombreColumna) {
    evento.preventDefault();
    const idTarea = evento.dataTransfer.getData("tareaId");

    actualizarListaDeTareas(
      listaDeTareas.map((tarea) =>
        tarea.id.toString() === idTarea
          ? { ...tarea, columna: nombreColumna }
          : tarea
      )
    );
  }

  function permitirSoltar(evento) {
    evento.preventDefault();
  }

  return (
    <div className="App">
      <h1>To do task</h1>

      <button
        onClick={() => {
          setTareaEditando(null);
          mostrarFormularioVisible(true);
        }}
      >
        Agregar tarea
      </button>

      {formularioVisible && (
        <CrearTarea
          onGuardar={guardarTarea}
          onCancelar={() => {
            mostrarFormularioVisible(false);
            setTareaEditando(null);
          }}
          tareaInicial={tareaEditando}
        />
      )}

      <div className="columns">
        {["Por hacer", "Pendiente", "Terminada"].map((nombreColumna) => (
          <div
            key={nombreColumna}
            className="column"
            onDrop={(evento) => soltarTarea(evento, nombreColumna)}
            onDragOver={permitirSoltar}
          >
            <h2>{nombreColumna}</h2>
            {listaDeTareas
              .filter((tarea) => tarea.columna === nombreColumna)
              .map((tarea) => (
                <div
                  key={tarea.id}
                  draggable
                  onDragStart={(evento) => iniciarArrastre(evento, tarea.id)}
                  className={`task ${tarea.columna}`}
                  onClick={() => mostrarTareaEnDetalle(tarea)}
                >
                  <strong>{tarea.titulo}</strong>
                  <p>{tarea.descripcion.slice(0, 30)}...</p>
                </div>
              ))}
          </div>
        ))}
      </div>

      {tareaEnDetalle && (
        <div className="modal">
          <div className="modal-content">
            <h2>{tareaEnDetalle.titulo}</h2>
            <p>{tareaEnDetalle.descripcion}</p>
            <p>Fecha de entrega: {tareaEnDetalle.fechaEntrega}</p>
            <p>Dificultad: {tareaEnDetalle.dificultad}</p>
            <p>Estatus: {tareaEnDetalle.columna}</p>
            
            <button onClick={() => mostrarTareaEnDetalle(null)}>Cerrar</button>
            <button
              onClick={() => {
                setTareaEditando(tareaEnDetalle);
                mostrarFormularioVisible(true);
                mostrarTareaEnDetalle(null);
              }}
            >
              Editar
            </button>
            <button
              onClick={() => eliminarTarea(tareaEnDetalle.id)}
              style={{ backgroundColor: "red", color: "white" }}
            >
              Eliminar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;