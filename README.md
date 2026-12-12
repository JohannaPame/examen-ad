# Examen práctico - Aplicaciones Distribuidas

## Datos del estudiante

- Estudiante: Valdiviezo Cuenca Johanna Pamela
- Carrera: Sistemas y Gestión de Data
- Nivel: Quinto nivel, paralelo A
- Docente: Ing. Carlos Cuaical

## Descripción

Aplicación distribuida para gestionar países de una agencia
de viajes y realizar llamadas mediante telefonía IP.

## Tecnologías utilizadas

- Docker y Docker Compose
- Node.js y Express
- MySQL 8.4
- Knex, Objection y Joi
- HTML, CSS y JavaScript
- Asterisk, MicroSIP y MizuDroid

## Instalación

1. Clonar el repositorio.
2. Ingresar a la carpeta examen-ad.
3. Crear el archivo de variables de entorno.

```bash
cp .env.example .env
```

4. Cambiar las contraseñas de ejemplo del archivo .env.
5. Actualizar la IP del servidor en asterisk/pjsip.conf
   y frontend/script.js según la red utilizada.
6. Construir e iniciar los contenedores.

```bash
docker compose up -d --build
```

7. Verificar los servicios.

```bash
docker compose ps
```

Las migraciones y el seed se ejecutan automáticamente.

## Interfaz web

Abrir la carpeta frontend en Visual Studio Code desde
la computadora principal y ejecutar index.html con
Live Server.

La interfaz permite consultar, registrar, editar
y eliminar países.

## Rutas de la API

| Método | Ruta | Función |
|---|---|---|
| GET | /api | Saludo |
| GET | /api/salud | Estado del sistema |
| GET | /api/pais | Consultar países |
| GET | /api/pais/:id | Consultar un país |
| POST | /api/pais | Registrar |
| PUT | /api/pais/:id | Actualizar |
| DELETE | /api/pais/:id | Eliminar |

## Telefonía IP

Servidor SIP: IP de Ubuntu.
Puerto: 5060 UDP.
Transporte: UDP.

| Aplicación | Extensión | Contraseña de prueba |
|---|---|---|
| MicroSIP | 1001 | Telefono1001 |
| MizuDroid | 2001 | Telefono2001 |

Ambos dispositivos deben tener comunicación por la
misma red local.

Las contraseñas son para pruebas académicas locales.

Verificar las extensiones:

```bash
docker compose exec asterisk asterisk -rx "pjsip show endpoints"
```

Verificar las llamadas activas:

```bash
docker compose exec asterisk asterisk -rx "core show channels"
```

## Prueba de tolerancia a fallos

Detener MySQL:

```bash
docker compose stop db
```

La API devuelve HTTP 503.

Recuperar MySQL:

```bash
docker compose start db
```

El backend recupera la conexión sin reiniciarse.

## Prueba de persistencia

```bash
docker compose down
docker compose up -d
```

Los registros permanecen almacenados en el volumen
de MySQL. No utilizar down -v para conservar los datos.
