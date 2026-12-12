exports.seed = async function(knex) {
    const resultado = await knex("pais").count("id as total").first();

    if (Number(resultado.total) === 0) {
        await knex("pais").insert([
            { nombre: "Ecuador", capital: "Quito", continente: "América", codigo: "EC" },
            { nombre: "Colombia", capital: "Bogotá", continente: "América", codigo: "CO" },
            { nombre: "Perú", capital: "Lima", continente: "América", codigo: "PE" },
            { nombre: "Argentina", capital: "Buenos Aires", continente: "América", codigo: "AR" },
            { nombre: "Chile", capital: "Santiago", continente: "América", codigo: "CL" },
            { nombre: "Brasil", capital: "Brasilia", continente: "América", codigo: "BR" },
            { nombre: "Uruguay", capital: "Montevideo", continente: "América", codigo: "UY" },
            { nombre: "Paraguay", capital: "Asunción", continente: "América", codigo: "PY" },
            { nombre: "Venezuela", capital: "Caracas", continente: "América", codigo: "VE" },
            { nombre: "Guyana", capital: "Georgetown", continente: "América", codigo: "GY" }
        ]);
    }
};

