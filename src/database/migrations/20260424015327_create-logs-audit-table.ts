import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable('logs_audit', (table) => {
        table.string('id', 24).primary().notNullable()
        table.string("pathname").notNullable()
        table.string("method").notNullable()
        table.string("statusCode").notNullable()
        table.string("duration").notNullable()
        table.timestamp("started_at").notNullable()
        table.timestamp("created_at").defaultTo(knex.fn.now()).notNullable()
    })
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTable('logs_audit')
}

