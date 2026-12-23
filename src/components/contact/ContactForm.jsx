import { useState } from "react";
import { Send, CheckCircle2, Mail, AlertCircle } from "lucide-react";

export default function ContactForm() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });
    const [status, setStatus] = useState("idle"); // idle | opened

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const subject = form.subject
            ? `${form.subject} — SM Metal Impex`
            : `New Enquiry from ${form.name} — SM Metal Impex`;

        const body = [
            `Name: ${form.name}`,
            `Email: ${form.email}`,
            `Phone: ${form.phone || "—"}`,
            "",
            "Message:",
            form.message,
        ].join("\n");

        const mailto = `mailto:info@smmetalimpex.in?subject=${encodeURIComponent(
            subject
        )}&body=${encodeURIComponent(body)}`;

        window.location.href = mailto;
        setStatus("opened");
    };

    return (
        <section id="contact-form" className="relative w-full overflow-hidden bg-brand-dark py-16 sm:py-20 lg:py-24">
            <span aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-brand-red/20 blur-3xl" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-1/4 h-[520px] w-[520px] rounded-full bg-brand-red/10 blur-3xl" />

            <div className="relative mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">

                    {/* LEFT — ask */}
                    <div className="lg:col-span-5">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                            <span className="block h-[2px] w-7 bg-brand-red" />
                            Send an Enquiry
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                            Have a Product
                            <span className="block text-brand-red">Enquiry? Let&apos;s Talk.</span>
                        </h2>
                        <p className="mt-5 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
                            Fill in the form below — your default mail app will open with the
                            details pre-filled. Just hit Send and our team will receive it at{" "}
                            <a href="mailto:info@smmetalimpex.in" className="font-semibold text-white underline decoration-brand-red/60 underline-offset-4 hover:text-brand-red">
                                info@smmetalimpex.in
                            </a>.
                        </p>
                    </div>

                    {/* RIGHT — form */}
                    <div className="lg:col-span-7">
                        <div className="relative rounded-2xl bg-white p-6 shadow-2xl sm:p-10">
                            <span aria-hidden="true" className="absolute -top-3 left-8 h-6 w-16 rounded-full bg-brand-red" />

                            {status === "opened" ? (
                                <div className="flex flex-col items-center gap-4 py-10 text-center">
                                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                                        <Mail className="h-8 w-8" />
                                    </span>
                                    <h3 className="font-display text-2xl font-extrabold text-brand-dark">
                                        Your Email App Should Open Now
                                    </h3>
                                    <p className="max-w-md text-base text-brand-dark/65">
                                        We&apos;ve prepared the message in your default mail app. Just hit
                                        the <strong>Send</strong> button there to deliver it to{" "}
                                        <strong>info@smmetalimpex.in</strong>.
                                    </p>
                                    <p className="max-w-md text-sm text-brand-dark/55">
                                        If nothing opened, use the button below or email us directly.
                                    </p>
                                    <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                                        <a
                                            href="mailto:info@smmetalimpex.in"
                                            className="inline-flex items-center gap-2 rounded-md bg-brand-red px-6 py-2.5 text-sm font-bold text-white no-underline transition hover:bg-[#a5121a]"
                                        >
                                            Email info@smmetalimpex.in
                                        </a>
                                        <button
                                            type="button"
                                            onClick={() => setStatus("idle")}
                                            className="inline-flex items-center gap-2 rounded-md border border-black/10 px-6 py-2.5 text-sm font-bold text-brand-dark transition hover:border-brand-red hover:text-brand-red"
                                        >
                                            Send Another Enquiry
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <div>
                                            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-brand-dark/60">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                value={form.name}
                                                onChange={handleChange}
                                                placeholder="Your name"
                                                className="w-full rounded-md border border-black/10 bg-white px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-brand-dark/60">
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                value={form.email}
                                                onChange={handleChange}
                                                placeholder="you@company.com"
                                                className="w-full rounded-md border border-black/10 bg-white px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <div>
                                            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-brand-dark/60">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={form.phone}
                                                onChange={handleChange}
                                                placeholder="+91 XXXXX XXXXX"
                                                className="w-full rounded-md border border-black/10 bg-white px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-brand-dark/60">
                                                Subject
                                            </label>
                                            <input
                                                type="text"
                                                name="subject"
                                                value={form.subject}
                                                onChange={handleChange}
                                                placeholder="Product enquiry / Quotation"
                                                className="w-full rounded-md border border-black/10 bg-white px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-brand-dark/60">
                                            Your Message *
                                        </label>
                                        <textarea
                                            name="message"
                                            required
                                            rows={5}
                                            value={form.message}
                                            onChange={handleChange}
                                            placeholder="Tell us about your requirement..."
                                            className="w-full resize-none rounded-md border border-black/10 bg-white px-4 py-3 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-red px-7 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-[#a5121a]"
                                    >
                                        Send Your Enquiry
                                        <Send className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                                    </button>

                                    <p className="flex items-center justify-center gap-2 text-center text-xs text-brand-dark/55">
                                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                        This opens your mail app — click <strong>Send</strong> there to deliver
                                        the message to{" "}
                                        <a href="mailto:info@smmetalimpex.in" className="font-semibold text-brand-red no-underline hover:underline">
                                            info@smmetalimpex.in
                                        </a>
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}