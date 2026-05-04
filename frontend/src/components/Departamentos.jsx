import { useState, useEffect } from "react";
import axios from "axios";

const Departamentos = () => {
  const [departamentos, setDepartamentos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  
  // Nuevos estados para la edición
  const [editando, setEditando] = useState(false);
  const [idEditando, setIdEditando] = useState(null);

  const obtenerDepartamentos = async () => {
    try {
      const respuesta = await axios.get("http://localhost:8080/api/departamentos");
      setDepartamentos(respuesta.data);
    } catch (error) {
      console.error("Error al obtener departamentos", error);
    }
  };

  useEffect(() => {
    obtenerDepartamentos();
  }, []);

  const guardarDepartamento = async (e) => {
    e.preventDefault();
    try {
      if (editando) {
        // Petición PUT para Editar
        await axios.put(`http://localhost:8080/api/departamentos/${idEditando}`, {
          nombre, ubicacion
        });
        alert("¡Departamento actualizado!");
      } else {
        // Petición POST para Crear
        await axios.post("http://localhost:8080/api/departamentos", {
          nombre, ubicacion
        });
        alert("¡Departamento creado!");
      }
      
      // Limpiamos el formulario y los estados
      setNombre("");
      setUbicacion("");
      setEditando(false);
      setIdEditando(null);
      obtenerDepartamentos();
    } catch (error) {
      console.error("Error al guardar", error);
      alert("Hubo un error al guardar");
    }
  };

  // Función para cargar los datos en el formulario cuando se presiona "Editar"
  const editarDepartamento = (dep) => {
    setNombre(dep.nombre);
    setUbicacion(dep.ubicacion);
    setEditando(true);
    setIdEditando(dep.id_departamento);
  };

  // Función para eliminar
  const eliminarDepartamento = async (id) => {
    if (window.confirm("¿Seguro que quieres eliminar este departamento, bro?")) {
      try {
        await axios.delete(`http://localhost:8080/api/departamentos/${id}`);
        obtenerDepartamentos();
        alert("Departamento eliminado");
      } catch (error) {
        console.error("Error al eliminar", error);
        alert("Error al eliminar el departamento");
      }
    }
  };

  // Función para cancelar la edición
  const cancelarEdicion = () => {
    setNombre("");
    setUbicacion("");
    setEditando(false);
    setIdEditando(null);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Gestión de Departamentos</h2>
      
      <div className="card p-4 mb-4 shadow">
        <h4>{editando ? "Editar Departamento" : "Registrar Nuevo Departamento"}</h4>
        <form onSubmit={guardarDepartamento}>
          <div className="row">
            <div className="col-md-4">
              <input type="text" className="form-control" placeholder="Nombre" 
                     value={nombre} onChange={(e) => setNombre(e.target.value)} required />
            </div>
            <div className="col-md-4">
              <input type="text" className="form-control" placeholder="Ubicación" 
                     value={ubicacion} onChange={(e) => setUbicacion(e.target.value)} required />
            </div>
            <div className="col-md-4 d-flex gap-2">
              <button type="submit" className={`btn w-100 ${editando ? 'btn-success' : 'btn-primary'}`}>
                {editando ? "Actualizar" : "Guardar"}
              </button>
              {editando && (
                <button type="button" className="btn btn-secondary w-100" onClick={cancelarEdicion}>
                  Cancelar
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      <div className="card p-4 shadow">
        <h4>Lista de Departamentos</h4>
        <table className="table table-striped mt-3 text-center align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Ubicación</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {departamentos.map((dep) => (
              <tr key={dep.id_departamento}>
                <td>{dep.id_departamento}</td>
                <td>{dep.nombre}</td>
                <td>{dep.ubicacion}</td>
                <td>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => editarDepartamento(dep)}>Editar</button>
                  <button className="btn btn-danger btn-sm" onClick={() => eliminarDepartamento(dep.id_departamento)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Departamentos;