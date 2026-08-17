import type { Tables, TablesInsert, TablesUpdate } from "../../../types/database"

export interface Group extends Tables<"groups"> {}

export interface GroupInsert extends TablesInsert<"groups"> {}

export interface GroupUpdate extends TablesUpdate<"groups"> {}
