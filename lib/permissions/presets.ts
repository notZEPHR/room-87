import {fullPermissions, type RolePermissions, type RoleSlug} from "./catalog"

export type SystemRoleMeta = {
    slug: RoleSlug
    name: string
    description: string
}

export const SYSTEM_ROLE_META: SystemRoleMeta[] = [
    { slug: "owner", name: "Owner", description: "Full, unrestricted access to everything." },
    { slug: "manager", name: "Manager", description: "Runs day-to-day operations; can't manage expenses, analytics, settings, or the audit log." },
]

const MANAGER_BASELINE: RolePermissions = {
    sessions: ["view", "create", "update", "delete", "export"],
    games: ["view"],
    packages: ["view"],
    refreshments: ["view"],
    customers: ["view", "create", "update", "delete"],
    stations: ["view"],
    settings: ["view", "create", "update", "delete"],
}

export const baselineFor = (slug: RoleSlug): RolePermissions => {
    switch (slug) {
        case "owner": return fullPermissions()
        case "manager": return MANAGER_BASELINE
    }
}