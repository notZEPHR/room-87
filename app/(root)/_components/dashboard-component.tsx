'use client'

import React from 'react'
import {useQuery} from "@tanstack/react-query";
import {getAllGames} from "@/lib/actions/office/games/queries";
import {getAllPackages} from "@/lib/actions/office/packages/queries";
import {getAllRefreshments} from "@/lib/actions/office/refreshments/queries";
import {getAllCustomers} from "@/lib/actions/office/customers/queries";
import {getAllStations} from "@/lib/actions/office/stations/queries";
import { Button } from "@/components/ui/button";

const DashboardComponent = () => {
    const userId = "1"

    const { data: games = [], isLoading: loadingGames } = useQuery({
        queryKey: ['games'],
        queryFn: getAllGames,
        enabled: !!userId,
        staleTime: Infinity,
    })

    const { data: packages = [], isLoading: loadingPackages } = useQuery({
        queryKey: ['packages'],
        queryFn: getAllPackages,
        enabled: !!userId,
        staleTime: Infinity,
    })

    const { data: refreshments = [], isLoading: loadingRefreshments } = useQuery({
        queryKey: ['refreshments'],
        queryFn: getAllRefreshments,
        enabled: !!userId,
        staleTime: Infinity,
    })

    const { data: customers = [], isLoading: loadingCustomers } = useQuery({
        queryKey: ['customers'],
        queryFn: getAllCustomers,
        enabled: !!userId,
        staleTime: Infinity,
    })

    const { data: stations = [], isLoading: loadingStations } = useQuery({
        queryKey: ['stations'],
        queryFn: getAllStations,
        enabled: !!userId,
        staleTime: Infinity,
    })

    return (
        <div>
            <h1>GAMES</h1>
            {loadingGames
                ? <p>Loading...</p>
                : games.map(game => <p key={game.id}>{game.name} - {game.genre}</p>)}

            <div className="pt-10 pb-10"></div>

            <h1>PACKAGES</h1>
            {loadingPackages
                ? <p>Loading...</p>
                : packages.map(p => <p key={p.id}>{p.type} - {p.duration} - {p.games?.map(g => g.name).join(", ")} - {p.price}</p>)}

            <div className="pt-10 pb-10"></div>

            <h1>REFRESHMENTS</h1>
            {loadingRefreshments
                ? <p>Loading...</p>
                : refreshments.map(r => <p key={r.id}>{r.name} - {r.type} - {r.sku} - {r.stock} - {r.price}</p>)}

            <div className="pt-10 pb-10"></div>

            <h1>CUSTOMERS</h1>
            {loadingCustomers
                ? <p>Loading...</p>
                : customers.map(c => <p key={c.id}>{c.name} - {c.phone} - {c.ageGroup}</p>)}

            <div className="pt-10 pb-10"></div>

            <h1>STATIONS</h1>
            {loadingStations
                ? <p>Loading...</p>
                : stations.map(s => <p key={s.id}>{s.name} - {s.console} - {s.status}</p>)}
        </div>
    )
}
export default DashboardComponent
