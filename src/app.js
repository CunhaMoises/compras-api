const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const privateRoutes = require('./routes/privateRoutes.js')
const publicRoutes = require('./routes/publicRoutes.js')

const autenticado = require('./middlewares/middlewares.js')


const app = express ();

app.use(express.json())



app.use(cors({
    origin: process.env.FRONT_END,
    credentials: true
}))

app.use(cookieParser())

app.use('/api', publicRoutes)
app.use('/api', autenticado, privateRoutes)

app.get('/', (req, res) => {
    res.status(200).json({
        
        "name": "Compras API",
        "description": "API RESTful para gerenciamento de compras e itens.",
        "status": "online",
        "documentation": "https://github.com/CunhaMoises/compras-api"
        
    });
});

module.exports = app