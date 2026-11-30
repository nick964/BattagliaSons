"use client";

import { useState, type FormEvent } from "react";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

/** Shared submit logic for all inquiry forms → POST /api/quote (multipart). */
export function useInquiry(source: string) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [startedAt] = useState(() => Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("source", source);
    data.set("started_at", String(startedAt));
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/quote", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please call 215-850-6640.");
      form.reset();
      setStatus({ state: "sent" });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return { status, onSubmit, sending: status.state === "sending" };
}

/** Off-screen honeypot field; real visitors never see or fill it. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FormStatus({ status, successText }: { status: Status; successText: string }) {
  if (status.state === "sent")
    return (
      <p role="status" className="p-space-sm bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg font-label-md text-label-md text-center">
        ✓ {successText}
      </p>
    );
  if (status.state === "error")
    return (
      <p role="alert" className="p-space-sm bg-red-50 border border-red-200 text-red-800 rounded-lg font-label-md text-label-md text-center">
        {status.message}
      </p>
    );
  return null;
}
