"use server";

export type ContactState = {
    status: string;
    ok?: boolean;
    values: { name: string; email: string; message: string };
};

export async function sendMessage(_: ContactState, data: FormData): Promise<ContactState> {
    const field = (key: string) => String(data.get(key) ?? "").trim();
    const values = { name: field("name"), email: field("email"), message: field("message") };
    const { name, email, message } = values;

    const error =
        !name || name.length > 100 ? "Enter your name (up to 100 characters)." :
        email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter a valid email address." :
        !message || message.length > 5000 ? "Enter a message (up to 5000 characters)." :
        null;

    if (error) return { status: error, values };

    const failed = { status: "Your message could not be sent. Please try again later.", values };
    const { RESEND_API_KEY, CONTACT_EMAIL } = process.env;
    if (!RESEND_API_KEY || !CONTACT_EMAIL) {
        console.error("Contact form: RESEND_API_KEY or CONTACT_EMAIL is not set");
        return failed;
    }

    // ponytail: no spam protection; add a honeypot or rate limit if junk shows up
    try {
        const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                // Resend's shared sender only delivers to your own Resend account email
                from: "Portfolio <onboarding@resend.dev>",
                to: CONTACT_EMAIL,
                reply_to: email,
                subject: `Portfolio message from ${name}`,
                text: `From: ${name} <${email}>\n\n${message}`,
            }),
        });
        if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    } catch (e) {
        console.error("Contact form:", e);
        return failed;
    }

    return { ok: true, status: "Thanks, your message was sent.", values: { name: "", email: "", message: "" } };
}
