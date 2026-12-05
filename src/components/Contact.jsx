import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle, Send, AlertCircle, CheckCircle2 } from "lucide-react";
import { contact, formOptions } from "../data/siteConfig";
import SectionHeading from "./SectionHeading";
import Button from "./Button";

const empty = { name: "", email: "", business: "", websiteType: "", budget: "", requirements: "", method: "Email", phone: "", website: "" };
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!emailRe.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!v.websiteType) e.websiteType = "Please choose a website type.";
  if (!v.budget) e.budget = "Please choose a budget range.";
  if (v.requirements.trim().length < 20) e.requirements = "Please describe your requirements (at least 20 characters).";
  if (v.method !== "Email" && !/^[+\d][\d\s-]{7,16}$/.test(v.phone.trim())) e.phone = "Please enter a valid phone / WhatsApp number.";
  return e;
}

export default function Contact({ prefill }) {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const startedAt = useRef(Date.now());
  const statusRef = useRef(null);

  useEffect(() => {
    if (!prefill?.text) return;
    const first = prefill.text.split(" ")[0].toLowerCase();
    const match = formOptions.websiteTypes.find((t) => t.toLowerCase().includes(first));
    setV((s) => ({ ...s, websiteType: match || s.websiteType, requirements: s.requirements || `I'm interested in: ${prefill.text}.\n` }));
  }, [prefill]);

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));
  const wa = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`;

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus({ state: "sending", message: "Sending your enquiry…" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Your enquiry could not be sent.");
      setStatus({ state: "success", message: "Thank you! Your enquiry has been sent." });
      setV(empty);
      startedAt.current = Date.now();
    } catch (err) {
      setStatus({ state: "error", message: `${err.message} Please use the WhatsApp or email buttons instead.` });
    }
    setTimeout(() => statusRef.current?.focus(), 0);
  }

  const field = (id, label, input, required = true) => (
    <div className={`field ${errors[id] ? "has-error" : ""}`}>
      <label htmlFor={`f-${id}`}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      {input}
      {errors[id] && <p className="err" id={`e-${id}`} role="alert">{errors[id]}</p>}
    </div>
  );
  const a11y = (id) => ({ id: `f-${id}`, "aria-required": true, "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `e-${id}` : undefined });

  return (
    <section className="section alt" id="contact">
      <div className="container contact-grid">
        <div>
          <SectionHeading eyebrow="Contact" title="Let's build something great" text="Tell me about your project and I'll reply with a clear quote and timeline." />
          <div className="contact-btns">
            <Button href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> WhatsApp</Button>
            <Button href={`mailto:${contact.email}`} variant="outline"><Mail size={18} aria-hidden="true" /> Email us</Button>
          </div>
          <p className="muted small-text">{contact.location}</p>
        </div>

        <form className="card form" onSubmit={onSubmit} noValidate aria-label="Project enquiry form">
          <div className="hp" aria-hidden="true">
            <label htmlFor="f-website">Leave this empty</label>
            <input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
          </div>
          <div className="row">
            {field("name", "Your name", <input {...a11y("name")} autoComplete="name" maxLength={80} value={v.name} onChange={set("name")} />)}
            {field("email", "Email", <input {...a11y("email")} type="email" autoComplete="email" maxLength={120} value={v.email} onChange={set("email")} />)}
          </div>
          {field("business", "Business name (optional)", <input id="f-business" autoComplete="organization" maxLength={120} value={v.business} onChange={set("business")} />, false)}
          <div className="row">
            {field("websiteType", "Website type", <select {...a11y("websiteType")} value={v.websiteType} onChange={set("websiteType")}><option value="">Select…</option>{formOptions.websiteTypes.map((o) => <option key={o}>{o}</option>)}</select>)}
            {field("budget", "Budget", <select {...a11y("budget")} value={v.budget} onChange={set("budget")}><option value="">Select…</option>{formOptions.budgets.map((o) => <option key={o}>{o}</option>)}</select>)}
          </div>
          {field("requirements", "Requirements", <textarea {...a11y("requirements")} rows={5} maxLength={2000} value={v.requirements} onChange={set("requirements")} />)}
          <fieldset>
            <legend>Preferred contact method</legend>
            <div className="radios">
              {formOptions.methods.map((m) => (
                <label key={m}><input type="radio" name="method" value={m} checked={v.method === m} onChange={set("method")} /> {m}</label>
              ))}
            </div>
          </fieldset>
          {v.method !== "Email" && field("phone", "Phone / WhatsApp number", <input {...a11y("phone")} type="tel" autoComplete="tel" maxLength={20} value={v.phone} onChange={set("phone")} />)}
          <Button type="submit" disabled={status.state === "sending"}><Send size={18} aria-hidden="true" /> {status.state === "sending" ? "Sending…" : "Send enquiry"}</Button>
          <div ref={statusRef} tabIndex={-1} aria-live="polite" className={`status ${status.state}`}>
            {status.message && <>{status.state === "success" ? <CheckCircle2 size={18} aria-hidden="true" /> : status.state === "error" ? <AlertCircle size={18} aria-hidden="true" /> : null} {status.message}</>}
          </div>
        </form>
      </div>
    </section>
  );
}
