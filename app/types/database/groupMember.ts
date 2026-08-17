import type { Tables, TablesInsert, TablesUpdate } from "../../../types/database"

export interface GroupMember extends Tables<"group_members"> {}

export interface GroupMemberInsert extends TablesInsert<"group_members"> {}

export interface GroupMemberUpdate extends TablesUpdate<"group_members"> {}
