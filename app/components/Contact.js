"use client";

import { useState } from "react";
import {
  FaPhone,
  FaEnvelope,
  FaWhatsapp,
  FaLocationDot,
  FaCircleCheck,
} from "react-icons/fa6";
import { CONTACT, SERVICES } from "../data";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const update = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setStatus("error");
        return;
      }
      setStatus("done");
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="wrap contact__grid">
        <div className="contact__info">
          <span className="eyebrow eyebrow--light">Get In Touch</span>
          <h2 className="section-title">
            Tell us what you <span className="hi">need fixed</span> or built
          </h2>
          <p className="contact__lead">
            Send a message and we&apos;ll get back to you fast. Prefer to talk?
            Call or WhatsApp us directly — we&apos;re happy to help.
          </p>

          <ul className="contact__list">
            <li>
              <span className="contact__ic"><FaPhone /></span>
              <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <span className="contact__ic"><FaWhatsapp /></span>
              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </li>
            <li>
              <span className="contact__ic"><FaEnvelope /></span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <span className="contact__ic"><FaLocationDot /></span>
              <span>Nairobi, Kenya</span>
            </li>
          </ul>
        </div>

        <div className="contact__formwrap">
          {status === "done" ? (
            <div className="contact__done">
              <FaCircleCheck className="contact__done-icon" />
              <h3>Message sent</h3>
              <p>
                Thanks for reaching out. We&apos;ll get back to you shortly. For
                anything urgent, call {CONTACT.phoneDisplay}.
              </p>
              <button
                className="btn btn-dark"
                onClick={() => setStatus("idle")}
              >
                Send another
              </button>
            </div>
          ) : (
            <form className="cform" onSubmit={handleSubmit} noValidate>
              <div className="cform__row">
                <label className="cform__field">
                  <span>Name</span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Your name"
                    required
                  />
                </label>
                <label className="cform__field">
                  <span>Email</span>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@example.com"
                    required
                  />
                </label>
              </div>

              <div className="cform__row">
                <label className="cform__field">
                  <span>Phone</span>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={update}
                    placeholder="+254 7XX XXX XXX"
                  />
                </label>
                <label className="cform__field">
                  <span>Service</span>
                  <select
                    name="service"
                    value={form.service}
                    onChange={update}
                  >
                    <option value="">Choose one</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="cform__field">
                <span>Message</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={update}
                  rows={5}
                  placeholder="Describe the problem or the project…"
                  required
                />
              </label>

              {status === "error" && (
                <p className="cform__error" role="alert">
                  {error}
                </p>
              )}

              <button
                className="btn btn-primary cform__submit"
                type="submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
