export type PermAction = "view" | "create" | "update" | "delete" | "export";

export type ResourceDef = {
    key: string; label: string; hint: string; actions: PermAction[];
};

export const RESOURCES: ResourceDef[] = [
    { key: "sessions", label: "Sessions", hint: "Gaming sessions, pauses & stations", actions: ["view", "create", "update", "delete", "export"] },
    { key: "games", label: "Games & Packages", hint: "All available games", actions: ["view", "create", "update", "delete"] },
    { key: "packages", label: "Packages", hint: "Game packages and their prices", actions: ["view", "create", "update", "delete"] },
    { key: "refreshments", label: "Refreshments", hint: "Stock & purchases", actions: ["view", "create", "update", "delete", "export"] },
    { key: "customers", label: "Customers", hint: "Customer records", actions: ["view", "create", "update", "delete"] },
    { key: "stations", label: "Stations", hint: "Consoles & stations", actions: ["view", "create", "update", "delete"] },
    { key: "expenses", label: "Expenses", hint: "Costs & payouts", actions: ["view", "create", "update", "delete", "export"] },
    { key: "analytics", label: "Analytics", hint: "All business analytics", actions: ["view", "export"] },
    { key: "settings", label: "Settings", hint: "Configuration", actions: ["view", "update"] },
];

export type RolePermissions = Record<string, PermAction[]>;
export type RoleSlug = "owner" | "manager";

export const fullPermissions = (): RolePermissions =>
    Object.fromEntries(RESOURCES.map((r) => [r.key, [...r.actions]]));

export const permits = (perms: RolePermissions | null | undefined, resource: string, action: PermAction) =>
    !!perms?.[resource]?.includes(action);

const RESOURCE_BY_KEY = new Map(RESOURCES.map((r) => [r.key, r]))

export const sanitizePermissions = (perms: RolePermissions | null | undefined): RolePermissions => {
    const clean: RolePermissions = {}
    if (!perms) return clean
    for (const [resource, actions] of Object.entries(perms)) {
        const def = RESOURCE_BY_KEY.get(resource)
        if (!def) continue
        const allowed = actions.filter((a) => def.actions.includes(a))
        if (allowed.length) clean[resource] = [...new Set(allowed)]
    }
    return clean
}