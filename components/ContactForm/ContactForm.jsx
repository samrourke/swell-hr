"use client";

import { useState } from "react";

import styles from "./ContactForm.module.css";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name")?.trim(),
      email: formData.get("email")?.trim(),
      organisation: formData.get("organisation")?.trim(),
      message: formData.get("message")?.trim(),
      company: formData.get("company")?.trim(),
    };

    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.fieldGrid}>
        <div className={styles.field}>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" autoComplete="name" required />
        </div>

        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="organisation">
          Organisation <span className={styles.optional}>(optional)</span>
        </label>
        <input id="organisation" name="organisation" type="text" autoComplete="organization" />
      </div>

      {/* Honeypot — hidden from people, filled in by bots */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.field}>
        <label htmlFor="message">What&apos;s on your mind?</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="A bit about your team and what you need a hand with…"
          required
        />
      </div>

      <button
        type="submit"
        className={`button ${styles.submit}`}
        disabled={status === "sending"}
        data-magnetic
      >
        {status === "sending" ? "Sending…" : "Send it over"} <span className="arrow">→</span>
      </button>

      <div className={styles.formStatus} aria-live="polite">
        {status === "success" && <p>Thank you — I&apos;ll be in touch soon.</p>}
        {status === "error" && (
          <p>Something went wrong there. Please try again, or drop me an email.</p>
        )}
      </div>
    </form>
  );
}
