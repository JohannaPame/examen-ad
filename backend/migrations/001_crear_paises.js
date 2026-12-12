exports.up = function(knex) {
    return knex.schema.createTable("pais", function(tabla) {
        tabla.increments("id").primary();
        tabla.string("nombre", 100).notNullable();
        tabla.string("capital", 100).notNullable();
        tabla.string("continente", 50).notNullable();
        tabla.string("codigo", 2).notNullable().unique();
    });
};

exports.down = function(knex) {
    return knex.schema.dropTable("pais");
};

