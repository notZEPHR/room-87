
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode, useMemo,
} from "react";

import type {
    Session,
    User,
} from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/client";

interface AuthContextType {
    session: Session | null;
    user: User | null;
    isPending: boolean;
    signUp: typeof signUp;
    signIn: typeof signIn;
    signOut: () => Promise<void>;
    updatePassword: typeof updatePassword;
    enableTwoFactor: typeof enableTwoFactor;
    verifyTwoFactor: typeof verifyTwoFactor;
    disableTwoFactor: typeof disableTwoFactor;
}

const supabase = createClient();

const signUp = async ({email, password, firstName, lastName, role}: {email: string, password: string, firstName: string, lastName: string, role: string})=> {
    return await supabase.auth.signUp({
        email,
        password,
        options: { data: { firstName, lastName, role } }
    });
}

const signIn = async ({email, password}: {email: string, password: string})=> {
    return await supabase.auth.signInWithPassword({
        email,
        password,
    });
}

const updatePassword = async ({ email, currentPassword, newPassword}: { email: string, currentPassword: string, newPassword: string}) => {
    return await supabase.auth.updateUser({
        email,
        current_password: currentPassword,
        password: newPassword
    });
}

const enableTwoFactor = async () => {
    const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp" });

    if (error) throw new Error(error.message || "Failed to enable 2FA");

    return { factorId: data.id, uri: data.totp.uri };
}

const verifyTwoFactor = async (values: { code: string, factorId: string }) => {
    let finalFactorId: string | null

    if (!values.factorId) {
        const { data, error } = await supabase.auth.mfa.listFactors();
        if (error) throw new Error(error.message || "Failed to list factors");
        if (!data?.totp?.[0]?.id) throw new Error("No authenticator app is set up on this account.");
        finalFactorId = data?.totp?.[0].id
    } else {
        finalFactorId = values.factorId
    }

    const { error: verifyError } = await supabase.auth.mfa.challengeAndVerify({ factorId: finalFactorId, code: values.code });
    if (verifyError) throw new Error(verifyError?.message || "Invalid verification code");
}

const disableTwoFactor = async () => {
    const { data, error } = await supabase.auth.mfa.listFactors();
    if (error) throw new Error(error.message);

    if (!data?.totp?.[0]?.id) return;
    const factorId = data?.totp?.[0].id
    const { error: unenrollError } = await supabase.auth.mfa.unenroll({ factorId });
    if (unenrollError) throw new Error(unenrollError.message || "Failed to disable 2FA");
}

const signOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({
                                 children,
                             }: {
    children: ReactNode;
}) {
    const [session, setSession] = useState<Session | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [isPending, setIsPending] = useState(true);

    useEffect(() => {
        // Get the initial session.
        const getInitialSession = async () => {
            try {
                const {
                    data: { session },
                    error,
                } = await supabase.auth.getSession();

                if (error) throw error;

                setSession(session);
                setUser(session?.user ?? null);
            } catch (error) {
                console.error("Failed to get session:", error);
            } finally {
                setIsPending(false);
            }
        };

        getInitialSession();

        // Listen for authentication changes.
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setSession(session);
                setUser(session?.user ?? null);
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const value = useMemo(
        () => ({ session, user, isPending, signUp, signIn, updatePassword, enableTwoFactor, verifyTwoFactor, disableTwoFactor, signOut }),
        [session, user, isPending],
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    return context;
}