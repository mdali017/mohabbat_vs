"use client";

import { startTransition, useActionState, useEffect, type FormEvent } from "react";
import type { FormState } from "@/app/admin/actions";

/**
 * React clears a form after its action runs. These forms are long, so submit by
 * hand instead: what was typed stays, whether or not the save worked.
 */
export function useKeptForm(save: (state: FormState, form: FormData) => Promise<FormState>) {
  const [state, dispatch, pending] = useActionState(save, {});

  // Long form: jump to the first field that needs fixing.
  useEffect(() => {
    if (state.errors) document.querySelector<HTMLElement>("form [aria-invalid=true]")?.focus();
  }, [state]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => dispatch(data));
  };
  return { state, pending, onSubmit };
}
