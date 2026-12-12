const express = require("express");
const cors = require("cors");
const Joi = require("joi");
const knex = require("knex")(require("./knexfile"));
const { Model } = require("objection");
const Pais = require("./models/Pais");

Model.knex(knex);

const app = express();

app.use(cors());
app.use(express.json());

// Validación de los datos
const esquema = Joi.object({
    nombre: Joi.string().trim().min(2).max(100).required(),
    capital: Joi.string().trim().min(2).max(100).required(),
    continente: Joi.string().trim().max(50).required(),
    codigo: Joi.string().length(2).uppercase().pattern(/^[A-Z]{2}$/).required()
});

function validar(req, res, next) {
    const { error, value } = esquema.validate(req.body);

    if (error) {
        return res.status(400).json({
            mensaje: error.details[0].message
        });
    }

    req.body = value;
    next();
}

// Control de errores
function controlar(funcion) {
    return (req, res, next) => {
        Promise.resolve(funcion(req, res, next)).catch(next);
    };
}

// Saludo de la API
app.get("/api", (req, res) => {
    res.json({ mensaje: "API de gestión de países" });
});

// Estado del sistema
app.get("/api/salud", controlar(async (req, res) => {
    await knex.raw("SELECT 1");
    res.json({ api: "Activa", mysql: "Conectado" });
}));

// Consultar todos los países
app.get("/api/pais", controlar(async (req, res) => {
    const paises = await Pais.query().orderBy("id");
    res.json(paises);
}));

// Consultar un país
app.get("/api/pais/:id", controlar(async (req, res) => {
    const pais = await Pais.query().findById(req.params.id);

    if (!pais) {
        return res.status(404).json({
            mensaje: "País no encontrado"
        });
    }

    res.json(pais);
}));

// Registrar un país
app.post("/api/pais", validar, controlar(async (req, res) => {
    const pais = await Pais.query().insert(req.body);
    res.status(201).json(pais);
}));

// Modificar un país
app.put("/api/pais/:id", validar, controlar(async (req, res) => {
    const pais = await Pais.query()
        .patchAndFetchById(req.params.id, req.body);

    if (!pais) {
        return res.status(404).json({
            mensaje: "País no encontrado"
        });
    }

    res.json(pais);
}));

// Eliminar un país
app.delete("/api/pais/:id", controlar(async (req, res) => {
    const eliminado = await Pais.query().deleteById(req.params.id);

    if (!eliminado) {
        return res.status(404).json({
            mensaje: "País no encontrado"
        });
    }

    res.json({ mensaje: "País eliminado correctamente" });
}));

// Manejo de errores de la base de datos
app.use((error, req, res, next) => {
    if (error.code === "ER_DUP_ENTRY" ||
        error.nativeError?.code === "ER_DUP_ENTRY") {
        return res.status(400).json({
            mensaje: "El código del país ya existe"
        });
    }

    console.error(error.message);

    res.status(503).json({
        mensaje: "Base de datos no disponible"
    });
});

// Inicio del servidor
app.listen(3000, "0.0.0.0", () => {
    console.log("API de países activa en el puerto 3000");
});

