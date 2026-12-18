'use client'

import React from 'react'
import {Button} from "@/components/ui/button";
import {useAuth} from "@/lib/context/auth-context";

const SignUp = () => {
    const { signUp } = useAuth();

    const signUpUser = async () => {
        const { data, error } = await signUp({
            email: 'tyraxbase09.zb@gmail.com',
            password: 'Zachariah00.',
            firstName: 'Zachariah',
            lastName: 'Benjamin',
            role: 'owner'
        });
        if (error) {
            throw new Error(error.message);
        }

        if (!data.session) {
            throw new Error('Unable to establish a session. Please try again.');
        }
    }
    return (
        <Button onClick={signUpUser}>SignUp</Button>
    )
}
export default SignUp
