"use client";

import { useActionState } from "react";
import { signIn, type FormState } from "@/app/admin/actions";

export function LoginForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(signIn, { message: notice });
  return (
    <form action={action} className="mt-6 grid gap-5">
      <div>
        <label htmlFor="email" className="mb-1.5 block font-semibold">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required className="field" />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block font-semibold">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="field" />
      </div>
      <p role="alert" className="font-medium text-red empty:hidden">{state.message}</p>
      <button type="submit" disabled={pending} className="btn btn-primary">{pending ? "Signing in" : "Sign in"}</button>
    </form>
  );
}
