"use client";

import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";

export default function Navbar() {
    const { data: session } = useSession();

    return (
        <nav style={{ padding: 16, borderBottom: "1px solid #ddd" }}>
            <Link href="/">Home</Link>

            {session && (
                <Link href="/dashboard" style={{ marginLeft: 16 }}>
                    Dashboard
                </Link>
            )}

            {!session ? (
                <button onClick={() => signIn()} style={{ marginLeft: 16 }}>
                    Login
                </button>
            ) : (
                <button onClick={() => signOut()} style={{ marginLeft: 16 }}>
                    Logout
                </button>
            )}
        </nav>
    );
}
