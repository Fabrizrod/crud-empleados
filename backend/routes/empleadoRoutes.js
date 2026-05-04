const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getEmpleados, createEmpleado, updateEmpleado, deleteEmpleado } = require('../controllers/empleadoController');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage: storage });

router.get('/', getEmpleados);
router.post('/', upload.single('foto'), createEmpleado); 
router.put('/:id', upload.single('foto'), updateEmpleado);
router.delete('/:id', deleteEmpleado);                     

module.exports = router;