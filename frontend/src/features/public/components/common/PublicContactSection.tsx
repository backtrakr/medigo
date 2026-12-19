import React, { useMemo, useState } from "react";
import { Mail, MessageCircle } from "lucide-react";

interface PublicContactSectionProps {
  emailTo: string;
  whatsappNumber: string;
  title?: string;
  subtitle?: string;
}

const PublicContactSection: React.FC<PublicContactSectionProps> = ({
  emailTo,
  whatsappNumber,
  title = "Contact",
  subtitle = "Send your details and message. You can contact directly on WhatsApp or Email.",
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const composedMessage = useMemo(
    () =>
      `Name: ${name || "N/A"}\nEmail: ${email || "N/A"}\n\nMessage:\n${message || "N/A"}`,
    [name, email, message],
  );

  const whatsappHref = useMemo(() => {
    const normalized = whatsappNumber.replace(/[^\d]/g, "");
    return `https://wa.me/${normalized}?text=${encodeURIComponent(composedMessage)}`;
  }, [whatsappNumber, composedMessage]);

  const mailHref = useMemo(() => {
    const subject = `New inquiry from ${name || "website visitor"}`;
    return `mailto:${emailTo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composedMessage)}`;
  }, [emailTo, name, composedMessage]);

  return (
    <section className="rounded-lg border border-gray-200 bg-white p-5 sm:p-8">
      <header>
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-700">
          {subtitle}
        </p>
      </header>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-gray-700"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
            placeholder="Enter your name"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-gray-700"
          >
            Your Email
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
            placeholder="Enter your email"
          />
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-gray-700"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            className="w-full resize-y rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
            placeholder="Type your message"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800 transition-colors hover:bg-emerald-100 focus-visible:outline-emerald-700"
        >
          <MessageCircle size={16} />
          Message on WhatsApp
        </a>

        <a
          href={mailHref}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-blue-700"
        >
          <Mail size={16} />
          Send Email
        </a>

      </div>
    </section>
  );
};

export default PublicContactSection;
