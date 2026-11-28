import type { Metadata } from "next";
import { social } from "@/lib/places";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions, custom orders, event bookings or wholesale. Get in touch with PrepperEats.",
};

export default function Contact() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="kicker kicker-light">Say Hi</p>
          <h1>Drop Us <em>a Line</em></h1>
          <p className="lead">Custom orders, party favors, event bookings and wholesale are all welcome.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap contact-grid">
          <ContactForm />
          <aside className="contact-side">
            <h2>Other Ways to Reach Us</h2>
            <p>The fastest way is a message on Facebook.</p>
            <ul className="plain">
              <li><a href={social.facebook} target="_blank" rel="noreferrer">Facebook → PrepperEats</a></li>
              <li><a href={social.instagram} target="_blank" rel="noreferrer">Instagram → @preppereats</a></li>
              <li><a href={social.tiktok} target="_blank" rel="noreferrer">TikTok → @MandMfreezedriedtreats</a></li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
