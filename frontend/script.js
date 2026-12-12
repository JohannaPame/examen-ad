const API_URL = "http://192.168.1.81:3000/api";

// Mostrar mensajes
function mostrarMensaje(texto, error = false) {
    const mensaje = document.getElementById("mensaje");
    mensaje.textContent = texto;
    mensaje.className = error ? "desconectado" : "conectado";
}

// Verificar estado del sistema
async function verificarEstado() {
    const estado = document.getElementById("estado");

    try {
        const respuesta = await fetch(`${API_URL}/salud`);
        const datos = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(datos.mensaje);
        }

        estado.textContent = `API: ${datos.api} | MySQL: ${datos.mysql}`;
        estado.className = "conectado";

    } catch (error) {
        estado.textContent = "Sistema no disponible: " + error.message;
        estado.className = "desconectado";
    }
}

// Consultar países
async function cargarPaises() {
    const lista = document.getElementById("listaPaises");

    try {
        const respuesta = await fetch(`${API_URL}/pais`);
        const paises = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(paises.mensaje);
        }

        lista.replaceChildren();

        paises.forEach(pais => {
            const fila = document.createElement("tr");

            [
                pais.id,
                pais.nombre,
                pais.capital,
                pais.continente,
                pais.codigo
            ].forEach(valor => {
                const celda = document.createElement("td");
                celda.textContent = valor;
                fila.appendChild(celda);
            });

            const acciones = document.createElement("td");

            const editar = document.createElement("button");
            editar.textContent = "Editar";
            editar.className = "editar";
            editar.onclick = () => editarPais(pais);

            const eliminar = document.createElement("button");
            eliminar.textContent = "Eliminar";
            eliminar.className = "eliminar";
            eliminar.onclick = () => eliminarPais(pais.id);

            acciones.append(editar, eliminar);
            fila.appendChild(acciones);
            lista.appendChild(fila);
        });

    } catch (error) {
        lista.replaceChildren();
        mostrarMensaje("Error: " + error.message, true);
    }
}

// Registrar o actualizar un país
document.getElementById("formulario").addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("id").value;

    const pais = {
        nombre: document.getElementById("nombre").value.trim(),
        capital: document.getElementById("capital").value.trim(),
        continente: document.getElementById("continente").value.trim(),
        codigo: document.getElementById("codigo").value.trim()
    };

    try {
        const respuesta = await fetch(
            id ? `${API_URL}/pais/${id}` : `${API_URL}/pais`,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(pais)
            }
        );

        const datos = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(datos.mensaje);
        }

        cancelarEdicion();

        mostrarMensaje(
            id ? "País actualizado correctamente." :
                 "País registrado correctamente."
        );

        cargarPaises();

    } catch (error) {
        mostrarMensaje(error.message, true);
    }
});

// Editar un país
function editarPais(pais) {
    document.getElementById("id").value = pais.id;
    document.getElementById("nombre").value = pais.nombre;
    document.getElementById("capital").value = pais.capital;
    document.getElementById("continente").value = pais.continente;
    document.getElementById("codigo").value = pais.codigo;

    document.getElementById("tituloFormulario").textContent = "Editar país";
    document.getElementById("guardar").textContent = "Actualizar";

    document.getElementById("formulario").scrollIntoView();
}

// Cancelar edición
function cancelarEdicion() {
    document.getElementById("formulario").reset();
    document.getElementById("id").value = "";
    document.getElementById("tituloFormulario").textContent = "Registrar país";
    document.getElementById("guardar").textContent = "Registrar";
}

// Eliminar un país
async function eliminarPais(id) {
    if (!confirm("¿Desea eliminar este país?")) {
        return;
    }

    try {
        const respuesta = await fetch(`${API_URL}/pais/${id}`, {
            method: "DELETE"
        });

        const datos = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(datos.mensaje);
        }

        mostrarMensaje("País eliminado correctamente.");
        cargarPaises();

    } catch (error) {
        mostrarMensaje(error.message, true);
    }
}

// Inicio de la aplicación
document.addEventListener("DOMContentLoaded", () => {
    verificarEstado();
    cargarPaises();
});
