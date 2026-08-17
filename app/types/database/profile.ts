import type { Tables, TablesInsert, TablesUpdate } from "../../../types/database"

export interface Profile extends Tables<"profiles"> {}

export interface ProfileInsert extends TablesInsert<"profiles"> {}

export interface ProfileUpdate extends TablesUpdate<"profiles"> {}
