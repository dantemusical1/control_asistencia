const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const db = require('./config/db'); // Importamos el pool de MySQL
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

const JWT_SECRET = process.env.JWT_SECRET || 'clave_secreta_provisional';

// --- RUTAS ---

// Registro de usuario
app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Insertamos en MySQL
        const [result] = await db.query(
            'INSERT INTO users (username, password) VALUES (?, ?)', 
            [username, hashedPassword]
        );
        
        res.status(201).json({ message: "Usuario creado", id: result.insertId });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: "El usuario ya existe" });
        }
        res.status(500).json({ error: "Error en el servidor" });
    }
});

app.get('/', (req, res) => {
    res.send('El servidor de Asistencia está funcionando correctamente 🚀');
});

// Login de usuario
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        // Buscamos al usuario
        const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        
        if (rows.length === 0) {
            return res.status(401).json({ message: "Usuario no encontrado" });
        }

        const user = rows[0];

        // Comparamos contraseñas
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(401).json({ message: "Contraseña incorrecta" });
        }

        // Generar Token
        const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '2h' });
        
        res.json({ message: "Login exitoso", token });
    } catch (error) {
        res.status(500).json({ error: "Error en el servidor" });
    }
});

app.listen(3001, () => console.log('Servidor en puerto 3001'));