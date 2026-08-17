import type { Tables, TablesInsert, TablesUpdate } from "../../../types/database"

export interface Agenda extends Tables<"agenda"> {}

export interface AgendaInsert extends TablesInsert<"agenda"> {}

export interface AgendaUpdate extends TablesUpdate<"agenda"> {}
