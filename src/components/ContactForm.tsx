"use client";

import { useActionState } from "react";
import { sendMessage } from "@/app/(pages)/contact/actions";

const input = "w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2 font-normal outline-none focus:border-[#0D99FF]";

export default function ContactForm() {
    const [state, action, pending] = useActionState(sendMessage, { status: "", values: { name: "", email: "", message: "" } });
    // React resets the form after an action, so the submitted values come back as defaults
    const { name, email, message } = state.values;

    return (
        <form action={action} className="glass flex w-full max-w-xl flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-[#F8F9FA] sm:p-8 bento:gap-3 bento:py-5">
            <h1 className="text-3xl font-bold tracking-tight">Contact me</h1>
            <label className="flex flex-col gap-1 text-sm font-medium">
                Name
                <input className={input} name="name" autoComplete="name" required maxLength={100} defaultValue={name} />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium">
                Email
                <input className={input} name="email" type="email" autoComplete="email" required maxLength={254} defaultValue={email} />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium">
                Message
                <textarea className={input} name="message" rows={5} required maxLength={5000} defaultValue={message} />
            </label>
            <button disabled={pending} className="cursor-pointer rounded-xl bg-[#0D99FF] px-4 py-2 font-semibold disabled:opacity-50">
                {pending ? "Sending…" : "Send"}
            </button>
            <p aria-live="polite" className="min-h-6 text-sm text-white/70">{state.status}</p>
        </form>
    );
}
