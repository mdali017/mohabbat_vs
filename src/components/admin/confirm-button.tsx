"use client";

export function ConfirmButton({ action, question, children }: { action: () => Promise<void>; question: string; children: React.ReactNode }) {
  return (
    <form action={action} onSubmit={(event) => { if (!window.confirm(question)) event.preventDefault(); }}>
      <button type="submit" className="min-h-11 rounded-lg px-3 font-medium text-red hover:bg-current/10">{children}</button>
    </form>
  );
}
