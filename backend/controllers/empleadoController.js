const pool = require('../config/db');

const getEmpleados = async (req, res) => {
    try {
        const query = `
            SELECT e.*, d.nombre AS nombre_departamento 
            FROM empleados e 
            LEFT JOIN departamentos d ON e.id_departamento = d.id_departamento
        `;
        const [rows] = await pool.query(query);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener empleados", error: error.message });
    }
};

const createEmpleado = async (req, res) => {
    const { nombre, cargo, id_departamento } = req.body;
    const foto = req.file ? req.file.filename : null; 

    try {
        const [result] = await pool.query(
            'INSERT INTO empleados (nombre, cargo, foto, id_departamento) VALUES (?, ?, ?, ?)', 
            [nombre, cargo, foto, id_departamento]
        );
        res.status(201).json({ message: "¡Empleado registrado con éxito!", id: result.insertId });
    } catch (error) {
        res.status(500).json({ message: "Error al crear empleado", error: error.message });
    }
};

// 3. Editar un empleado (PUT)
const updateEmpleado = async (req, res) => {
    const { id } = req.params;
    const { nombre, cargo, id_departamento } = req.body;
    
    // Verificamos si subieron una foto nueva
    const fotoNueva = req.file ? req.file.filename : null;

    try {
        if (fotoNueva) {
            // Si hay foto nueva, actualizamos todo
            await pool.query(
                'UPDATE empleados SET nombre = ?, cargo = ?, id_departamento = ?, foto = ? WHERE id_empleado = ?', 
                [nombre, cargo, id_departamento, fotoNueva, id]
            );
        } else {
            // Si NO hay foto nueva, actualizamos solo los textos
            await pool.query(
                'UPDATE empleados SET nombre = ?, cargo = ?, id_departamento = ? WHERE id_empleado = ?', 
                [nombre, cargo, id_departamento, id]
            );
        }
        res.json({ message: "¡Empleado actualizado!" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar empleado", error: error.message });
    }
};

// 4. Eliminar un empleado (DELETE)
const deleteEmpleado = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM empleados WHERE id_empleado = ?', [id]);
        res.json({ message: "¡Empleado eliminado!" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar empleado", error: error.message });
    }
};

module.exports = { getEmpleados, createEmpleado, updateEmpleado, deleteEmpleado };