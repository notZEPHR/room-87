import React from 'react'
import {useAuth} from "@/lib/context/auth-context";
import {gooeyToast} from "@/components/ui/goey-toaster";
import {useRouter} from "next/navigation";
import {LogOut} from "lucide-react";
import {DropdownMenuItem} from "@/components/ui/dropdown-menu";

const SignOut = () => {
    const { signOut } = useAuth()
    const { replace } = useRouter()

    const handleSignOut = async () => {
        try {
            await signOut()
            replace("/sign-in")
        } catch (error) {
            console.error(error)
            gooeyToast.error("Failed to log out. Try again.")
        }
    }
    return (
        <DropdownMenuItem onClick={handleSignOut} className="gap-2 cursor-pointer">
            <LogOut/>
            Log out
        </DropdownMenuItem>
    )
}
export default SignOut
