"use client";

import { signIn } from "next-auth/react"

export default function Home() {
  return (
    <main className="flex justify-center items-center">
      <button className="btn" onClick={() => signIn('github', { callbackUrl: '/dashboard' })}
        >
          Logar com GitHub
        </button>
    </main>
  );
}
