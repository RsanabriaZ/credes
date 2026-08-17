import type { Tables, TablesInsert, TablesUpdate } from "../../../types/database"

export interface Credit extends Tables<"credits"> {}

export interface CreditInsert extends TablesInsert<"credits"> {}

export interface CreditUpdate extends TablesUpdate<"credits"> {}
