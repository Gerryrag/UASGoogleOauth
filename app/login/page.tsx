"use client";

import React from "react";
import { signIn } from "next-auth/react";

export const runtime = "nodejs";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md rounded-xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold">Login</h1>
        <p className="mt-2 text-sm text-slate-600">Masuk untuk mengakses dashboard admin.</p>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => signIn("google", { callbackUrl: "/admin" })}
            className="inline-flex items-center gap-3 rounded bg-blue-600 px-4 py-2 text-white"
          >
            Login dengan Google
          </button>
        </div>
      </div>
    </main>
  );
}
