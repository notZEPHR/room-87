'use client'

import type {ReactNode} from "react"
import {useQuery} from "@tanstack/react-query"
import {getMyPermissions} from "@/lib/actions/permissions/queries"
import {permits, type PermAction} from "@/lib/permissions/catalog"

export const usePermissions = () => {
    const {data, isLoading} = useQuery({
        queryKey: ["my-permissions"],
        queryFn: () => getMyPermissions(),
        staleTime: 5 * 60 * 1000,
    })

    const can = (resource: string, action: PermAction): boolean =>
        !!data && (data.isOwner || permits(data.permissions, resource, action))

    return {
        can,
        isOwner: data?.isOwner ?? false,
        ready: !!data,
        isLoading,
    }
}

interface CanProps {
    resource: string
    action: PermAction
    children: ReactNode
    fallback?: ReactNode
}

export const Can = ({resource, action, children, fallback = null}: CanProps) => {
    const {can, ready} = usePermissions()
    if (!ready) return <>{fallback}</>
    return can(resource, action) ? <>{children}</> : <>{fallback}</>
}