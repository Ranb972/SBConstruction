import { useState } from "react";
import type { FormEvent } from "react";
import { Phone, Mail, MapPin, Globe, Send } from "lucide-react";
import { services } from "../data/services";
import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    console.log("Form submission:", data);
    setSubmitted(true);
    form.reset();
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              Get in Touch
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
              Contact Us
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact form */}
          <ScrollReveal direction="left">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-gray-400 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full bg-dark-200 border border-dark-300 rounded-lg px-4 py-3 text-white text-base placeholder:text-gray-600 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors duration-200"
                  placeholder="John Doe"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm text-gray-400 mb-1.5"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full bg-dark-200 border border-dark-300 rounded-lg px-4 py-3 text-white text-base placeholder:text-gray-600 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors duration-200"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm text-gray-400 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-dark-200 border border-dark-300 rounded-lg px-4 py-3 text-white text-base placeholder:text-gray-600 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors duration-200"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="block text-sm text-gray-400 mb-1.5"
                >
                  Service Needed
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  className="w-full bg-dark-200 border border-dark-300 rounded-lg px-4 py-3 text-white text-base focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors duration-200 appearance-none cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled className="text-gray-600">
                    Select a service
                  </option>
                  {services.map((s) => (
                    <option key={s.title} value={s.title} className="bg-dark-200">
                      {s.title}
                    </option>
                  ))}
                  <option value="Other" className="bg-dark-200">
                    Other
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-gray-400 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full bg-dark-200 border border-dark-300 rounded-lg px-4 py-3 text-white text-base placeholder:text-gray-600 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors duration-200 resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="w-full bg-gold text-dark font-semibold px-6 py-3.5 rounded-lg hover:bg-gold-light transition-all duration-200 text-base flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-70"
              >
                {submitted ? (
                  "Message Sent!"
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>

          {/* Contact info */}
          <ScrollReveal direction="right">
            <div className="space-y-0">
              <div className="flex items-start gap-4 py-5 border-b border-dark-300">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={22} className="text-gold" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Phone</p>
                  <a
                    href="tel:+16463129557"
                    className="text-white font-medium hover:text-gold transition-colors duration-200 text-lg"
                  >
                    (646) 312-9557
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5 border-b border-dark-300">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={22} className="text-gold" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Email</p>
                  <a
                    href="mailto:Shakedbarak12@gmail.com"
                    className="text-white font-medium hover:text-gold transition-colors duration-200 text-lg break-all"
                  >
                    Shakedbarak12@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5 border-b border-dark-300">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={22} className="text-gold" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Office</p>
                  <p className="text-white font-medium text-lg">
                    235 E 39th St, NY, NY 10016
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Globe size={22} className="text-gold" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Service Area</p>
                  <p className="text-white font-medium text-lg">
                    New York City & Long Island
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
