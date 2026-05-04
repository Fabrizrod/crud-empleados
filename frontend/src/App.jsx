import { Routes, Route, Link } from "react-router-dom";
import Departamentos from "./components/Departamentos";
import Empleados from "./components/Empleados";

function App() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 shadow">
        <Link className="navbar-brand fw-bold" to="/">CRUD Empresa</Link>
        <div className="navbar-nav">
          <Link className="nav-item nav-link" to="/departamentos">Departamentos</Link>
          {}
          <Link className="nav-item nav-link" to="/empleados">Empleados</Link> 
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Departamentos />} />
        <Route path="/departamentos" element={<Departamentos />} />
        {}
        <Route path="/empleados" element={<Empleados />} />
      </Routes>
    </div>
  );
}

export default App;