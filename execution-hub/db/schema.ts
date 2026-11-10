import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
export const hubState = sqliteTable('hub_state', {id:text('id').primaryKey(), data:text('data').notNull(), revision:integer('revision').notNull().default(0)});
