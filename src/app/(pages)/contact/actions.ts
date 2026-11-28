"use server";

export type ContactState = {
    status: string;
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

    // ponytail: no delivery yet; send the email here once a provider is chosen
    return { status: error ?? "Message delivery isn't set up yet, so this was not sent.", values };
}
