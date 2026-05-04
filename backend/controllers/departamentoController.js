const pool = require('../config/db');

const getDepartamentos = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM departamentos');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener departamentos", error: error.message });
    }
};

const createDepartamento = async (req, res) => {
    const { nombre, ubicacion } = req.body;
    try {
        const [result] = await pool.query('INSERT INTO departamentos (nombre, ubicacion) VALUES (?, ?)', [nombre, ubicacion]);
        res.status(201).json({ 
            message: "¡Departamento creado con éxito!",
            id_departamento: result.insertId, 
            nombre, 
            ubicacion 
        });
    } catch (error) {
        res.status(500).json({ message: "Error al crear departamento", error: error.message });
    }
};

// 3. Editar un departamento (PUT)
const updateDepartamento = async (req, res) => {
    const { id } = req.params;
    const { nombre, ubicacion } = req.body;
    try {
        await pool.query('UPDATE departamentos SET nombre = ?, ubicacion = ? WHERE id_departamento = ?', [nombre, ubicacion, id]);
        res.json({ message: "¡Departamento actualizado!" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar", error: error.message });
    }
};

// 4. Eliminar un departamento (DELETE)
const deleteDepartamento = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM departamentos WHERE id_departamento = ?', [id]);
        res.json({ message: "¡Departamento eliminado!" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar", error: error.message });
    }
};

module.exports = { getDepartamentos, createDepartamento, updateDepartamento, deleteDepartamento };