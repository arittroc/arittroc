"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { submitDemoForm } from "@/actions/submit-demo";
import { IDENTITY, SERVICE_TYPES, type DemoRequest } from "@/lib/content";

export default function QuoteForm({ hasWebhook }: { hasWebhook: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = new FormData(event.currentTarget);
    const enquiry: DemoRequest = {
      name: String(fields.get("name") ?? "").trim(),
      email: String(fields.get("email") ?? "").trim(),
      serviceType: SERVICE_TYPES.find((value) => value === fields.get("service")) ?? "",
      message: String(fields.get("message") ?? "").trim(),
    };
    if (!hasWebhook) {
      const body = [enquiry.message, "", enquiry.name, enquiry.email, enquiry.serviceType].join("\n");
      window.location.href = `mailto:${IDENTITY.email}?subject=${encodeURIComponent("Project quote request")}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus("sending");
    try {
      await submitDemoForm(enquiry);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") return <p role="status">Your request has been sent. Thanks for getting in touch.</p>;

  return (
    <form className="portfolio-form" onSubmit={handleSubmit}>
      <div className="portfolio-form-pair">
        <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>What are you looking for?
        <select name="service" required defaultValue="">
          <option value="" disabled>Select a service</option>
          {SERVICE_TYPES.map((service) => <option key={service}>{service}</option>)}
        </select>
      </label>
      <label>Project details<textarea name="message" rows={4} required maxLength={2500} /></label>
      {status === "error" && <p role="alert">The request couldn’t be sent. Try again or use the email link.</p>}
      <button type="submit" className="portfolio-button" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : hasWebhook ? "Send project enquiry" : "Open email draft"}
        <ArrowUpRight size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
