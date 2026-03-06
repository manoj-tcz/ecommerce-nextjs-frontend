"use client";

import { FormEvent, useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; message: string }>({
    type: "idle",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        setStatus({ type: "error", message: data.message || "Failed to send form." });
        return;
      }

      setStatus({ type: "success", message: data.message || "Message sent successfully." });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({ type: "error", message: "Server not reachable. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="mt-6 grid gap-4" onSubmit={onSubmit}>
      <div className="grid gap-2">
        <label htmlFor="name" className="text-sm font-medium text-slate-700">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
          placeholder="Enter your full name"
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-900"
          required
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="email" className="text-sm font-medium text-slate-700">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
          placeholder="you@example.com"
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-900"
          required
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="subject" className="text-sm font-medium text-slate-700">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={(event) => setFormData((prev) => ({ ...prev, subject: event.target.value }))}
          placeholder="Order issue / Return / Payment help"
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-900"
          required
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className="text-sm font-medium text-slate-700">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={(event) => setFormData((prev) => ({ ...prev, message: event.target.value }))}
          placeholder="Write your message..."
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-900"
          required
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 w-fit rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>

      {status.message && (
        <p className={status.type === "success" ? "text-sm text-green-600" : "text-sm text-red-600"}>
          {status.message}
        </p>
      )}
    </form>
  );
}
