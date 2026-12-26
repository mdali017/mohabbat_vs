"use client";

import { useRef, useState, type ComponentProps, type ReactNode } from "react";
import { browserClient } from "@/lib/supabase/client";
import type { FieldErrors } from "@/lib/validation";

type Base = { name: string; label: string; hint?: ReactNode; errors?: FieldErrors };

function Wrap({ name, label, hint, errors, children }: Base & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-semibold">{label}</label>
      {children}
      {hint && <p id={`${name}-hint`} className="mt-1.5 text-sm text-muted">{hint}</p>}
      {errors?.[name] && <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-red">{errors[name]}</p>}
    </div>
  );
}

const describe = ({ name, hint, errors }: Base) => ({
  id: name,
  name,
  "aria-invalid": errors?.[name] ? (true as const) : undefined,
  "aria-describedby": [hint && `${name}-hint`, errors?.[name] && `${name}-error`].filter(Boolean).join(" ") || undefined,
});

export function TextField({ label, hint, errors, name, ...input }: Base & Omit<ComponentProps<"input">, "name">) {
  const base = { name, label, hint, errors };
  return <Wrap {...base}><input {...describe(base)} {...input} className="field" /></Wrap>;
}

export function TextArea({ label, hint, errors, name, ...input }: Base & Omit<ComponentProps<"textarea">, "name">) {
  const base = { name, label, hint, errors };
  return <Wrap {...base}><textarea {...describe(base)} {...input} className="field" /></Wrap>;
}

export function Check({ name, label, defaultChecked }: { name: string; label: string; defaultChecked: boolean }) {
  return (
    <label className="flex min-h-11 items-center gap-3 font-medium">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="h-5 w-5 accent-[var(--accent)]" />
      {label}
    </label>
  );
}

const MAX_BYTES = 5 * 1024 * 1024;

/** Sends the file from the browser to Supabase Storage and keeps its address in the form. */
export function UploadField({ accept, defaultValue, ...base }: Base & { accept: string; defaultValue: string }) {
  const [url, setUrl] = useState(defaultValue);
  const [status, setStatus] = useState("");
  const picker = useRef<HTMLInputElement>(null);

  const upload = async (file: File) => {
    if (file.size > MAX_BYTES) {
      setStatus("That file is larger than 5 MB. Choose a smaller one.");
      return;
    }
    setStatus("Uploading");
    const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
    const path = `${base.name}/${crypto.randomUUID()}.${extension}`;
    const storage = browserClient().storage.from("media");
    const { error } = await storage.upload(path, file, { cacheControl: "31536000", contentType: file.type });
    if (error) {
      setStatus(`Not uploaded: ${error.message}`);
      return;
    }
    setUrl(storage.getPublicUrl(path).data.publicUrl);
    setStatus("Uploaded. Save the form to use it.");
  };

  return (
    <Wrap {...base}>
      <div className="flex flex-wrap gap-3">
        <input {...describe(base)} value={url} onChange={(event) => setUrl(event.target.value)} className="field min-w-0 flex-1 basis-64" />
        <input
          ref={picker}
          type="file"
          accept={accept}
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void upload(file);
            event.target.value = "";
          }}
        />
        <button type="button" onClick={() => picker.current?.click()} className="btn btn-quiet">Upload file</button>
      </div>
      <p role="status" className="mt-1.5 text-sm font-medium empty:hidden">{status}</p>
    </Wrap>
  );
}

export function SaveBar({ pending, saved, message }: { pending: boolean; saved?: boolean; message?: string }) {
  return (
    <div className="sticky bottom-0 -mx-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line bg-editor px-5 py-4">
      <button type="submit" disabled={pending} className="btn btn-primary">{pending ? "Saving" : "Save"}</button>
      <p role="status" className="font-medium">{!pending && saved ? "Saved. The site is updated." : ""}</p>
      <p role="alert" className="font-medium text-red">{!pending ? message : ""}</p>
    </div>
  );
}
