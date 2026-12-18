import {pgEnum} from "drizzle-orm/pg-core";

export const roles = pgEnum("roles", ["owner", "manager"])
export const genres = pgEnum("genres", ["action", "racing", "sports", "fighting", "adventure", "shooter", "open-world", "role-playing", "simulation", "strategy", "horror" ])
export const consoles = pgEnum("consoles", ["ps5", "ps5 slim", "ps5 pro"])
export const gamePackages = pgEnum("game_packages", ["time", "match"])
export const pauseType = pgEnum("pause_type", ["pause", "interruption"])
export const ageGroup = pgEnum("age_group", ["kid", "teen", "adult"])
export const customerType = pgEnum("customer_type", ["new", "returning"])
export const paymentMethod = pgEnum("payment_method", ["cash", "bank", "mobile"])
export const sessionStatus = pgEnum("session_status", ["active", "completed", "halted", "expired"])
export const refreshmentType = pgEnum("refreshment_type", ["soda", "water", "snack"])
export const expenseType = pgEnum("expense_type", ["expense", "salary"])
export const stationStatus = pgEnum("station_status", ["available", "in-use", "maintenance"])