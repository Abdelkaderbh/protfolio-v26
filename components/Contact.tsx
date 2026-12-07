"use client";

import React from "react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { ArrowUpRight, Mail, MapPin, Sparkles } from "lucide-react";

const Contact = () => {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = React.useState<string>("");

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Invalid email";
    if (!form.subject.trim()) newErrors.subject = "Subject is required";
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");
      setStatus("success");
      setServerMessage(data.message || "Message sent successfully!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      const message =
        err instanceof Error
          ? err.message
          : "Failed to send. Please try again.";
      setServerMessage(message);
    }
  }

  return (
    <section id="contact" className="w-full px-6 py-8 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 text-center">
          <p className="section-kicker">Let&apos;s make it happen</p>
          <h2 className="section-heading">Have a good one in mind?</h2>
        </div>

        <div className="grid overflow-hidden rounded-[1.5rem] border border-emerald-100/10 bg-[#0b1110]/75 shadow-[0_24px_70px_rgba(0,0,0,0.28)] lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative overflow-hidden border-b border-emerald-100/10 p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
            <div className="pointer-events-none absolute -left-24 -top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative">
              <span className="mb-6 inline-grid h-11 w-11 place-items-center rounded-2xl border border-emerald-200/20 bg-emerald-300/[0.08] text-emerald-100">
                <Sparkles aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl">
                Let&apos;s build something meaningful.
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                Tell me what you&apos;re working on. I&apos;m always happy to
                talk through an idea, a challenge, or a new collaboration.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href="mailto:gaderbh2@gmail.com"
                  className="group flex items-center gap-3 text-sm text-slate-200 transition hover:text-emerald-100"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-emerald-200">
                    <Mail aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[0.65rem] uppercase tracking-[0.15em] text-slate-500">Email me</span>
                    <span className="mt-1 block">gaderbh2@gmail.com</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 opacity-50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </a>
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-emerald-200">
                    <MapPin aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[0.65rem] uppercase tracking-[0.15em] text-slate-500">Based in</span>
                    <span className="mt-1 block">Tunisia · Available worldwide</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-8 lg:p-10">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-xs font-medium text-slate-300">
                  Your name <span className="text-emerald-200">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && <p id="name-error" className="text-xs text-rose-300">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs font-medium text-slate-300">
                  Email address <span className="text-emerald-200">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && <p id="email-error" className="text-xs text-rose-300">{errors.email}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject" className="text-xs font-medium text-slate-300">
                Subject <span className="text-emerald-200">*</span>
              </Label>
              <Input
                id="subject"
                placeholder="What would you like to build?"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? "subject-error" : undefined}
              />
              {errors.subject && <p id="subject-error" className="text-xs text-rose-300">{errors.subject}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-xs font-medium text-slate-300">
                Your message <span className="text-emerald-200">*</span>
              </Label>
              <Textarea
                id="message"
                placeholder="A little about your project..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && <p id="message-error" className="text-xs text-rose-300">{errors.message}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="hero-primary-button disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? "Sending..." : "Send a message"}
                {status !== "submitting" && <ArrowUpRight aria-hidden="true" className="h-4 w-4" />}
              </button>
              {status === "success" && (
                <p role="status" className="text-sm font-medium text-emerald-200">{serverMessage}</p>
              )}
              {status === "error" && (
                <p role="alert" className="text-sm font-medium text-rose-300">{serverMessage}</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
