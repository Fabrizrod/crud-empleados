import { useState, useEffect } from "react";
import axios from "axios";

const Empleados = () => {
  const [empleados, setEmpleados] = useState([]);
  const [departamentos, setDepartamentos] = useState([]);
  
  const [nombre, setNombre] = useState("");
  const [cargo, setCargo] = useState("");
  const [idDepartamento, setIdDepartamento] = useState("");
  const [foto, setFoto] = useState(null);

  // Estados de edición
  const [editando, setEditando] = useState(false);
  const [idEditando, setIdEditando] = useState(null);

  useEffect(() => {
    obtenerDatos();
  }, []);

  const obtenerDatos = async () => {
    try {
      const resEmp = await axios.get("http://localhost:8080/api/empleados");
      setEmpleados(resEmp.data);
      const resDep = await axios.get("http://localhost:8080/api/departamentos");
      setDepartamentos(resDep.data);
    } catch (error) {
      console.error("Error al obtener los datos", error);
    }
  };

  const guardarEmpleado = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("nombre", nombre);
    formData.append("cargo", cargo);
    formData.append("id_departamento", idDepartamento);
    if (foto) {
      formData.append("foto", foto);
    }

    try {
      if (editando) {
        await axios.put(`http://localhost:8080/api/empleados/${idEditando}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("¡Empleado actualizado!");
      } else {
        await axios.post("http://localhost:8080/api/empleados", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("¡Empleado registrado!");
      }
      
      cancelarEdicion();
      obtenerDatos();
    } catch (error) {
      console.error("Error al guardar", error);
      alert("Hubo un error al guardar el empleado");
    }
  };

  const editarEmpleado = (emp) => {
    setNombre(emp.nombre);
    setCargo(emp.cargo);
    setIdDepartamento(emp.id_departamento);
    setEditando(true);
    setIdEditando(emp.id_empleado);
    setFoto(null);
    document.getElementById("inputFile").value = ""; 
  };

  const eliminarEmpleado = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar a este empleado?")) {
      try {
        await axios.delete(`http://localhost:8080/api/empleados/${id}`);
        obtenerDatos();
        alert("Empleado eliminado");
      } catch (error) {
        console.error("Error al eliminar", error);
      }
    }
  };

  const cancelarEdicion = () => {
    setNombre("");
    setCargo("");
    setIdDepartamento("");
    setFoto(null);
    setEditando(false);
    setIdEditando(null);
    document.getElementById("inputFile").value = ""; 
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Gestión de Empleados</h2>
      
      <div className="card p-4 mb-4 shadow">
        <h4>{editando ? "Editar Empleado" : "Registrar Nuevo Empleado"}</h4>
        <form onSubmit={guardarEmpleado}>
          <div className="row g-3">
            <div className="col-md-4">
              <input type="text" className="form-control" placeholder="Nombre completo" 
                     value={nombre} onChange={(e) => setNombre(e.target.value)} required />
            </div>
            <div className="col-md-4">
              <input type="text" className="form-control" placeholder="Cargo" 
                     value={cargo} onChange={(e) => setCargo(e.target.value)} required />
            </div>
            <div className="col-md-4">
              <select className="form-select" value={idDepartamento} 
                      onChange={(e) => setIdDepartamento(e.target.value)} required>
                <option value="">Selecciona un Departamento...</option>
                {departamentos.map(dep => (
                  <option key={dep.id_departamento} value={dep.id_departamento}>
                    {dep.nombre}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-8">
              <input type="file" id="inputFile" className="form-control" accept="image/*"
                     onChange={(e) => setFoto(e.target.files[0])} required={!editando} />
              {editando && <small className="text-muted">Deja esto vacío si no quieres cambiar la foto actual.</small>}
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
        <h4>Lista de Empleados</h4>
        <table className="table table-hover mt-3 align-middle text-center">
          <thead className="table-dark">
            <tr>
              <th>Foto</th>
              <th>Nombre</th>
              <th>Cargo</th>
              <th>Departamento</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {empleados.map((emp) => (
              <tr key={emp.id_empleado}>
                <td>
                  {emp.foto ? (
                    <img src={`http://localhost:8080/uploads/${emp.foto}`} alt="Perfil" 
                         style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "50%" }} />
                  ) : (
                    <span className="badge bg-secondary">Sin foto</span>
                  )}
                </td>
                <td className="fw-bold">{emp.nombre}</td>
                <td>{emp.cargo}</td>
                <td>{emp.nombre_departamento}</td>
                <td>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => editarEmpleado(emp)}>Editar</button>
                  <button className="btn btn-danger btn-sm" onClick={() => eliminarEmpleado(emp.id_empleado)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Empleados;