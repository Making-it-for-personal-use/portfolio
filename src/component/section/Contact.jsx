import { useState } from "react";
import emailjs from "emailjs-com";
import { RevealOnScroll } from "../Revealonscroll";

const initialForm = { name: "", email: "", message: "" };

export const Contact = () => {
  const [formData, setFormData] = useState(initialForm);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (status) setStatus("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSending(true);
    setStatus("");

    try {
      await emailjs.send(
        "service_bjzjfjw",
        "template_vx5kfma",
        formData,
        "oXtfUb1dUR-4Oab7h"
      );
      setFormData(initialForm);
      setStatus("Thanks for reaching out. Your message has been sent.");
    } catch (error) {
      console.error("Unable to send contact message", error);
      setStatus("Your message could not be sent. Please try again in a moment.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-36">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <RevealOnScroll>
        <div className="pt-1">
          <p className="eyebrow">Contact</p>
          <h1 className="section-heading mt-3 text-4xl sm:text-5xl">Let&apos;s build something useful.</h1>
          <p className="mt-5 max-w-md text-base leading-7 text-slate-300">
            Have a role, project, or idea in mind? Send a note and I&apos;ll get back to you.
          </p>
          <div className="mt-8 space-y-3">
            <a href="https://github.com/mubashir-jpg" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span>GitHub</span><span aria-hidden="true">{"\u2197"}</span>
            </a>
            <a href="https://www.linkedin.com/in/mubashir-khan-a710742b7" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span>LinkedIn</span><span aria-hidden="true">{"\u2197"}</span>
            </a>
          </div>
        </div>
        </RevealOnScroll>

        <RevealOnScroll delay={120} className="reveal-card">
        <div className="rounded-3xl border border-white/[0.09] bg-[#0b1927] p-5 shadow-2xl shadow-black/20 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-slate-200">Your name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="How should I address you?"
                className="contact-field"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-slate-200">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="contact-field"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-slate-200">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me a little about it..."
                className="contact-field resize-y"
              />
            </div>
            <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
              <button type="submit" disabled={isSending} className="primary-button disabled:cursor-wait disabled:opacity-60">
                {isSending ? "Sending..." : "Send message"}
                {!isSending && <span aria-hidden="true">{"\u2197"}</span>}
              </button>
              <p role="status" aria-live="polite" className="min-h-5 text-sm text-teal-200">{status}</p>
            </div>
          </form>
        </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
