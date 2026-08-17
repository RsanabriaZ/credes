import type { Tables, TablesInsert, TablesUpdate } from "../../../types/database"

export interface DailyClosure extends Tables<"daily_closures"> {}

export interface DailyClosureInsert extends TablesInsert<"daily_closures"> {}

export interface DailyClosureUpdate extends TablesUpdate<"daily_closures"> {}
