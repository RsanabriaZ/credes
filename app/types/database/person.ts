import type { Tables, TablesInsert, TablesUpdate } from "../../../types/database"

export interface Person extends Tables<"persons"> {}

export interface PersonInsert extends TablesInsert<"persons"> {}

export interface PersonUpdate extends TablesUpdate<"persons"> {}
