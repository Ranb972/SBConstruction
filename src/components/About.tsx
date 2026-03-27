import { User } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-dark-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo placeholder */}
          <ScrollReveal direction="left">
            <div className="aspect-[4/5] max-w-md mx-auto md:mx-0 bg-dark-200 rounded-2xl border border-dark-300 flex flex-col items-center justify-center gap-4">
              <div className="w-24 h-24 rounded-full bg-dark-300 flex items-center justify-center">
                <User size={48} className="text-gold/40" />
              </div>
              <p className="text-gold/40 text-sm font-medium">
                Photo Coming Soon
              </p>
            </div>
          </ScrollReveal>

          {/* Text content */}
          <ScrollReveal direction="right">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              About Us
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight">
              Built on Expertise,{" "}
              <span className="text-gold">Driven by Trust</span>
            </h2>
            <div className="w-16 h-0.5 bg-gold mb-8" />
            <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
              Shaked Barak and his team of professional technicians brings
              extensive hands-on experience in garage door repair, installation,
              and construction-related work. Beyond field service, he also trains
              teams and technicians, bringing a deeper level of expertise and
              leadership to every project. His approach is simple — deliver
              high-quality work, stand behind it, and always be available for his
              clients.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
