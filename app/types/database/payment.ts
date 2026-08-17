import type { Tables, TablesInsert, TablesUpdate } from "../../../types/database"

export interface Payment extends Tables<"payments"> {}

export interface PaymentInsert extends TablesInsert<"payments"> {}

export interface PaymentUpdate extends TablesUpdate<"payments"> {}
